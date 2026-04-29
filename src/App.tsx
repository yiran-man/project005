import { useEffect } from 'react'
import { useAudio } from '@/hooks/useAudio'
import { usePlayerStore } from '@/stores/playerStore'
import { BottomPlayer, PlayerPage, SongList } from '@/components'
import { sampleSongs } from '@/data/songs'
import { formatTime } from '@/utils'
import { motion } from 'framer-motion'

function App() {
  const { setPlaylist, currentSong } = usePlayerStore()
  
  useAudio({
    onTimeUpdate: (currentTime) => {
    },
    onLoadedMetadata: (duration) => {
    },
    onEnded: () => {
    },
    onPlay: () => {
    },
    onPause: () => {
    },
  })

  useEffect(() => {
    setPlaylist(sampleSongs)
  }, [setPlaylist])

  return (
    <div className="min-h-screen bg-dark-bg text-text-light">
      {/* 头部 */}
      <header className="sticky top-0 z-40 bg-dark-bg-2 border-b border-dark-bg-3 px-8 py-4">
        <div className="max-w-screen-xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-text-light">云音乐</h1>
          </div>
          
          <nav className="flex items-center gap-6">
            <a href="#" className="text-primary font-medium">发现音乐</a>
            <a href="#" className="text-text-secondary hover:text-text-light transition-colors">我的音乐</a>
            <a href="#" className="text-text-secondary hover:text-text-light transition-colors">朋友</a>
            <a href="#" className="text-text-secondary hover:text-text-light transition-colors">商城</a>
          </nav>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="搜索歌曲、歌手、专辑..."
                className="bg-dark-bg-3 text-text-light placeholder:text-text-secondary rounded-full px-4 py-2 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50"
              />
              <svg
                className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
              </svg>
            </div>
            <div className="w-8 h-8 rounded-full bg-dark-bg-3 flex items-center justify-center">
              <svg className="w-5 h-5 text-text-secondary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="max-w-screen-xl mx-auto px-8 py-8 pb-40">
        {/* Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 rounded-xl overflow-hidden relative h-64 bg-gradient-to-r from-primary to-primary-dark"
        >
          <div className="absolute inset-0 flex items-center justify-between px-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">推荐歌单</h2>
              <p className="text-white text-opacity-80 mb-4">根据你的音乐口味，为你推荐</p>
              <button className="bg-white text-primary px-6 py-2 rounded-full font-medium hover:bg-opacity-90 transition-all">
                查看全部
              </button>
            </div>
            <div className="flex gap-4">
              {sampleSongs.slice(0, 3).map((song, index) => (
                <motion.div
                  key={song.id}
                  initial={{ scale: 0, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="relative"
                >
                  <img
                    src={song.cover}
                    alt={song.name}
                    className="w-32 h-32 rounded-lg object-cover shadow-2xl"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-30 rounded-lg opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                    <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 歌曲列表 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <SongList songs={sampleSongs} title="热门歌曲" />
        </motion.div>
      </main>

      {/* 底部播放栏 */}
      <BottomPlayer />

      {/* 播放详情页 */}
      <PlayerPage />

      {/* 播放列表弹窗 */}
      <PlaylistSidebar />
    </div>
  )
}

function PlaylistSidebar() {
  const { showPlaylist, togglePlaylist, playlist, currentIndex, playSongFromPlaylist, isPlaying } = usePlayerStore()

  if (!showPlaylist) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50"
      onClick={togglePlaylist}
    >
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="absolute right-0 top-0 bottom-0 w-96 bg-dark-bg-2 border-l border-dark-bg-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-dark-bg-3">
          <h3 className="text-text-light font-medium">播放列表 ({playlist.length})</h3>
          <button
            onClick={togglePlaylist}
            className="text-text-secondary hover:text-text-light transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>
        </div>
        
        <div className="overflow-y-auto h-[calc(100%-64px)]">
          {playlist.map((song, index) => (
            <motion.div
              key={song.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.03 }}
              onClick={() => playSongFromPlaylist(index)}
              className={`flex items-center gap-3 px-6 py-3 cursor-pointer transition-colors ${
                currentIndex === index ? 'bg-primary bg-opacity-10' : 'hover:bg-dark-bg-3'
              }`}
            >
              <div className="w-8 flex items-center justify-center">
                {currentIndex === index && isPlaying ? (
                  <div className="flex items-end gap-0.5 h-4">
                    <motion.div
                      className="w-1 bg-primary rounded-full"
                      animate={{ height: ['4px', '12px', '4px'] }}
                      transition={{ duration: 0.6, repeat: Infinity }}
                    />
                    <motion.div
                      className="w-1 bg-primary rounded-full"
                      animate={{ height: ['8px', '4px', '8px'] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                    />
                  </div>
                ) : (
                  <span className={`text-sm ${currentIndex === index ? 'text-primary' : 'text-text-secondary'}`}>
                    {index + 1}
                  </span>
                )}
              </div>
              <img
                src={song.cover}
                alt={song.name}
                className="w-10 h-10 rounded object-cover"
              />
              <div className="flex-1 overflow-hidden">
                <p className={`text-sm truncate ${currentIndex === index ? 'text-primary' : 'text-text-light'}`}>
                  {song.name}
                </p>
                <p className="text-xs text-text-secondary truncate">
                  {song.artist}
                </p>
              </div>
              <span className="text-xs text-text-secondary">
                {formatTime(song.duration)}
              </span>
            </motion.div>
          ))}
          
          {playlist.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-text-secondary">
              <svg className="w-12 h-12 mb-2 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z" />
              </svg>
              <p className="text-sm">播放列表为空</p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default App
