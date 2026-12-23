import { useEffect, useRef, useState } from 'react'

const DEFAULT_SRC = '/audio/about-you.mp3'

export function AudioPlayer() {
  const audioRef = useRef(null)
  const fileInputRef = useRef(null)
  const userPausedRef = useRef(false)
  const [src, setSrc] = useState(DEFAULT_SRC)
  const [trackName, setTrackName] = useState('About You — The 1975')
  const [playing, setPlaying] = useState(false)
  const [missingFile, setMissingFile] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined

    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onError = () => {
      setPlaying(false)
      setMissingFile(true)
    }
    const onCanPlay = () => setMissingFile(false)

    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onPause)
    audio.addEventListener('error', onError)
    audio.addEventListener('canplay', onCanPlay)

    const tryAutoPlay = () => {
      if (userPausedRef.current) return
      audio
        .play()
        .then(() => {
          setPlaying(true)
          setMissingFile(false)
          removeUnlockListeners()
        })
        .catch(() => {
          // Browser autoplay policy blocked unmuted play; will unlock on first interaction
        })
    }

    const onFirstInteract = () => {
      tryAutoPlay()
    }

    const removeUnlockListeners = () => {
      window.removeEventListener('pointerdown', onFirstInteract)
      window.removeEventListener('keydown', onFirstInteract)
      window.removeEventListener('touchstart', onFirstInteract)
    }

    window.addEventListener('pointerdown', onFirstInteract, { passive: true })
    window.addEventListener('keydown', onFirstInteract, { passive: true })
    window.addEventListener('touchstart', onFirstInteract, { passive: true })

    tryAutoPlay()

    return () => {
      removeUnlockListeners()
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onPause)
      audio.removeEventListener('error', onError)
      audio.removeEventListener('canplay', onCanPlay)
    }
  }, [src])

  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (missingFile) {
      fileInputRef.current?.click()
      return
    }

    if (playing) {
      userPausedRef.current = true
      audio.pause()
      setPlaying(false)
    } else {
      userPausedRef.current = false
      try {
        await audio.play()
        setPlaying(true)
        setMissingFile(false)
      } catch {
        setMissingFile(true)
        setPlaying(false)
      }
    }
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const objectUrl = URL.createObjectURL(file)
    userPausedRef.current = false
    setSrc(objectUrl)
    setTrackName(file.name.replace(/\.[^.]+$/, ''))
    setMissingFile(false)
  }

  return (
    <div
      className={`audio-pill ${playing ? 'is-playing' : ''}`}
      role="region"
      aria-label="Pemutar musik latar"
    >
      <audio ref={audioRef} src={src} autoPlay loop preload="auto" />
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        className="audio-pill__input"
        onChange={handleFileChange}
        aria-label="Pilih file audio"
      />

      <button
        type="button"
        className="audio-pill__btn"
        onClick={togglePlay}
        aria-label={playing ? `Jeda ${trackName}` : `Putar ${trackName}`}
        title={missingFile ? 'Klik untuk memilih file audio lokal (.mp3)' : trackName}
      >
        <span className="audio-pill__eq" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="audio-pill__text">
          <strong>{playing ? 'Sedang diputar' : missingFile ? 'Pilih file MP3' : 'Putar lagu'}</strong>
          <small>{trackName}</small>
        </span>
      </button>
    </div>
  )
}
