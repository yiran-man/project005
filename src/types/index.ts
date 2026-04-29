export interface Song {
  id: string
  name: string
  artist: string
  album: string
  cover: string
  url: string
  duration: number
  lyrics: LyricLine[]
}

export interface LyricLine {
  time: number
  text: string
}

export type PlayMode = 'sequence' | 'loop' | 'random'
