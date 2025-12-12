import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'crAIsis care – Prototype Triage Flow',
  description: 'Trauma-informed AI triage system for survivors of sexual violence',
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

