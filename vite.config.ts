import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import en from './src/locales/en.json'

/**
 * Search-engine files, written at build time.
 *
 * Set SITE_URL once the site has a domain (for example in Vercel's environment variables,
 * or in a .env file: SITE_URL=https://example.com). With it, the build writes sitemap.xml,
 * points robots.txt at it, and makes the link-preview image an absolute URL, which
 * WhatsApp, Telegram and Facebook need. Without it, only a plain robots.txt is written.
 */
function seoFiles(siteUrl: string): Plugin {
  const base = siteUrl.replace(/\/+$/, '')

  const pages = (): string[] => {
    const { procedures, articles } = en.content
    return [
      '/',
      '/about',
      '/expertise',
      ...procedures.map((item) => `/expertise/${item.slug}`),
      '/blog',
      ...articles.map((item) => `/blog/${item.slug}`),
      '/reviews',
      '/book',
      '/contact',
    ]
  }

  return {
    name: 'seo-files',
    apply: 'build',
    transformIndexHtml(html) {
      return base ? html.replaceAll('content="/images/', `content="${base}/images/`) : html
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /']
      if (base) {
        robots.push('', `Sitemap: ${base}/sitemap.xml`)
        const today = new Date().toISOString().slice(0, 10)
        const urls = pages()
          .map((path) => `  <url><loc>${base}${path}</loc><lastmod>${today}</lastmod></url>`)
          .join('\n')
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        })
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `${robots.join('\n')}\n` })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  return {
    plugins: [react(), seoFiles(env.SITE_URL ?? '')],
  }
})
