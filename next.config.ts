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
  output: 'standalone',
  env: {
    NEXT_PUBLIC_IA_TEST_BOOKING: process.env.RENDER_SERVICE_ID === 'srv-d9agfonavr4c73b46u1g'
      || !!process.env.STAGING_PUBLIC_CONTENT_PARTS || process.env.NODE_ENV === 'development' ? 'yes' : 'no',
  },
  images: { ...imageWidths, loader: 'custom', loaderFile: './src/lib/static-image-loader.ts' },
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
