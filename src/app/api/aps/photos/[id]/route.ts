import { getPrisma } from '@/lib/db';
import { stagingPublicContent } from '@/lib/staging-public-content';

export const runtime = 'nodejs';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-zA-Z0-9-]{1,64}$/.test(id)) return new Response(null, { status: 404 });
  try {
    const staging = stagingPublicContent();
    let image: Uint8Array | undefined;
    if (staging) {
      if (Object.hasOwn(staging.photoImages, id)) image = Buffer.from(staging.photoImages[id], 'base64');
    } else {
      const prisma = await getPrisma();
      if (!prisma) return new Response(null, { status: 503 });
      const photo = await prisma.apsGalleryPhoto.findUnique({ where: { id }, select: { image: true } });
      image = photo?.image;
    }
    if (!image) return new Response(null, { status: 404 });
    return new Response(new Uint8Array(image), { headers: {
      'Content-Type': 'image/webp',
      'Content-Length': String(image.length),
      'Cache-Control': 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
    } });
  } catch {
    return new Response(null, { status: 503 });
  }
}
