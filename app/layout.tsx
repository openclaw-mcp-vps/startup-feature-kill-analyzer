import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Feature Kill Analyzer — Kill Bloat, Ship Faster',
  description: 'Identify which features to kill based on real usage data. Connect your analytics, get kill/keep recommendations, and reduce maintenance costs.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="548af6a1-a555-4d85-a398-26a7453c8162"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
