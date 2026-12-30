import type { Metadata } from 'next'
import { Oswald } from 'next/font/google'
import Head from 'next/head'
import { ReactNode } from 'react'
import { SkiAreaDataProvider } from '@/components/ski-area-data-provider'
import './globals.css'

const font = Oswald({
  subsets: ['latin'],
  weight: '400',
})

export const metadata: Metadata = {
  title: 'Monarch Pass Ski Area Info',
  description: 'General inforamation for ski areas on the Monarch Season Pass',
}

interface RootLayoutProps {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <Head>
        <link rel="apple-touch-icon" href="/icon.png" />
      </Head>
      <body className={font.className}>
        <SkiAreaDataProvider>
          {children}
        </SkiAreaDataProvider>
      </body>
    </html>
  )
}
