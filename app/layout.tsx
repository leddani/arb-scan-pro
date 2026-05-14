import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ARB.SCAN Pro - Sports Arbitrage Scanner',
  description: 'Premium sports betting arbitrage detector with real-time opportunities',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-background text-white antialiased">
        {children}
      </body>
    </html>
  )
}