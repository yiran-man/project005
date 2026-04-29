import { useRef, useEffect, useCallback } from 'react'
import { usePlayerStore } from '@/stores/playerStore'

interface UseAudioOptions {
  onTimeUpdate?: (currentTime: number) => void
  onLoadedMetadata?: (duration: number) => void
  onEnded?: () => void
  onPlay?: () => void
  onPause?: () => void
}

export const useAudio = (options: UseAudioOptions = {}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const {
    currentSong,
    isPlaying,
    volume,
    isMuted,
    currentTime,
    setCurrentTime,
    setDuration,
    play: setPlay,
    pause: setPause,
    playNext,
  } = usePlayerStore()

  const { onTimeUpdate, onLoadedMetadata, onEnded, onPlay, onPause } = options

  const ensureAudio = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio()
    }
    return audioRef.current
  }, [])

  useEffect(() => {
    const audio = ensureAudio()
    
    const handleTimeUpdate = () => {
      if (audio) {
        setCurrentTime(audio.currentTime)
        onTimeUpdate?.(audio.currentTime)
      }
    }

    const handleLoadedMetadata = () => {
      if (audio) {
        setDuration(audio.duration)
        onLoadedMetadata?.(audio.duration)
      }
    }

    const handleEnded = () => {
      setPause()
      onEnded?.()
      playNext()
    }

    const handlePlay = () => {
      setPlay()
      onPlay?.()
    }

    const handlePause = () => {
      setPause()
      onPause?.()
    }

    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
    }
  }, [ensureAudio, setCurrentTime, setDuration, setPlay, setPause, playNext, onTimeUpdate, onLoadedMetadata, onEnded, onPlay, onPause])

  useEffect(() => {
    const audio = ensureAudio()
    if (currentSong) {
      audio.src = currentSong.url
      audio.load()
      if (isPlaying) {
        audio.play().catch(console.error)
      }
    }
  }, [currentSong, ensureAudio])

  useEffect(() => {
    const audio = ensureAudio()
    if (isPlaying && currentSong) {
      audio.play().catch(console.error)
    } else {
      audio.pause()
    }
  }, [isPlaying, currentSong, ensureAudio])

  useEffect(() => {
    const audio = ensureAudio()
    audio.volume = isMuted ? 0 : volume
  }, [volume, isMuted, ensureAudio])

  const seek = useCallback(
    (time: number) => {
      const audio = ensureAudio()
      if (audio) {
        const clampedTime = Math.max(0, Math.min(time, audio.duration || 0))
        audio.currentTime = clampedTime
        setCurrentTime(clampedTime)
      }
    },
    [ensureAudio, setCurrentTime]
  )

  const setVolume = useCallback(
    (newVolume: number) => {
      const audio = ensureAudio()
      const clampedVolume = Math.max(0, Math.min(1, newVolume))
      audio.volume = clampedVolume
      usePlayerStore.getState().setVolume(clampedVolume)
    },
    [ensureAudio]
  )

  const toggleMute = useCallback(() => {
    usePlayerStore.getState().toggleMute()
  }, [])

  const load = useCallback(
    (url: string) => {
      const audio = ensureAudio()
      audio.src = url
      audio.load()
    },
    [ensureAudio]
  )

  return {
    audioRef,
    seek,
    setVolume,
    toggleMute,
    load,
    currentTime,
    ensureAudio,
  }
}
