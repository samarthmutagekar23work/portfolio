'use client'
import { useState, useRef, type ReactNode, type MouseEvent, type CSSProperties } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export default function TiltCard({
  children,
  className,
  max = 10,
  glow = false,
}: {
  children: ReactNode
  className?: string
  max?: number
  glow?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [gx, setGx] = useState('50%')
  const [gy, setGy] = useState('0%')
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)

  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 180, damping: 20 })
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 180, damping: 20 })

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    px.set(x)
    py.set(y)
    if (glow) {
      setGx(`${x * 100}%`)
      setGy(`${y * 100}%`)
    }
  }

  const onMouseLeave = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 900, transformStyle: 'preserve-3d' }}
      className={className}
    >
      {glow && (
        <div
          className="glass-card-glow"
          style={{ '--gx': gx, '--gy': gy } as CSSProperties}
        />
      )}
      {children}
    </motion.div>
  )
}
