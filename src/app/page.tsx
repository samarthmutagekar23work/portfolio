'use client'
import { motion } from 'framer-motion'
import Hero from '@/components/Hero'
import Experience from '@/components/Experience'
import Footer from '@/components/Footer'
import MusicPlayer from '@/components/MusicPlayer'
const spring = { type: 'spring' as const, stiffness: 90, damping: 22, mass: 1 }

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { ...spring, delay },
})

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { ...spring, delay: 0.1 + i * 0.08 },
  }),
}

const pillVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { ...spring, delay: 0.3 + i * 0.04 },
  }),
}

const skills = [
  { label: 'Cloud Platforms', pills: ['AWS', 'Google Cloud Platform'] },
  { label: 'DevOps Tools', pills: ['Docker', 'Jenkins', 'Ansible', 'CI/CD'] },
  { label: 'Infrastructure', pills: ['Terraform'] },
  { label: 'Scripting', pills: ['Python', 'Bash'] },
  { label: 'Operating Systems', pills: ['Linux (Ubuntu)', 'Windows'] },
  { label: 'Version Control', pills: ['Git', 'GitHub'] },
]

export default function Home() {
  return (
    <>
      <Hero />

      <Experience />

      <section className="py-20 relative z-10">
        <div className="max-w-[1100px] mx-auto px-6">
          <motion.div {...fadeUp(0)}>
            <div className="section-label mb-4">// stack</div>
            <h2 className="section-title mb-8 h-blue" style={{ cursor: 'default' }}>
              Tools I work with.
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.label}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                whileHover={{ y: -6, scale: 1.01, transition: { type: 'spring', stiffness: 200, damping: 12 } }}
                className="education-card group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <h3 className="font-mono text-[10px] text-muted tracking-[0.15em] uppercase mb-4 relative z-[1]">
                  {skill.label}
                </h3>
                <div className="flex flex-wrap gap-2 relative z-[1]">
                  {skill.pills.map((pill, j) => (
                    <motion.span
                      key={pill}
                      custom={j}
                      variants={pillVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      whileHover={{ y: -3, borderColor: 'var(--blue)', color: 'var(--blue)', scale: 1.05 }}
                      className="skill-pill"
                    >
                      {pill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 relative z-10">
        <div className="max-w-[1100px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            <motion.div
              custom={0}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              whileHover={{ y: -4, scale: 1.005 }}
              className="large-card text-center h-full flex flex-col items-center justify-center relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-[1]">
                <motion.h2
                  className="section-title mb-4 h-blue"
                  style={{ cursor: 'default' }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  Interested in working together?
                </motion.h2>
                <motion.p
                  className="section-sub mx-auto mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  I&apos;m open to DevOps, Cloud, and infrastructure roles. Let&apos;s discuss how I can help your team.
                </motion.p>
                <motion.a
                  href="/connect"
                  className="btn-primary inline-flex"
                  style={{ textDecoration: 'none' }}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  Get in touch →
                </motion.a>
              </div>
            </motion.div>
            <motion.div
              custom={1}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
            >
              <MusicPlayer />
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
