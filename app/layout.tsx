import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '제 1회 캠핑 시상식',
  description: '제 1회 캠핑 시상식',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className="bg-[#0F0F0F] min-h-screen text-white">
        {children}
      </body>
    </html>
  )
}

