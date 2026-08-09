import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://hetnic.vercel.com'),
  title: {
    default: 'Hetnic — Building Digital Solutions',
    template: '%s | Hetnic'
  },
  description: 'Hetnic is a software development company based in Bhopal, India. We build fast, scalable web apps, mobile apps, SaaS/PaaS platforms, and AI-integrated applications.',
  keywords: [
    'software development company',
    'web development Bhopal',
    'mobile app development',
    'React developer India',
    'Next.js development',
    'SaaS development',
    'AI integration',
    'React Native apps',
    'MERN stack',
    'MEAN stack',
  ],
  authors: [{ name: 'Hetnic' }],
  creator: 'Hetnic',
  publisher: 'Hetnic',
  formatDetection: {
    email: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/images/logo/hetnic-logo.png', type: 'image/png', sizes: '1024x1024' },
      { url: '/images/logo/hetnicLogoMain.png', type: 'image/png', sizes: '1024x1024' },
    ],
    apple: '/images/logo/hetnic-logo.png',
    shortcut: '/images/logo/hetnic-logo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://hetnic.vercel.com',
    siteName: 'Hetnic',
    title: 'Hetnic — Building Digital Solutions',
    description: 'Fast, scalable web apps, mobile apps, SaaS platforms & AI-integrated applications.',
    images: [
      {
        url: '/images/logo/hetnic-logo.png',
        width: 1024,
        height: 1024,
        alt: 'Hetnic Logo',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Hetnic — Building Digital Solutions',
    description: 'Fast, scalable web apps, mobile apps, SaaS platforms & AI-integrated applications.',
    images: ['/images/logo/hetnic-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: 'https://hetnic.vercel.com',
  },
}

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('theme');
    var isDark;
    if (saved === 'light') isDark = false;
    else if (saved === 'dark') isDark = true;
    else isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.classList.toggle('light', !isDark);
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} dark`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
      </head>
      <body className={`${inter.className} bg-brand-dark text-text-primary antialiased`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
