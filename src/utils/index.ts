export const formatTime = (seconds: number): string => {
  if (isNaN(seconds) || seconds < 0) return '00:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

export const parseLyrics = (lyricsStr: string): { time: number; text: string }[] => {
  const lines = lyricsStr.split('\n')
  const timeRegex = /\[(\d{2}):(\d{2})\.(\d{2,3})\]/
  
  return lines
    .map(line => {
      const match = line.match(timeRegex)
      if (match) {
        const minutes = parseInt(match[1])
        const seconds = parseInt(match[2])
        const milliseconds = parseInt(match[3])
        const time = minutes * 60 + seconds + milliseconds / 1000
        const text = line.replace(timeRegex, '').trim()
        return { time, text }
      }
      return null
    })
    .filter(Boolean) as { time: number; text: string }[]
}

export const getRandomIndex = (currentIndex: number, total: number): number => {
  if (total <= 1) return 0
  let newIndex
  do {
    newIndex = Math.floor(Math.random() * total)
  } while (newIndex === currentIndex && total > 1)
  return newIndex
}
