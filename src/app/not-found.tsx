import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="page-container py-16 sm:py-24">
      <p className="text-sm font-bold text-academy-muted">Erreur 404</p>
      <h1 className="mt-2 text-4xl font-black text-academy-ink">Page introuvable</h1>
      <Link href="/" className="mt-6 inline-flex min-h-11 items-center font-bold underline underline-offset-4">
        Retour à l’accueil
      </Link>
    </section>
  );
}
