import React from "react"
import type { Metadata } from 'next'
import { Inter, Source_Code_Pro } from 'next/font/google'

import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const sourceCodePro = Source_Code_Pro({ subsets: ['latin'], variable: '--font-source-code-pro' })

export const metadata: Metadata = {
  title: 'Zoya Haider | Full Stack Web Developer',
  description: 'Portfolio of Zoya Haider - Full Stack Web Developer specializing in React, Next.js, Node.js, and scalable web applications.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${sourceCodePro.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
