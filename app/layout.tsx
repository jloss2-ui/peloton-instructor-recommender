import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Pelovibe - Find Your Perfect Peloton Instructor',
  description: 'Discover your ideal Peloton instructor match based on your training preferences',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
