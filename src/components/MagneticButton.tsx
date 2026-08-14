'use client'
import { useRef, useState } from 'react'

interface MagneticButtonProps {
  href: string
  children: React.ReactNode
  className?: string
  [key: string]: unknown
}

export default function MagneticButton({ href, children, className, ...props }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = e.clientX - cx
    const dy = e.clientY - cy
    const dist = Math.sqrt(dx * dx + dy * dy)
    const maxDist = 30
    if (dist < maxDist && dist > 0) {
      const strength = 1 - dist / maxDist
      setPos({ x: dx * strength * 0.25, y: dy * strength * 0.25 })
    } else {
      setPos({ x: 0, y: 0 })
    }
  }

  return (
    <a
      ref={ref}
      href={href}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      {...props}
    >
      {children}
    </a>
  )
}
