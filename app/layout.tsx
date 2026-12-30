import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const production = process.env.VERCEL_ENV === 'production'
export const metadata: Metadata = {
  metadataBase: new URL('https://www.skillbag.in'),
  title: { default: 'Live Online Classes for Kids in India | Skillbag Learning', template: '%s | Skillbag Learning' },
  description: 'Explore live online classes for kids in India: public speaking, phonics, chess, robotics, abacus, creative writing, art and more. Find a class and enquire with Skillbag.',
  alternates: { canonical: '/' },
  robots: { index: production, follow: production },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Skillbag Learning',
    title: 'Live Online Classes for Kids in India | Skillbag Learning',
    description: 'Live interactive classes in communication, creativity and STEM. Find the right skill and connect with Skillbag.',
    url: '/',
    images: [{ url: '/skillbag-logo.png', alt: 'Skillbag Learning logo' }],
  },
  twitter: { card: 'summary', title: 'Skillbag Learning', description: 'Explore live online classes for curious learners.' },
}
export const viewport: Viewport = {
  themeColor: '#F5F5F0',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
