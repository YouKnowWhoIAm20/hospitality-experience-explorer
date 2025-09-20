import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hospitality Experience Explorer',
  description: 'Interactive dashboard for exploring hospitality experience data',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}