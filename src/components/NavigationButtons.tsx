import { usePlayerStore } from '@/stores/playerStore'
import { motion } from 'framer-motion'

interface NavigationButtonsProps {
  className?: string
}

export const PrevButton: React.FC<NavigationButtonsProps> = ({ className = '' }) => {
  const { playPrev, currentSong } = usePlayerStore()

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={playPrev}
      disabled={!currentSong}
      className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
        currentSong ? 'hover:bg-dark-bg-3 text-text-light' : 'opacity-50 cursor-not-allowed text-text-secondary'
      } ${className}`}
    >
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
      </svg>
    </motion.button>
  )
}

export const NextButton: React.FC<NavigationButtonsProps> = ({ className = '' }) => {
  const { playNext, currentSong } = usePlayerStore()

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={playNext}
      disabled={!currentSong}
      className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
        currentSong ? 'hover:bg-dark-bg-3 text-text-light' : 'opacity-50 cursor-not-allowed text-text-secondary'
      } ${className}`}
    >
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
      </svg>
    </motion.button>
  )
}
