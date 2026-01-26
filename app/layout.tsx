import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Ananda Dhital | Full Stack Developer',
  description: 'Accomplished Full Stack Developer with 4+ years of experience architecting enterprise-grade applications for global markets. Expertise in Node.js, Laravel, React, and cloud-native development.',
  keywords: [
    'Full Stack Developer',
    'Node.js Developer',
    'Laravel Developer',
    'React Developer',
    'TypeScript Developer',
    'Backend Developer',
    'API Development',
    'Microservices Architecture',
    'Enterprise Applications',
    'Nepal Developer',
    'Remote Developer'
  ],
  authors: [{ name: 'Ananda Dhital' }],
  creator: 'Ananda Dhital',
  publisher: 'Ananda Dhital',
  icons: {
    icon: [
      {
        url: '/favicon.svg',
        type: 'image/svg+xml',
      },
      {
        url: '/favicon.ico',
        sizes: 'any',
      },
    ],
    apple: [
      {
        url: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
    other: [
      {
        rel: 'icon',
        url: '/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        rel: 'icon',
        url: '/favicon-16x16.png',
        sizes: '16x16',
        type: 'image/png',
      },
      {
        rel: 'mask-icon',
        url: '/safari-pinned-tab.svg',
        color: '#5bbad5',
      },
    ],
  },
  manifest: '/site.webmanifest',
  themeColor: '#ffffff',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://anandadhital.com.np'), 
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/en-US',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://anandadhital.com.np',
    title: 'Ananda Dhital | Full Stack Developer',
    description: '4+ years experience building enterprise applications for global markets (UK, UAE, US). Specializing in backend systems, microservices, and scalable solutions.',
    siteName: 'Ananda Dhital Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Ananda Dhital - Full Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ananda Dhital | Full Stack Developer',
    description: 'Enterprise Full Stack Developer specializing in Node.js, Laravel, and React applications',
    creator: '@anandadhital',
    images: ['/twitter-image.png'], 
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code', 
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}