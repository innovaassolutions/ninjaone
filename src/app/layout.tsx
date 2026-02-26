import type { Metadata } from 'next'
import { Geologica } from 'next/font/google'
import './globals.css'

const geologica = Geologica({
  subsets: ['latin'],
  variable: '--font-geologica',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'NinjaOne SEA Channel Strategy | Todd Abraham',
  description: 'Channel Strategy for Southeast Asia — Prepared for Vic Guerrero, VP Channel APAC',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={geologica.variable}>
      <body className="font-geologica bg-white text-ninja-navy">
        {children}
      </body>
    </html>
  )
}
