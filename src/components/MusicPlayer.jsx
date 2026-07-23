import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { prefersReducedMotion } from '../transitions'
import './MusicPlayer.css'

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
 * Persistent background-music widget. Rendered once at the app root so it keeps
 * playing seamlessly across scene transitions. Includes a controls section
 * (play / pause, mute, volume). Playback starts on the first user gesture
 * because browsers block autoplay with sound.
 */
export default function MusicPlayer({ title = 'Wedding Nasheed', artist = 'Muhammad Al Muqit' }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const [muted, setMuted] = useState(false)
  const [unavailable, setUnavailable] = useState(!AUDIO_URL)
  const [open, setOpen] = useState(false)
  const reduced = prefersReducedMotion()

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = volume
    audio.muted = muted
  }, [volume, muted])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onError = () => {
      setUnavailable(true)
      setPlaying(false)
    }
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)
    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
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
      return
    }
    try {
      audio.muted = muted
      audio.volume = volume
      await audio.play()
    } catch {
      setPlaying(false)
    }
  }

  const onVolume = (event) => {
    const next = Number(event.target.value)
    setVolume(next)
    if (next > 0 && muted) setMuted(false)
    if (next === 0) setMuted(true)
  }

  const status = unavailable
    ? 'Music coming soon'
    : playing
      ? 'Now playing'
      : 'Paused'

  return (
    <motion.div
      className={`music ${open ? 'is-open' : ''}`.trim()}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
      animate={
        reduced
          ? { opacity: 1 }
          : { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.6, 0.05, 0.2, 0.95], delay: 0.6 } }
      }
    >
      <button
        type="button"
        className={`music__disc ${playing ? 'is-playing' : ''}`.trim()}
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? 'Pause music' : 'Play music'}
        title={status}
      >
        <span className="music__vinyl" aria-hidden="true">
          <span className="music__grooves" />
          <span className="music__center">
            <span className="music__icon">{playing ? '❚❚' : '►'}</span>
          </span>
        </span>
      </button>

      <button
        type="button"
        className="music__toggle"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? 'Hide music controls' : 'Show music controls'}
      >
        <span aria-hidden="true">{open ? '‹' : '›'}</span>
      </button>

      <div className="music__controls">
        <div className="music__meta">
          <span className="music__equalizer" aria-hidden="true" data-playing={playing}>
            <i />
            <i />
            <i />
          </span>
          <span className="music__text">
            <span className="music__title">{unavailable ? 'Background music' : title}</span>
            <span className="music__artist">{unavailable ? status : artist}</span>
          </span>
        </div>

        <div className="music__row">
          <button
            type="button"
            className="music__btn music__btn--play"
            onClick={toggle}
            aria-label={playing ? 'Pause music' : 'Play music'}
            disabled={unavailable}
          >
            {playing ? '❚❚' : '►'}
          </button>
          <button
            type="button"
            className="music__btn"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute' : 'Mute'}
            disabled={unavailable}
          >
            {muted || volume === 0 ? '🔇' : '🔊'}
          </button>
          <input
            className="music__volume"
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={muted ? 0 : volume}
            onChange={onVolume}
            aria-label="Volume"
            disabled={unavailable}
            style={{ '--fill': `${(muted ? 0 : volume) * 100}%` }}
          />
        </div>
      </div>

      {AUDIO_URL ? (
        <audio ref={audioRef} src={AUDIO_URL} loop muted preload="auto" />
      ) : null}
    </motion.div>
  )
}
