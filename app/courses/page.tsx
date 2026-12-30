import type { Metadata } from 'next'
import Link from 'next/link'
import courses from '@/lib/seo-courses.json'
import { WHATSAPP_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Explore Live Online Classes for Kids',
  description: 'Compare Skillbag live online class options for children, including phonics, public speaking, chess, abacus, robotics, art and creative writing. Ask about the right class and current availability.',
  alternates: { canonical: '/courses' },
  openGraph: { title: 'Live online courses for kids | Skillbag', url: '/courses' },
}

export default function CoursesPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: courses.map((course, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: 'https://www.skillbag.in/courses/' + course.id,
      item: {
        '@type': 'Course',
        name: course.name,
        description: course.desc,
        provider: { '@type': 'Organization', name: 'Skillbag Learning', sameAs: 'https://www.skillbag.in' },
      },
    })),
  }
  return (
    <main className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" aria-label="Skillbag home"><img src="/skillbag-logo.png" alt="Skillbag Learning" className="h-9 w-auto" /></Link>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground">Enquire</a>
      </header>
      <section className="mx-auto max-w-6xl px-6 py-12">
        <p className="font-semibold text-primary">LIVE LEARNING FOR CURIOUS MINDS</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-6xl">Live online classes for kids</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Explore communication, creative expression, literacy and STEM activities. Ask Skillbag to confirm suitable ages, levels, fees and current demo availability.</p>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map(course => (
            <article key={course.id} className="rounded-3xl border bg-card p-5">
              <div className="rounded-2xl p-6" style={{ backgroundColor: course.color, color: '#19392f' }}><p className="text-sm font-semibold">{course.cat}</p><h2 className="mt-2 text-2xl font-extrabold">{course.name}</h2></div>
              <p className="my-4 text-muted-foreground">{course.desc}</p>
              <Link className="font-semibold text-primary underline underline-offset-4" href={'/courses/' + course.id}>Explore {course.name} classes</Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
