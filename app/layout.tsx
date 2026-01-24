import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ahp.wtf'),
  title: 'AHP - Agent Handoff Protocol',
  description: 'The open protocol for agent-to-human ownership transfer.',
  openGraph: {
    title: 'AHP - Agent Handoff Protocol',
    description: 'The open protocol for agent-to-human ownership transfer. Agents build. Humans claim. No signup.',
    url: 'https://www.ahp.wtf',
    siteName: 'AHP',
    images: [
      {
        url: '/api/og',
        width: 1200,
        height: 630,
        alt: 'AHP - Agent Handoff Protocol',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AHP - Agent Handoff Protocol',
    description: 'The open protocol for agent-to-human ownership transfer. Agents build. Humans claim. No signup.',
    images: ['/api/og'],
  },
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
