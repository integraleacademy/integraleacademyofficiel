import type { NextConfig } from 'next';
import imageWidths from './src/data/image-widths.json';
import urlRedirects from './src/data/url-redirects.json';
import { SITE_ORIGIN } from './src/lib/site-urls';

const renderHost = [{ type: 'host' as const, value: '.*\\.onrender\\.com' }];
const legacyHost = [{
  type: 'host' as const,
  value: '(?:www\\.integraleacademy\\.com|(?:www\\.)?integralesecuriteformations\\.com)',
}];

const nextConfig: NextConfig = {
  // Render runs `next start`, which uses the default server output.
  images: { ...imageWidths, loader: 'custom', loaderFile: './src/lib/static-image-loader.ts' },
  // Preserve both links, including PDFs already linked from emails. These
  // rewrites must run before Next serves the original layouts from public/.
  async rewrites() {
    return {
      beforeFiles: ['/documents', '/documents/doubles-pages'].map(prefix => ({
        source: prefix + '/brochure-:code(a3p|aps|ssiap-1|ssiap-3|desp|vtc)-2027.pdf',
        destination: '/api/brochures-fc/:code',
      })),
      afterFiles: [], fallback: [],
    };
  },
  async redirects() {
    return [
      { source: '/34poissonniere', destination: 'https://www.integraleconnect.com/34poissonniere', permanent: true },
      ...urlRedirects.filter(({ destination }) => destination.startsWith('/')).map(({ source, destination }) => ({
        source, has: legacyHost, destination: SITE_ORIGIN + destination, permanent: true,
      })),
      ...urlRedirects.map(redirect => ({ ...redirect, permanent: true })),
      { source: '/:path*', has: legacyHost, destination: SITE_ORIGIN + '/:path*', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        has: renderHost,
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }],
      },
      ...['/documents/bts', '/documents/originaux/bts', '/documents/doubles-pages/bts'].map((directory) => ({
        source: directory + '/:file.pdf',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      })),
      ...['/admin/:path*', '/api/:path*'].map((source) => ({
        source,
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      })),
    ];
  },
};
export default nextConfig;
