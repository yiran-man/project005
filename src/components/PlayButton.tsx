import { usePlayerStore } from '@/stores/playerStore'
import { motion } from 'framer-motion'

interface PlayButtonProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export const PlayButton: React.FC<PlayButtonProps> = ({ className = '', size = 'md' }) => {
  const { isPlaying, togglePlay, currentSong } = usePlayerStore()

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  }

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  }

  if (!currentSong) {
    return (
      <div className={`${sizeClasses[size]} rounded-full bg-dark-bg-3 flex items-center justify-center opacity-50 ${className}`}>
        <svg className={`${iconSizes[size]} text-text-secondary`} fill="currentColor" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>
    )
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={togglePlay}
      className={`${sizeClasses[size]} rounded-full bg-primary hover:bg-primary-dark flex items-center justify-center transition-colors ${className}`}
    >
      {isPlaying ? (
        <svg className={`${iconSizes[size]} text-white`} fill="currentColor" viewBox="0 0 24 24">
          <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
        </svg>
      ) : (
        <svg className={`${iconSizes[size]} text-white ml-1`} fill="currentColor" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z" />
        </svg>
      )}
    </motion.button>
  )
}
