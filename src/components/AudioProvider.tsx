'use client'
import { createContext, useContext, useEffect, useRef, useState, useCallback, type ReactNode } from 'react'

const PREVIEW_URL =
  'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f1/29/27/f129275c-b8e8-e313-f3cd-a93ae234a6b5/mzaf_9933112702187355547.plus.aac.p.m4a'

interface AudioContextValue {
  playing: boolean
  toggle: () => void
  stop: () => void
}

const AudioCtx = createContext<AudioContextValue | null>(null)

export function useAudio() {
  const ctx = useContext(AudioCtx)
  if (!ctx) throw new Error('useAudio must be used within AudioProvider')
  return ctx
}

export default function AudioProvider({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = new Audio(PREVIEW_URL)
    audio.loop = true
    audio.volume = 0.6
    audioRef.current = audio
    return () => {
      audio.pause()
      audio.src = ''
      audioRef.current = null
    }
  }, [])

  const toggle = useCallback(() => {
    const a = audioRef.current
    if (!a) return
    if (playing) {
      a.pause()
      setPlaying(false)
    } else {
      a.play().then(() => setPlaying(true)).catch(() => {})
    }
  }, [playing])

  const stop = useCallback(() => {
    const a = audioRef.current
    if (a) {
      a.pause()
      a.currentTime = 0
    }
    setPlaying(false)
  }, [])

  return (
    <AudioCtx.Provider value={{ playing, toggle, stop }}>
      {children}
    </AudioCtx.Provider>
  )
}
