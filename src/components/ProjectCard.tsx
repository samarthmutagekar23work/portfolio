'use client'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import TiltCard from './TiltCard'

export interface Project {
  num: string
  label: string
  title: string
  description: string
  tags: string[]
  github: string
}

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: (index % 2) * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <TiltCard className="glass-card project-card" max={9} glow>
        <div className="flex items-start justify-between mb-5">
          <span className="font-mono text-xs text-muted-foreground">{project.num}</span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: '#a78bfa' }}>
            · {project.label}
          </span>
        </div>

        <h3 className="text-[20px] font-semibold leading-snug mb-3">{project.title}</h3>

        <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--muted-foreground)' }}>
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((t) => (
            <span key={t} className="skill-pill">{t}</span>
          ))}
        </div>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card-link"
        >
          View on GitHub
          <ArrowUpRight size={14} strokeWidth={2.5} />
        </a>
      </TiltCard>
    </motion.div>
  )
}
