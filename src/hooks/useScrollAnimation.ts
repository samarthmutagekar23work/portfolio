'use client'
import { useEffect } from 'react'

export function useScrollAnimation() {
  useEffect(() => {
    const els = document.querySelectorAll('.anim')
    if (!els.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.12 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
