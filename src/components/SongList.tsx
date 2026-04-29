import { usePlayerStore } from '@/stores/playerStore'
import { Song } from '@/types'
import { formatTime } from '@/utils'
import { motion, AnimatePresence } from 'framer-motion'

interface SongListProps {
  songs: Song[]
  title?: string
}

export const SongList: React.FC<SongListProps> = ({ songs, title = '歌曲列表' }) => {
  const { currentSong, currentIndex, isPlaying, playSongFromPlaylist, setPlaylist } = usePlayerStore()

  const handlePlaySong = (index: number) => {
    setPlaylist(songs)
    playSongFromPlaylist(index)
  }

  const isCurrentSong = (song: Song, index: number): boolean => {
    return currentSong?.id === song.id || currentIndex === index
  }

  return (
    <div className="w-full">
      <h2 className="text-text-light text-xl font-medium mb-4">{title}</h2>
      
      {/* 表头 */}
      <div className="grid grid-cols-12 gap-4 px-4 py-2 text-text-secondary text-sm border-b border-dark-bg-3">
        <div className="col-span-1 text-center">#</div>
        <div className="col-span-5">标题</div>
        <div className="col-span-3">专辑</div>
        <div className="col-span-2">时长</div>
        <div className="col-span-1"></div>
      </div>

      {/* 歌曲列表 */}
      <div className="divide-y divide-dark-bg-3">
        <AnimatePresence>
          {songs.map((song, index) => (
            <motion.div
              key={song.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => handlePlaySong(index)}
              className={`grid grid-cols-12 gap-4 px-4 py-3 cursor-pointer transition-colors group ${
                isCurrentSong(song, index)
                  ? 'bg-primary bg-opacity-10'
                  : 'hover:bg-dark-bg-3'
              }`}
            >
              {/* 序号/播放状态 */}
              <div className="col-span-1 flex items-center justify-center">
                {isCurrentSong(song, index) && isPlaying ? (
                  <div className="flex items-end gap-0.5 h-4">
                    <motion.div
                      className="w-1 bg-primary rounded-full"
                      animate={{ height: ['4px', '16px', '4px'] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: 0 }}
                    />
                    <motion.div
                      className="w-1 bg-primary rounded-full"
                      animate={{ height: ['8px', '4px', '12px', '8px'] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
                    />
                    <motion.div
                      className="w-1 bg-primary rounded-full"
                      animate={{ height: ['12px', '8px', '4px', '12px'] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }}
                    />
                  </div>
                ) : (
                  <span className={`text-sm ${isCurrentSong(song, index) ? 'text-primary' : 'text-text-secondary'}`}>
                    {index + 1}
                  </span>
                )}
              </div>

              {/* 歌曲信息 */}
              <div className="col-span-5 flex items-center gap-3 overflow-hidden">
                <img
                  src={song.cover}
                  alt={song.name}
                  className="w-10 h-10 rounded object-cover flex-shrink-0"
                />
                <div className="overflow-hidden">
                  <p className={`text-sm truncate ${isCurrentSong(song, index) ? 'text-primary' : 'text-text-light group-hover:text-primary'}`}>
                    {song.name}
                  </p>
                  <p className="text-xs text-text-secondary truncate">
                    {song.artist}
                  </p>
                </div>
              </div>

              {/* 专辑 */}
              <div className="col-span-3 flex items-center">
                <span className={`text-sm truncate ${isCurrentSong(song, index) ? 'text-primary' : 'text-text-secondary'}`}>
                  {song.album}
                </span>
              </div>

              {/* 时长 */}
              <div className="col-span-2 flex items-center">
                <span className={`text-sm ${isCurrentSong(song, index) ? 'text-primary' : 'text-text-secondary'}`}>
                  {formatTime(song.duration)}
                </span>
              </div>

              {/* 操作按钮 */}
              <div className="col-span-1 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handlePlaySong(index)
                  }}
                  className="p-1 hover:bg-dark-bg rounded-full"
                >
                  {isCurrentSong(song, index) && isPlaying ? (
                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 text-text-light" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 空状态 */}
      {songs.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-text-secondary">
          <svg className="w-16 h-16 mb-4 opacity-50" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
          </svg>
          <p>暂无歌曲</p>
        </div>
      )}
    </div>
  )
}
