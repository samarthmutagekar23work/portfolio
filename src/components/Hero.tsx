'use client'
import { useEffect, useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'

const PHRASES = [
  'Code, build, deploy, repeat',
  'Automation at the core',
  'Resilient systems, scalable solutions',
  'DevOps mindset in action',
  'AWS · Docker · Ansible · Terraform · Jenkins',
]

interface CmdBlock {
  cmd: string
  output: string[]
}

const CMD_BLOCKS: CmdBlock[] = [
  {
    cmd: 'systemctl status devops-engineer',
    output: [
      '● devops-engineer.service — Active: running (online)',
      '   Loaded: loaded (/etc/systemd/system/devops-engineer.service; enabled; preset: enabled)',
      '   Active: active (running) since 2026-06-01 08:00:00 UTC; 37 days ago',
      '   Main PID: 1337 (devops-engineer)',
      '   Tasks: 7 (limit: 23456)',
      '   Memory: 128.4M (peak: 256.9M)',
      '   CPU: 42h 8m 15.337s',
    ],
  },
  {
    cmd: 'whoami',
    output: [
      'samarth',
    ],
  },
  {
    cmd: 'echo $SKILLS',
    output: [
      'AWS  Docker  Ansible  Terraform  Jenkins  CI/CD  Kubernetes  Python',
    ],
  },
  {
    cmd: 'cat /home/samarth/.profile',
    output: [
      'export ROLE="DevOps & Cloud Engineer"',
      'export LOCATION="Remote · Worldwide"',
      'export STATUS="Open for opportunities"',
      'export PASSION="Building resilient, scalable systems"',
    ],
  },
]

const spring = { type: 'spring' as const, stiffness: 90, damping: 22, mass: 1 }

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { ...spring } },
}

function LoadingBar() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(t); return 100 }
        return p + Math.random() * 6
      })
    }, 100)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden my-1">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500"
        style={{ width: `${Math.min(progress, 100)}%` }}
      />
    </div>
  )
}

interface Line {
  text: string
  isCmd: boolean
  isDim?: boolean
}

