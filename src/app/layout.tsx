import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { BackgroundCanvas } from "@/components/BackgroundCanvas";
import { HireMeProvider } from "@/components/HireMeContext";
import PageTransition from "@/components/PageTransition";
import fs from 'fs'
import path from 'path'
import "./globals.css";

const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter',
  display: 'swap',
});

const mono = Geist_Mono({ 
  subsets: ['latin'], 
  variable: '--font-mono',
  display: 'swap',
});

const resumePath = path.join(process.cwd(), 'public', 'resume.pdf')
const resumeExists = fs.existsSync(resumePath)
if (resumeExists) {
  console.log(`✅ resume.pdf found (${fs.statSync(resumePath).size} bytes)`)
} else {
  console.log(`❌ MISSING: public/resume.pdf — download will fail!`)
}

export const metadata: Metadata = {
  title: "Samarth Mutagekar | DevOps & Cloud",
  description: "DevOps & Cloud Enthusiast - Code, build, deploy, repeat. Automation at the core.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col">
        <ThemeProvider>
          <HireMeProvider>
            <BackgroundCanvas />
            <Navbar />
            <main className="flex-1 relative" style={{ zIndex: 1 }}>
              <PageTransition>
                {children}
              </PageTransition>
            </main>
            <footer className="py-8 border-t" style={{ 
              borderColor: "var(--border)",
              position: "relative",
              zIndex: 1 
            }}>
              <div className="max-w-[1100px] mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                  <p className="font-mono text-[11px] text-muted tracking-[0.1em]">Samarth Mutagekar</p>
                  <p className="font-mono text-[11px] text-muted tracking-[0.1em]">© 2026 · v1.0.0</p>
                </div>
              </div>
            </footer>
          </HireMeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
