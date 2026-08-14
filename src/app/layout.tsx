import type { Metadata } from 'next'
import { Inter, JetBrains_Mono, Space_Grotesk, IBM_Plex_Mono } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import CanvasBackground from '@/components/CanvasBackground'
import AudioProvider from '@/components/AudioProvider'
import Navbar from '@/components/Navbar'
import PageTransition from '@/components/PageTransition'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500', '700'],
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-plex-mono',
  weight: ['400', '500'],
})

export const metadata: Metadata = {
  title: 'Samarth Mutagekar | DevOps & Cloud',
  description: 'DevOps & Cloud Enthusiast - Code, build, deploy, repeat. Automation at the core.',
  icons: { icon: '/favicon.ico' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jetbrains.variable} ${spaceGrotesk.variable} ${plexMono.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <AudioProvider>
            <CanvasBackground />
            <Navbar />
            <main className="flex-1 relative" style={{ zIndex: 1 }}>
              <PageTransition>{children}</PageTransition>
            </main>
          </AudioProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
