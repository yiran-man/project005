import { usePlayerStore } from '@/stores/playerStore'
import { motion, AnimatePresence } from 'framer-motion'
import { PlayMode } from '@/types'

interface PlayModeButtonProps {
  className?: string
  showLabel?: boolean
}

const modeConfig: Record<PlayMode, { icon: React.ReactNode; label: string }> = {
  sequence: {
    label: '顺序播放',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z" />
      </svg>
    ),
  },
  loop: {
    label: '循环播放',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z" />
      </svg>
    ),
  },
  random: {
    label: '随机播放',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z" />
      </svg>
    ),
  },
}

export const PlayModeButton: React.FC<PlayModeButtonProps> = ({ className = '', showLabel = false }) => {
  const { playMode, togglePlayMode, currentSong } = usePlayerStore()
  const config = modeConfig[playMode]

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={togglePlayMode}
      disabled={!currentSong}
      className={`flex items-center gap-2 transition-colors ${
        currentSong ? 'hover:text-primary text-text-light' : 'opacity-50 cursor-not-allowed text-text-secondary'
      } ${className}`}
      title={config.label}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={playMode}
          initial={{ opacity: 0, rotate: -90 }}
          animate={{ opacity: 1, rotate: 0 }}
          exit={{ opacity: 0, rotate: 90 }}
          transition={{ duration: 0.2 }}
        >
          {config.icon}
        </motion.div>
      </AnimatePresence>
      {showLabel && <span className="text-sm">{config.label}</span>}
    </motion.button>
  )
}
