// Root layout for the application
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import ClientLayout from '../components/ClientLayout'
import JsonLd from '../components/JsonLd'
import { siteConfig } from '../lib/siteConfig'
import { getPublishedPosts } from '../lib/posts'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
})

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.name,
  jobTitle: siteConfig.title,
  url: siteConfig.url,
  sameAs: Object.values(siteConfig.social),
}

export const metadata = {
  metadataBase: new URL('https://bijayabudhathoki.com'),
  title: {
    default: 'Bijaya Budhathoki | Site Reliability Engineer & Security Engineer',
    template: '%s | Bijaya Budhathoki',
  },
  description: 'Site Reliability Engineer and Security Engineer specializing in cloud security, Kubernetes hardening, and DevSecOps automation.',
  keywords: ['Site Reliability Engineer', 'SRE', 'Security Engineer', 'Cloud Security', 'Kubernetes', 'DevSecOps', 'Bijaya Budhathoki'],
  openGraph: {
    title: 'Bijaya Budhathoki | Site Reliability Engineer & Security Engineer',
    description: 'Building secure, resilient infrastructure. Specializing in cloud security, Kubernetes hardening, and site reliability engineering.',
    type: 'website',
    locale: 'en_US',
    url: 'https://bijayabudhathoki.com',
    siteName: 'Bijaya Budhathoki',
    images: ['/og/default.png'],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@monobijaya',
    title: 'Bijaya Budhathoki | Site Reliability Engineer & Security Engineer',
    description: 'Building secure, resilient infrastructure. Specializing in cloud security, Kubernetes hardening, and site reliability engineering.',
    images: ['/og/default.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({ children }) {
  // Blog links stay hidden until there is at least one published post
  const hasPosts = getPublishedPosts().length > 0

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <JsonLd data={personSchema} />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Bijaya Budhathoki — Blog"
          href="/feed.xml"
        />
      </head>
      <body suppressHydrationWarning>
        <ClientLayout hasPosts={hasPosts}>{children}</ClientLayout>
      </body>
    </html>
  )
}
