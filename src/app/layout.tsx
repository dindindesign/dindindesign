import { type Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'

import '@/styles/tailwind.css'

const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: {
    template: '%s - Dindin Solehudin',
    default:
      'Dindin Solehudin - Web Developer dan Digital Strategist dari Garut, Indonesia',
  },
  description:
    'Saya Dindin Solehudin, web developer dari Garut. Menawarkan jasa pembuatan website modern dan cepat, serta jasa SEO agar website Anda mudah ditemukan di Google.',
  alternates: {
    types: {
      'application/rss+xml': `${process.env.NEXT_PUBLIC_SITE_URL}/feed.xml`,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="id"
      className={`h-full antialiased ${poppins.variable}`}
      suppressHydrationWarning
    >
      <body className="flex h-full bg-white font-sans dark:bg-zinc-900/90 dark:text-zinc-200">
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}
