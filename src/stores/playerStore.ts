import { create } from 'zustand'
import { Song, PlayMode } from '@/types'
import { getRandomIndex } from '@/utils'

interface PlayerState {
  currentSong: Song | null
  playlist: Song[]
  currentIndex: number
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  isMuted: boolean
  playMode: PlayMode
  showPlayerPage: boolean
  showPlaylist: boolean

  setCurrentSong: (song: Song) => void
  setPlaylist: (songs: Song[]) => void
  setCurrentIndex: (index: number) => void
  play: () => void
  pause: () => void
  togglePlay: () => void
  setCurrentTime: (time: number) => void
  setDuration: (duration: number) => void
  setVolume: (volume: number) => void
  toggleMute: () => void
  setPlayMode: (mode: PlayMode) => void
  togglePlayMode: () => void
  playNext: () => void
  playPrev: () => void
  togglePlayerPage: () => void
  togglePlaylist: () => void
  playSongFromPlaylist: (index: number) => void
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentSong: null,
  playlist: [],
  currentIndex: -1,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.8,
  isMuted: false,
  playMode: 'sequence',
  showPlayerPage: false,
  showPlaylist: false,

  setCurrentSong: (song) => set({ currentSong: song }),
  
  setPlaylist: (songs) => set({ playlist: songs }),
  
  setCurrentIndex: (index) => set({ currentIndex: index }),
  
  play: () => set({ isPlaying: true }),
  
  pause: () => set({ isPlaying: false }),
  
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  
  setCurrentTime: (time) => set({ currentTime: time }),
  
  setDuration: (duration) => set({ duration }),
  
  setVolume: (volume) => set({ volume: Math.max(0, Math.min(1, volume)) }),
  
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
  
  setPlayMode: (mode) => set({ playMode: mode }),
  
  togglePlayMode: () =>
    set((state) => {
      const modes: PlayMode[] = ['sequence', 'loop', 'random']
      const currentIndex = modes.indexOf(state.playMode)
      const nextMode = modes[(currentIndex + 1) % modes.length]
      return { playMode: nextMode }
    }),

  playNext: () => {
    const { playlist, currentIndex, playMode } = get()
    if (playlist.length === 0) return

    let nextIndex: number
    
    if (playMode === 'random') {
      nextIndex = getRandomIndex(currentIndex, playlist.length)
    } else if (playMode === 'loop') {
      nextIndex = currentIndex
    } else {
      nextIndex = (currentIndex + 1) % playlist.length
    }

    const nextSong = playlist[nextIndex]
    set({
      currentIndex: nextIndex,
      currentSong: nextSong,
      currentTime: 0,
      isPlaying: true,
    })
  },

  playPrev: () => {
    const { playlist, currentIndex, playMode } = get()
    if (playlist.length === 0) return

    let prevIndex: number
    
    if (playMode === 'random') {
      prevIndex = getRandomIndex(currentIndex, playlist.length)
    } else if (playMode === 'loop') {
      prevIndex = currentIndex
    } else {
      prevIndex = currentIndex <= 0 ? playlist.length - 1 : currentIndex - 1
    }

    const prevSong = playlist[prevIndex]
    set({
      currentIndex: prevIndex,
      currentSong: prevSong,
      currentTime: 0,
      isPlaying: true,
    })
  },

  togglePlayerPage: () => set((state) => ({ showPlayerPage: !state.showPlayerPage })),
  
  togglePlaylist: () => set((state) => ({ showPlaylist: !state.showPlaylist })),
  
  playSongFromPlaylist: (index) => {
    const { playlist } = get()
    if (index < 0 || index >= playlist.length) return
    
    const song = playlist[index]
    set({
      currentIndex: index,
      currentSong: song,
      currentTime: 0,
      isPlaying: true,
    })
  },
}))
