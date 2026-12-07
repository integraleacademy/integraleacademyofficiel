import 'server-only';
import { gunzipSync } from 'node:zlib';
import type { ApsPhoto } from './aps-gallery';
import type { PublicGoogleReview } from './google-reviews';
import type { toPublicSession } from './public-session-data';

type PublicContent = {
  version: 1;
  sessions: ReturnType<typeof toPublicSession>[];
  reviews: PublicGoogleReview[];
  photos: ApsPhoto[];
  photoImages: Record<string, string>;
};

const sessionDates = new Set([
  'startDate', 'endDate', 'examDate', 'remoteStartDate', 'remoteEndDate',
  'inPersonStartDate', 'inPersonEndDate', 'inPersonFirstEndDate', 'inPersonResumeDate',
]);
let cached: PublicContent | undefined;

/** Optional, read-only copy of published content provided by the staging service. */
export function stagingPublicContent(): PublicContent | undefined {
  const count = process.env.STAGING_PUBLIC_CONTENT_PARTS;
  if (!count || cached) return cached;

  const parts = Number(count);
  if (!Number.isInteger(parts) || parts < 1 || parts > 128) {
    throw new Error('Invalid staging content part count.');
  }
  const chunks = Array.from({ length: parts }, (_, index) => {
    const chunk = process.env[`STAGING_PUBLIC_CONTENT_${index + 1}`];
    if (!chunk) throw new Error('Missing staging content part.');
    return chunk;
  });
  const json = gunzipSync(Buffer.from(chunks.join(''), 'base64'), { maxOutputLength: 8 * 1024 * 1024 });
  const content: PublicContent = JSON.parse(json.toString('utf8'), (key, value) =>
    sessionDates.has(key) && typeof value === 'string' ? new Date(value) : value
  );
  if (content.version !== 1 || !Array.isArray(content.sessions) || !Array.isArray(content.reviews)
      || !Array.isArray(content.photos) || !content.photoImages || typeof content.photoImages !== 'object') {
    throw new Error('Invalid staging public content.');
  }
  cached = content;
  return cached;
}
