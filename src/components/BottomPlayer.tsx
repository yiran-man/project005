import { usePlayerStore } from '@/stores/playerStore'
import { motion } from 'framer-motion'
import { PlayButton } from './PlayButton'
import { PrevButton, NextButton } from './NavigationButtons'
import { PlayModeButton } from './PlayModeButton'
import { VolumeControl } from './VolumeControl'
import { ProgressBar } from './ProgressBar'

export const BottomPlayer: React.FC = () => {
  const { currentSong, togglePlayerPage, togglePlaylist, showPlaylist } = usePlayerStore()

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className="fixed bottom-0 left-0 right-0 bg-dark-bg-2 border-t border-dark-bg-3 px-4 py-2 z-50"
    >
      <div className="max-w-screen-xl mx-auto">
        <ProgressBar className="mb-2" />
        
        <div className="flex items-center justify-between h-16">
          {/* 左侧：歌曲信息 */}
          <div className="flex items-center gap-3 w-64">
            {currentSong ? (
              <>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="cursor-pointer relative"
                  onClick={togglePlayerPage}
                >
                  <img
                    src={currentSong.cover}
                    alt={currentSong.name}
                    className="w-12 h-12 rounded object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20 rounded opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                    </svg>
                  </div>
                </motion.div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-text-light text-sm truncate hover:text-primary cursor-pointer transition-colors" title={currentSong.name}>
                    {currentSong.name}
                  </span>
                  <span className="text-text-secondary text-xs truncate" title={currentSong.artist}>
                    {currentSong.artist}
                  </span>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded bg-dark-bg-3 flex items-center justify-center">
                  <svg className="w-6 h-6 text-text-secondary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                  </svg>
                </div>
                <span className="text-text-secondary text-sm">暂无播放</span>
              </div>
            )}
          </div>

          {/* 中间：播放控制 */}
          <div className="flex items-center gap-2">
            <PrevButton />
            <PlayButton />
            <NextButton />
          </div>

          {/* 右侧：音量、播放模式、列表 */}
          <div className="flex items-center gap-4 w-64 justify-end">
            <PlayModeButton />
            <VolumeControl />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={togglePlaylist}
              className={`p-2 rounded-full transition-colors ${
                showPlaylist ? 'text-primary bg-primary bg-opacity-10' : 'text-text-light hover:text-primary hover:bg-dark-bg-3'
              }`}
              title="播放列表"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
