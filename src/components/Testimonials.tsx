'use client'
import { motion } from 'framer-motion'
import { testimonials } from '@/lib/data'

const spring = { type: 'spring' as const, stiffness: 90, damping: 22, mass: 1 }
const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { ...spring, delay },
})

export default function Testimonials() {
  const items = [...testimonials, ...testimonials, ...testimonials, ...testimonials]

  return (
    <section className="w-full py-28 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-20 mb-14">
        <motion.p {...fadeUp(0)} className="font-inter text-xs text-text-muted uppercase tracking-[0.15em] mb-3">
          TESTIMONIALS
        </motion.p>
        <motion.h2
          {...fadeUp(0.06)}
          className="font-inter font-bold text-text-primary"
          style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
        >
          In their words
        </motion.h2>
      </div>

      <div className="flex overflow-hidden">
        <motion.div
          className="flex gap-5 marquee-track"
          initial={{ x: '0%' }}
          animate={{ x: '-50%' }}
          transition={{ duration: 60, ease: 'linear', repeat: Infinity }}
          whileHover={{ speed: 0 }}
        >
          {items.map((t, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[320px] sm:w-[360px] bg-surface border border-border rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-inter font-bold text-xs shrink-0"
                  style={{ background: `${t.color}22`, color: t.color }}
                >
                  {t.initials}
                </div>
                <div className="min-w-0">
                  <p className="font-inter font-semibold text-text-primary text-sm truncate">{t.name}</p>
                  <p className="font-inter text-xs text-text-muted truncate">{t.role}</p>
                </div>
              </div>
              <p className="font-inter text-sm text-text-muted leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
