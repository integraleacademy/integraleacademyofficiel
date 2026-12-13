const testHost = 'test-integrale-academy-officiel.onrender.com';

/** Keep the isolated form and its counters off every production domain. */
export function testOrigin(host: string | null) {
  if (host === testHost) return 'https://' + testHost;
  if (process.env.NODE_ENV === 'development' && host && /^(127\.0\.0\.1|localhost)(:\d+)?$/.test(host)) return 'http://' + host;
  return null;
}
