/** @type {import('next').NextConfig} */
// Sur Cloudflare Pages (variable CF_PAGES posée automatiquement), le site est exporté en pages statiques
// (dossier out/), ce qui le rend gratuit à héberger. Sur Vercel, rien ne change.
const onCloudflare = !!process.env.CF_PAGES;
const sha = (process.env.VERCEL_GIT_COMMIT_SHA || process.env.CF_PAGES_COMMIT_SHA || '').slice(0, 7);
const nextConfig = {
  reactStrictMode: true,
  // Version affichée dans Profil et renvoyée par /api/health (SHA du commit déployé).
  env: { NEXT_PUBLIC_APP_VERSION: sha || 'dev' },
  ...(onCloudflare
    ? { output: 'export' }
    : {
        async headers() {
          return [{ source: '/manifest.json', headers: [{ key: 'Cache-Control', value: 'no-cache, must-revalidate' }] }];
        },
      }),
};
module.exports = nextConfig;
