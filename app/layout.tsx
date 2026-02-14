import type { Metadata, Viewport } from 'next'
import { Inter, Noto_Sans_Devanagari } from 'next/font/google'
import { Toaster } from 'sonner'

import './globals.css'
import { AppProvider } from '@/lib/app-context'

const _inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const _notoSans = Noto_Sans_Devanagari({ subsets: ['devanagari'], variable: '--font-noto-devanagari', weight: ['400', '500', '600', '700'] })

export const metadata: Metadata = {
  title: 'KISAN-DRISHTI | Smart Agricultural Market Intelligence',
  description: 'Real-time crop prices, profit calculations, and market insights for Indian farmers and market officials.',
}

export const viewport: Viewport = {
  themeColor: '#1a8c48',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${_inter.variable} ${_notoSans.variable} font-sans antialiased`}>
        <AppProvider>
          {children}
          <Toaster position="top-right" richColors />
        </AppProvider>
      </body>
    </html>
  )
}
