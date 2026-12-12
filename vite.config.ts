import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // Absolute site URL for Open Graph / canonical tags.
  // Priority: VITE_SITE_URL > Vercel production domain > empty (relative URLs in dev).
  const vercelHost = env.VERCEL_PROJECT_PRODUCTION_URL
  const siteUrl = (env.VITE_SITE_URL || (vercelHost ? `https://${vercelHost}` : '')).replace(/\/$/, '')

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'inject-site-url',
        transformIndexHtml: (html) =>
          siteUrl
            ? html.replaceAll('__SITE_URL__', siteUrl)
            : // No absolute URL known (local build): drop tags that require one.
              html
                .replace(/\s*<meta property="og:url"[^>]*>/, '')
                .replace(/\s*<link rel="canonical"[^>]*>/, '')
                .replaceAll('__SITE_URL__', ''),
      },
    ],
  }
})
