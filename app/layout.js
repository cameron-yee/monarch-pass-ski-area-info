import { Oswald } from 'next/font/google'
import './globals.css'
import Head from "next/head"
import { SkiAreaDataProvider } from '@/components/ski-area-data-provider'

const font = Oswald({
  subsets: ['latin'],
  weight: '400'
})

export const metadata = {
  title: 'Monarch Pass Ski Area Info',
  description: 'General inforamation for ski areas on the Monarch Season Pass',
}

export default function RootLayout({ children }) {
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
