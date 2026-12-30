import type { MetadataRoute } from 'next'
import courses from '@/lib/seo-courses.json'

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.VERCEL_ENV !== 'production') return []
  const origin = 'https://www.skillbag.in'
  return [
    { url: origin },
    { url: origin + '/courses' },
    ...courses.map(course => ({ url: origin + '/courses/' + course.id })),
  ]
}
