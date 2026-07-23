import { useEffect, useRef, useState } from 'react'

/**
 * Defensive audio resolution: match any audio file the user drops into
 * src/assets/ without a hard import (so the build never breaks when the file
 * is absent yet). Expected file: src/assets/music.mp3.
 */
const audioModules = import.meta.glob('../assets/*.{mp3,ogg,wav,m4a,aac}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const resolveAudioUrl = () => {
  const entries = Object.entries(audioModules)
  if (entries.length === 0) return null
  const preferred = entries.find(([path]) => /music\.\w+$/i.test(path))
  return (preferred ?? entries[0])[1]
}

const AUDIO_URL = resolveAudioUrl()

/**
 * Spinning vinyl record that toggles the background track. Muted by default;
 * playback starts on the first user gesture. The disc only spins while playing
 * and pauses its rotation under prefers-reduced-motion.
 */
export default function MusicPlayer({ label = 'Unmute our forever' }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [unavailable, setUnavailable] = useState(!AUDIO_URL)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined
    const handleEnded = () => setPlaying(false)
    const handleError = () => {
      setUnavailable(true)
      setPlaying(false)
    }
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('error', handleError)
    return () => {
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('error', handleError)
    }
  }, [])

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio || !AUDIO_URL) {
      setUnavailable(true)
      return
    }
    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }
    try {
      audio.muted = false
      audio.volume = 0.7
      await audio.play()
      setPlaying(true)
    } catch {
      setPlaying(false)
    }
  }

  const stateLabel = unavailable
    ? 'Music coming soon'
    : playing
      ? 'Playing — tap to mute'
      : label

  return (
    <div className="music">
      <button
        type="button"
        className={`music__disc ${playing ? 'is-playing' : ''}`.trim()}
        onClick={toggle}
        aria-pressed={playing}
        aria-label={unavailable ? 'Background music unavailable' : stateLabel}
        title={stateLabel}
      >
        <span className="music__ring" aria-hidden="true">
          <svg viewBox="0 0 200 200" className="music__ring-svg">
            <defs>
              <path
                id="music-ring-path"
                d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
              />
            </defs>
            <text className="music__ring-text label-caps label-caps--gold">
              <textPath href="#music-ring-path" startOffset="0">
                {`${label} · ${label} · `}
              </textPath>
            </text>
          </svg>
        </span>
        <span className="music__vinyl" aria-hidden="true">
          <span className="music__grooves" />
          <span className="music__center">
            <span className="music__icon">{playing ? '❚❚' : '►'}</span>
          </span>
        </span>
      </button>
      {AUDIO_URL ? (
        <audio ref={audioRef} src={AUDIO_URL} loop muted preload="auto" />
      ) : null}
    </div>
  )
}
