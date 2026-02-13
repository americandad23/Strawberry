import React from "react"
import type { Metadata } from 'next'
import { Lora, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _lora = Lora({ subsets: ["latin"], variable: "--font-lora" })
const _playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })

export const metadata: Metadata = {
  title: 'Wynland Boerdery | Mooiberge Strawberry Farm',
  description: 'Fresh strawberries, farmstall goods & fine wines in the Stellenbosch Winelands. Visit our historic Zetler family farm for strawberry picking, local produce, and a relaxing farm experience.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased ${_lora.variable} ${_playfair.variable}`}>
        {children}
        {/* Analytics can be client-only */}
        <Analytics />
      </body>
    </html>
  )
}