function TypewriterTerminal() {
  const [lines, setLines] = useState<Line[]>([])
  const [phase, setPhase] = useState<'boot' | 'commands' | 'done'>('boot')
  const bootRef = useRef(0)
  const blockIdxRef = useRef(0)
  const stepRef = useRef(0)
  const charRef = useRef(0)
  const subRef = useRef(0)

  const bootMessages = [
    { text: '[    0.000000] Booting DevOps stack...', dim: true },
    { text: '[    0.124577] Initializing containers...', dim: true },
    { text: '[    1.023104] Loading infrastructure modules...', dim: true },
    { text: '[    1.456789] Network: established secure tunnel (TLS 1.3)', dim: true },
    { text: '[    2.001234] CI/CD pipeline: connected ✓', dim: true },
    { text: '[    2.345678] Cloud endpoints: reachable ✓', dim: true },
  ]

  // Boot sequence
  useEffect(() => {
    const t = setInterval(() => {
      bootRef.current++
      if (bootRef.current < bootMessages.length) {
        setLines((prev) => [...prev, { text: bootMessages[bootRef.current].text, isCmd: false, isDim: bootMessages[bootRef.current].dim }])
      } else {
        clearInterval(t)
        setTimeout(() => {
          setLines((prev) => [...prev, { text: '', isCmd: true }])
          setPhase('commands')
        }, 300)
      }
    }, 350 + Math.random() * 200)
    setLines([{ text: bootMessages[0].text, isCmd: false, isDim: bootMessages[0].dim }])
    return () => clearInterval(t)
  }, [])

  // Command typing
  const typeCmd = useCallback(() => {
    if (blockIdxRef.current >= CMD_BLOCKS.length) {
      setPhase('done')
      return
    }

    const block = CMD_BLOCKS[blockIdxRef.current]

    if (stepRef.current === 0) {
      // typing the command
      const cmd = block.cmd
      if (charRef.current < cmd.length) {
        charRef.current++
        setLines((prev) => {
          const copy = [...prev]
          const last = copy[copy.length - 1]
          if (last && last.isCmd) {
            copy[copy.length - 1] = { text: cmd.slice(0, charRef.current), isCmd: true }
          }
          return copy
        })
        setTimeout(typeCmd, 18 + Math.random() * 22)
      } else {
        stepRef.current = 1
        setTimeout(typeCmd, 200)
      }
    } else if (stepRef.current === 1) {
      // output lines
      if (subRef.current < block.output.length) {
        const out = block.output[subRef.current]
        subRef.current++
        setLines((prev) => [...prev, { text: out, isCmd: false }])
        setTimeout(typeCmd, 40 + Math.random() * 30)
      } else {
        stepRef.current = 0
        charRef.current = 0
        subRef.current = 0
        blockIdxRef.current++
        if (blockIdxRef.current < CMD_BLOCKS.length) {
          setTimeout(() => {
            setLines((prev) => [...prev, { text: '', isCmd: true }])
            setTimeout(typeCmd, 200)
          }, 500)
        } else {
          setTimeout(() => setPhase('done'), 500)
        }
      }
    }
  }, [])

  useEffect(() => {
    if (phase === 'commands') {
      const t = setTimeout(typeCmd, 300)
      return () => clearTimeout(t)
    }
  }, [phase, typeCmd])

  return (
    <div className="terminal-wrapper relative overflow-hidden group">
      {/* Glitch overlay */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-[0.03] scanlines" />

      <div className="terminal-chrome">
        <div className="terminal-dot r" />
        <div className="terminal-dot y" />
        <div className="terminal-dot g" />
        <span className="terminal-title font-mono">samarth@devops:~$ logs</span>
      </div>
      <div className="p-4 h-[340px] overflow-y-auto overflow-x-hidden font-mono text-xs leading-relaxed scroll-smooth" style={{ background: '#0a0a0a' }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          {phase === 'boot' && <LoadingBar />}

          {lines.map((l, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className={`mb-1 ${l.isCmd ? 'text-blue-400' : ''} ${l.isDim ? 'text-white/30' : 'text-green-400/80'} ${!l.isCmd && !l.isDim ? 'text-green-400/80' : ''}`}
            >
              {l.isCmd && <span className="text-muted mr-2">❯</span>}
              {l.text}
              {phase === 'commands' && l.isCmd && i === lines.length - 1 && (
                <span className="inline-block w-2 h-4 bg-blue-400 ml-0.5 animate-pulse" />
              )}
            </motion.div>
          ))}

          {phase === 'done' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="w-full h-px bg-gradient-to-r from-blue-500/40 via-transparent to-blue-500/40 my-3" />
              <div className="flex items-center gap-2 text-green-400/60">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span>Online — 0 alerts | Uptime: 37d 14h 22m</span>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default function Hero() {
  const marqueeRef = useRef<HTMLDivElement>(null)
  const [marqueeReady, setMarqueeReady] = useState(false)

  useEffect(() => {
    const el = marqueeRef.current
    if (!el) return
    let pos = 0
    const speed = 0.5
    const fn = () => {
      pos -= speed
      const half = el.scrollWidth / 2
      if (Math.abs(pos) >= half) pos = 0
      el.style.transform = `translateX(${pos}px)`
      animId = requestAnimationFrame(fn)
    }
    setMarqueeReady(true)
    let animId = requestAnimationFrame(fn)
    return () => cancelAnimationFrame(animId)
  }, [])

  return (
    <section className="min-h-screen relative">
      <div className="grid-overlay" />

      {/* Animated gradient orbs */}
      <div className="fixed top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none animate-float-slow" />
      <div className="fixed bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-[100px] pointer-events-none animate-float" style={{ animationDelay: '-2s' }} />

      <div className="min-h-screen flex items-center pt-14 relative z-10">
        <div className="max-w-[1100px] mx-auto px-6 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={childVariants} className="hero-tag mb-6">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" style={{ display: 'inline-block' }} />
                Available · DevOps & Cloud · 2026
              </motion.div>

              <motion.h1
                variants={childVariants}
                className="hero-heading mb-5"
                style={{ cursor: 'default', fontSize: 'clamp(32px, 4.6vw, 56px)' }}
              >
                Building reliable
                <br />
                infrastructure that
                <br />
                <span className="gradient-text">scales.</span>
              </motion.h1>

              <motion.p variants={childVariants} className="section-sub mb-8">
                A passionate DevOps engineer who turns ideas into reliable, automated, and
                scalable systems by combining cloud, automation, CI/CD, containers, and
                infrastructure as code to deliver seamless digital experiences.
              </motion.p>

              <motion.div
                variants={childVariants}
                style={{ overflow: 'hidden', whiteSpace: 'nowrap', marginBottom: 32 }}
              >
                <motion.div
                  ref={marqueeRef}
                  style={{ display: 'inline-flex', gap: '3rem' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                >
                  {[...PHRASES, ...PHRASES].map((phrase, i) => (
                    <span key={i} className="font-mono text-[14px] text-muted h-blue" style={{ cursor: 'default' }}>
                      {phrase}
                    </span>
                  ))}
                </motion.div>
              </motion.div>

              <motion.div variants={childVariants} className="flex flex-wrap gap-4">
                <motion.a
                  href="/projects"
                  className="btn-primary"
                  style={{ textDecoration: 'none' }}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  See my projects →
                </motion.a>
                <motion.a
                  href="/about"
                  className="btn-ghost"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  About me
                </motion.a>
                <motion.a
                  href="/connect"
                  className="btn-outline"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  $ connect
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.div
              className="lg:pt-20"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...spring, delay: 0.5 }}
            >
              <TypewriterTerminal />
            </motion.div>
          </div>
        </div>

        <motion.div
          className="scroll-indicator"
          style={{ opacity: 1 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <span className="scroll-indicator-bounce">↓</span>
          <span>scroll</span>
        </motion.div>
      </div>
    </section>
  )
}
