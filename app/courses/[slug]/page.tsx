import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import courses from '@/lib/seo-courses.json'
import { WHATSAPP_NUMBER } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return courses.map(course => ({ slug: course.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const course = courses.find(c => c.id === slug)
  if (!course) return {}
  return {
    title: course.name + ' Classes for Kids Online',
    description: course.desc + ' Explore live online learning with Skillbag and enquire about a suitable class.',
    alternates: { canonical: '/courses/' + course.id },
    openGraph: { title: course.name + ' classes for kids | Skillbag', description: course.desc, url: '/courses/' + course.id },
  }
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params
  const course = courses.find(c => c.id === slug)
  if (!course) notFound()
  const related = courses.filter(c => c.cat === course.cat && c.id !== course.id)
  const enquiry = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent('Hello Skillbag! I would like to enquire about ' + course.name + ' classes.')
  const schema = { '@context':'https://schema.org', '@type':'Course', name:course.name, description:course.desc, provider:{'@type':'Organization', name:'Skillbag Learning', sameAs:'https://www.skillbag.in'} }
  return (
    <main className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/"><img src="/skillbag-logo.png" alt="Skillbag Learning home" className="h-9 w-auto" /></Link>
        <Link href="/courses" className="font-semibold underline">All classes</Link>
      </header>
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-3xl p-8 sm:p-12" style={{ backgroundColor: course.color, color:'#19392f' }}>
          <p className="font-semibold uppercase tracking-wide">{course.cat} · Live online</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-6xl">{course.name} classes for kids</h1>
          <p className="mt-5 max-w-2xl text-lg">{course.desc}</p>
          <a href={enquiry} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex rounded-full bg-[#19392f] px-6 py-3 font-bold text-white">Enquire on WhatsApp</a>
        </div>
        <div className="mt-9 grid gap-5 lg:grid-cols-2">
          <article className="rounded-3xl border bg-card p-6"><h2 className="text-2xl font-bold">What they can explore</h2><ul className="mt-4 list-disc space-y-2 pl-5">{course.skills.map(skill => <li key={skill}>{skill}</li>)}</ul><h3 className="mt-6 font-bold">Illustrative activity</h3><p className="mt-2 text-muted-foreground">{course.example}</p></article>
          <article className="rounded-3xl border bg-card p-6"><h2 className="text-2xl font-bold">How live learning works</h2><p className="mt-4 text-muted-foreground">Learn interactively with live guidance. Ask the Skillbag team about your learner’s age, experience, schedule and suitable levels.</p><h3 className="mt-6 font-bold">Fees and demo classes</h3><p className="mt-2 text-muted-foreground">The team can confirm current pricing, timing and demo availability before enrolment.</p></article>
        </div>
        <h2 className="mt-12 text-2xl font-bold">Explore related classes</h2>
        <div className="mt-4 flex flex-wrap gap-3">{related.map(c=><Link href={'/courses/'+c.id} key={c.id} className="rounded-full border px-4 py-2 font-semibold">{c.name}</Link>)}</div>
      </section>
    </main>
  )
}
