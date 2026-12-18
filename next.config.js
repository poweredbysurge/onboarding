/** @type {import('next').NextConfig} */

// The onboarding app is a Next.js App Router project that also serves the
// per-client static onboarding pages out of public/. Those pages were
// previously served with Vercel `cleanUrls`, so /homesource resolved to
// homesource/index.html. Next serves public/ files at their exact path only,
// so we re-create the clean URLs with rewrites here.
//
// Adding a new client: drop public/<client>/index.html and the /<client>
// rewrite below covers it automatically. Extra sub-pages (like homesource's
// branding + launch) get their own explicit rewrite.
const nextConfig = {
  // 1Password's toolkit ships a WebAssembly core. Keep it out of the bundle so it loads as-is.
  serverExternalPackages: ['@1password/sdk', '@1password/sdk-core'],
  // Client onboarding pages, the ICP form and booking are private links, never search results.
  // onboarding.thesurgeagency.com was showing in Google for searches on "surge" (Dec 18, 2026).
  async headers() {
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
  },
  async rewrites() {
    return [
      // /<client> -> public/<client>/index.html  (covers /homesource and future clients)
      { source: '/:client', destination: '/:client/index.html' },
      // homesource sub-pages that are not directory-index files
      { source: '/homesource/branding', destination: '/homesource/branding.html' },
      { source: '/homesource/launch', destination: '/homesource/launch/index.html' },
    ];
  },
};

export default nextConfig;
