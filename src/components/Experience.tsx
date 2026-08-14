'use client'
import { motion } from 'framer-motion'
import { experience } from '@/lib/data'
import TiltCard from './TiltCard'

const spring = { type: 'spring' as const, stiffness: 90, damping: 22, mass: 1 }

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative z-10">
      <div className="max-w-[1100px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ ...spring }}
        >
          <div className="section-label mb-4">// experience</div>
          <h2 className="section-title mb-4">Where I&apos;ve worked.</h2>
        </motion.div>

        <div className="relative mt-12">
          <div className="absolute left-[22px] top-3 bottom-3 w-px bg-gradient-to-b from-[#7c5cff] via-[#a78bfa] to-transparent" />

          <div className="space-y-8">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.company}
                className="relative pl-14"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ ...spring, delay: i * 0.1 }}
              >
                <div
                  className="absolute left-0 top-7 w-[45px] h-[45px] rounded-xl flex items-center justify-center font-mono text-xs font-bold border border-[rgba(255,255,255,0.18)]"
                  style={{ background: `${exp.color}1a`, color: exp.color, boxShadow: `0 0 24px ${exp.color}33` }}
                >
                  {exp.initials}
                </div>

                <TiltCard className="glass-card experience-card" max={6} glow>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <h3 className="font-semibold text-lg">{exp.company}</h3>
                    <span
                      className="font-mono text-[10px] uppercase tracking-[0.15em] px-3 py-1 rounded-full border border-[rgba(255,255,255,0.18)]"
                      style={{ color: exp.color }}
                    >
                      {exp.roles[0].period}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.15em] mb-3" style={{ color: '#9ca0aa' }}>
                    {exp.roles[0].title}
                  </p>
                  <ul className="space-y-2">
                    {exp.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex gap-2.5 text-sm leading-relaxed"
                        style={{ color: 'var(--muted-foreground)' }}
                      >
                        <span
                          className="mt-[7px] w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ background: exp.color, boxShadow: `0 0 8px ${exp.color}88` }}
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
