import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'YouTube Video Agent',
  description: 'Automatically generate and upload videos to YouTube',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', background: '#0f0f0f' }}>
        {children}
      </body>
    </html>
  )
}
