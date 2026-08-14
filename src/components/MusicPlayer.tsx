'use client'
import { useRef } from 'react'
import { useAudio } from './AudioProvider'

const COVER_URL =
  'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/7f/c2/68/7fc268fe-4b8b-23f6-1b5b-62671d48917a/075678595868.jpg/600x600bb.jpg'

export default function MusicPlayer() {
  const { playing, toggle, stop } = useAudio()
  const cardRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={cardRef}
      className="music-player-card"
      onClick={toggle}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') toggle() }}
    >
      <div className="music-player-vinyl-wrap">
        <div className={`music-player-vinyl ${playing ? 'spinning' : 'paused'}`}>
          <img
            src={COVER_URL}
            alt="Just Keep Watching — Tate McRae"
            className="music-player-cover"
            draggable={false}
          />
        </div>
      </div>

      <div className={`music-eq ${playing ? 'active' : ''}`}>
        {[1,2,3,4,5,6,7,8].map((i) => (
          <span key={i} className="music-eq-bar" />
        ))}
      </div>

      <div className="music-player-info">
        <div className="music-player-song">Just Keep Watching</div>
        <div className="music-player-artist">Tate McRae</div>
      </div>

      <div className="music-player-controls">
        <button
          className="music-btn"
          onClick={(e) => { e.stopPropagation(); stop() }}
          aria-label="Stop"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="1" /></svg>
        </button>
        <button
          className="music-btn music-btn-play"
          onClick={(e) => { e.stopPropagation(); toggle() }}
          aria-label={playing ? 'Pause' : 'Play'}
        >
          {playing ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="7,5 19,12 7,19" /></svg>
          )}
        </button>
      </div>

      <span className={`music-player-status ${playing ? 'live' : ''}`}>
        {playing ? '♪ playing' : '■ stopped'}
      </span>
    </div>
  )
}
