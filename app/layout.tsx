import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Interview Bias Detector – Detect Unconscious Bias in Video Interviews',
  description: 'Analyze recorded interviews for speaking time ratios, interruption patterns, and biased language to flag potential discrimination.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3a45a6d1-0bf4-4d63-84f3-f2935260460a"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
