import { usePlayerStore } from '@/stores/playerStore'
import { formatTime } from '@/utils'
import { useCallback } from 'react'

interface ProgressBarProps {
  className?: string
  showTime?: boolean
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ className = '', showTime = true }) => {
  const { currentTime, duration, currentSong } = usePlayerStore()
  const { seek } = usePlayerStore.getState()

  const handleProgressChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newTime = parseFloat(e.target.value)
      seek(newTime)
    },
    [seek]
  )

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  if (!currentSong) {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        {showTime && <span className="text-xs text-text-secondary w-10 text-right">00:00</span>}
        <div className="flex-1 h-1 bg-dark-bg-3 rounded-full">
          <div className="h-full bg-primary rounded-full" style={{ width: '0%' }} />
        </div>
        {showTime && <span className="text-xs text-text-secondary w-10">00:00</span>}
      </div>
    )
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {showTime && (
        <span className="text-xs text-text-secondary w-10 text-right">{formatTime(currentTime)}</span>
      )}
      <div className="flex-1 relative group">
        <input
          type="range"
          min="0"
          max={duration || 100}
          step="0.1"
          value={currentTime}
          onChange={handleProgressChange}
          className="progress-bar w-full absolute inset-0 opacity-0 cursor-pointer z-10"
        />
        <div className="h-1 bg-dark-bg-3 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-primary rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ left: `calc(${progress}% - 6px)` }}
        />
      </div>
      {showTime && <span className="text-xs text-text-secondary w-10">{formatTime(duration)}</span>}
    </div>
  )
}
