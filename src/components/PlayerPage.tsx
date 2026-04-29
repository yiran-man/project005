import { usePlayerStore } from '@/stores/playerStore'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { PlayButton } from './PlayButton'
import { PrevButton, NextButton } from './NavigationButtons'
import { ProgressBar } from './ProgressBar'
import { VolumeControl } from './VolumeControl'
import { PlayModeButton } from './PlayModeButton'

export const PlayerPage: React.FC = () => {
  const { currentSong, showPlayerPage, togglePlayerPage, isPlaying, currentTime } = usePlayerStore()
  const lyricsContainerRef = useRef<HTMLDivElement>(null)
  const [currentLyricIndex, setCurrentLyricIndex] = useState(-1)

  useEffect(() => {
    if (!currentSong?.lyrics) return
    
    const lyrics = currentSong.lyrics
    let index = -1
    
    for (let i = 0; i < lyrics.length; i++) {
      if (currentTime >= lyrics[i].time) {
        index = i
      }
    }
    
    setCurrentLyricIndex(index)
  }, [currentTime, currentSong])

  useEffect(() => {
    if (currentLyricIndex >= 0 && lyricsContainerRef.current) {
      const lyricElements = lyricsContainerRef.current.querySelectorAll('.lyric-line')
      const currentElement = lyricElements[currentLyricIndex] as HTMLElement
      
      if (currentElement) {
        currentElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  }, [currentLyricIndex])

  if (!showPlayerPage) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 bg-dark-bg overflow-hidden"
      >
        {/* 背景模糊效果 */}
        {currentSong && (
          <div
            className="absolute inset-0 bg-cover bg-center blur-3xl opacity-30"
            style={{ backgroundImage: `url(${currentSong.cover})` }}
          />
        )}
        
        {/* 遮罩层 */}
        <div className="absolute inset-0 bg-dark-bg bg-opacity-80" />

        {/* 顶部关闭按钮 */}
        <div className="relative z-10 flex justify-between items-center px-8 py-4">
          <button
            onClick={togglePlayerPage}
            className="text-text-light hover:text-primary transition-colors"
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>
          
          <div className="text-text-light text-center">
            {currentSong && (
              <>
                <h2 className="text-xl font-medium">{currentSong.name}</h2>
                <p className="text-sm text-text-secondary mt-1">{currentSong.artist} - {currentSong.album}</p>
              </>
            )}
          </div>
          
          <div className="w-8" />
        </div>

        {/* 主体内容 */}
        <div className="relative z-10 flex h-[calc(100vh-180px)] items-center justify-center gap-20 px-8">
          {/* 左侧：唱片 */}
          <div className="flex items-center justify-center">
            <motion.div
              className={`relative w-80 h-80 rounded-full bg-dark-bg-3 shadow-2xl ${
                isPlaying ? 'rotate-disc' : 'rotate-disc rotate-disc-paused'
              }`}
              style={{ transition: 'animation-play-state 0.3s' }}
            >
              {/* 唱片外圈 */}
              <div className="absolute inset-4 rounded-full bg-dark-bg border-8 border-dark-bg-2">
                {/* 唱片纹路 */}
                <div className="absolute inset-4 rounded-full border border-dark-bg-3 opacity-30" />
                <div className="absolute inset-8 rounded-full border border-dark-bg-3 opacity-30" />
                <div className="absolute inset-12 rounded-full border border-dark-bg-3 opacity-30" />
              </div>
              
              {/* 中心封面 */}
              {currentSong && (
                <div className="absolute inset-20 rounded-full overflow-hidden shadow-inner">
                  <img
                    src={currentSong.cover}
                    alt={currentSong.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              
              {/* 中心圆孔 */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-dark-bg-2 border-2 border-dark-bg-3" />
              </div>
            </motion.div>
            
            {/* 唱针 */}
            <motion.div
              className="absolute top-0 right-0 origin-top-right"
              animate={{ rotate: isPlaying ? 15 : -10 }}
              transition={{ duration: 0.5 }}
            >
              <svg width="100" height="150" viewBox="0 0 100 150" className="text-dark-bg-3">
                <circle cx="80" cy="20" r="15" fill="currentColor" />
                <path
                  d="M80 35 L40 100 L35 140 L50 140 L60 100 Z"
                  fill="currentColor"
                />
                <circle cx="45" cy="120" r="8" fill="#404040" />
              </svg>
            </motion.div>
          </div>

          {/* 右侧：歌词 */}
          <div className="w-96 h-full flex flex-col">
            <h3 className="text-text-light text-lg font-medium mb-4 text-center">歌词</h3>
            <div
              ref={lyricsContainerRef}
              className="flex-1 overflow-y-auto pr-4"
            >
              {currentSong?.lyrics && currentSong.lyrics.length > 0 ? (
                <div className="space-y-4 py-8">
                  {currentSong.lyrics.map((line, index) => (
                    <motion.div
                      key={index}
                      className={`lyric-line text-center py-2 transition-all duration-300 ${
                        index === currentLyricIndex
                          ? 'text-primary text-xl font-medium'
                          : 'text-text-secondary text-base'
                      }`}
                      animate={{
                        scale: index === currentLyricIndex ? 1.1 : 1,
                      }}
                    >
                      {line.text || '...'}
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-text-secondary">
                  暂无歌词
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 底部控制栏 */}
        <div className="relative z-10 px-8 py-4 bg-dark-bg-2 bg-opacity-50">
          <div className="max-w-4xl mx-auto">
            <ProgressBar className="mb-4" />
            
            <div className="flex items-center justify-between">
              <VolumeControl />
              
              <div className="flex items-center gap-4">
                <PrevButton />
                <PlayButton size="lg" />
                <NextButton />
              </div>
              
              <PlayModeButton showLabel />
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
