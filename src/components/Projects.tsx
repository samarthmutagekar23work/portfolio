'use client'
import { motion } from 'framer-motion'
import { projects } from '@/lib/data'

const LockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
)

const spring = { type: 'spring' as const, stiffness: 90, damping: 22, mass: 1 }
const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { ...spring, delay },
})

export default function Projects() {
  return (
    <section id="projects" className="relative w-full py-28 px-6 lg:px-20">
      <div className="glow-projects" />
      <div className="relative z-[1] max-w-[1200px] mx-auto">
        <motion.p {...fadeUp(0)} className="font-inter text-xs text-text-muted uppercase tracking-[0.15em] mb-3">
          PROJECTS
        </motion.p>
        <motion.h2
          {...fadeUp(0.06)}
          className="font-inter font-bold text-text-primary mb-14"
          style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
        >
          What I&apos;ve built
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, i) => {
            const isFeatured = p.id === 1

            return (
              <motion.div
                key={p.id}
                {...fadeUp(0.06 + i * 0.05)}
                className={`group bg-surface border border-border rounded-2xl overflow-hidden cursor-pointer transition-all duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02] hover:-translate-y-1.5 hover:border-white/15 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] ${isFeatured ? 'md:col-span-2 md:grid md:grid-cols-2' : ''}`}
              >
                <div className={`w-full ${isFeatured ? 'h-full min-h-[200px]' : 'h-48'}`} style={{ background: p.gradient }}>
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="font-inter text-text-muted/30 text-sm font-medium tracking-wider">{p.label}</span>
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-3">
                    {p.confidential && (
                      <span className="flex items-center gap-1 text-[11px] font-inter text-text-muted/60 border border-border rounded-full px-2 py-0.5">
                        <LockIcon /> Confidential
                      </span>
                    )}
                    {p.tag && (
                      <span className="text-[11px] font-inter text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                        {p.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="font-inter font-bold text-text-primary text-lg mb-2">{p.title}</h3>
                  <p className="font-inter text-sm text-text-muted leading-relaxed">{p.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
