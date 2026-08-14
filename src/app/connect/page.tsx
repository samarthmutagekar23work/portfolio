import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Connect | Samarth Mutagekar',
}

const contacts = [
  { type: 'email', label: 'samarthmutagekar.dev@gmail.com', href: 'mailto:samarthmutagekar.dev@gmail.com' },
  { type: 'github', label: 'samarthmutagekar23work', href: 'https://github.com/samarthmutagekar23work' },
  { type: 'linkedin', label: 'samarth-mutagekar', href: 'https://linkedin.com/in/samarth-mutagekar' },
  { type: 'phone', label: '+91 8050496719', href: 'tel:+918050496719' },
  { type: 'location', label: 'Belgaum, Karnataka', href: null },
]

export default function ConnectPage() {
  return (
    <div className="min-h-screen pt-16 pb-20">
      <div className="max-w-[1100px] mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <div className="section-label mb-4">// connect</div>
          <h1 className="section-title mb-4">Let&apos;s build something.</h1>
          <p className="section-sub max-w-xl">
            Open to DevOps, Cloud, and infrastructure roles. Happy to talk automation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact details */}
          <div className="space-y-6">
            {contacts.map((c) => (
              <div key={c.type} className="border-t border-[var(--border)] pt-5">
                <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-[0.15em] mb-1">
                  {c.type}
                </div>
                {c.href ? (
                  <a
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-[15px] font-medium hover:text-[var(--blue)] transition-colors"
                    style={{ textDecoration: 'none' }}
                  >
                    {c.label}
                  </a>
                ) : (
                  <div className="text-[15px] font-medium">{c.label}</div>
                )}
              </div>
            ))}

            {/* Resume */}
            <div className="border-t border-[var(--border)] pt-5">
              <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-[0.15em] mb-1">
                resume
              </div>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost mt-2"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Hire card */}
          <div className="large-card text-center md:self-start">
            <a href="mailto:samarthmutagekar.dev@gmail.com" className="btn-primary mb-6" style={{ textDecoration: 'none' }}>
              Hire me →
            </a>
            <h3 className="text-xl font-semibold mb-1">Samarth Mutagekar</h3>
            <p className="text-sm text-muted-foreground mb-4">MCA · DevOps &amp; Cloud</p>
            <p className="text-xs text-muted-foreground">
              KLS Gogte Institute of Technology, Belgaum
            </p>
          </div>
        </div>

        <div className="mt-16">
          <Link href="/" className="btn-ghost">← Back home</Link>
        </div>
      </div>
    </div>
  )
}
