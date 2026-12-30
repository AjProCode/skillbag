import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const production = process.env.VERCEL_ENV === 'production'
  if (!production) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] },
    sitemap: 'https://www.skillbag.in/sitemap.xml',
    host: 'https://www.skillbag.in',
  }
}
