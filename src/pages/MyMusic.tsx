import { motion } from 'framer-motion'
import { sampleSongs } from '@/data/songs'
import { usePlayerStore } from '@/stores/playerStore'
import { formatTime } from '@/utils'

const playlists = [
  {
    id: '1',
    name: '我喜欢的音乐',
    cover: sampleSongs[0].cover,
    songCount: 42,
    description: '收藏的喜欢的歌曲',
  },
  {
    id: '2',
    name: '最近播放',
    cover: sampleSongs[1].cover,
    songCount: 15,
    description: '最近播放的歌曲',
  },
  {
    id: '3',
    name: '下载管理',
    cover: sampleSongs[2].cover,
    songCount: 8,
    description: '已下载的歌曲',
  },
  {
    id: '4',
    name: '跑步歌单',
    cover: sampleSongs[3].cover,
    songCount: 25,
    description: '运动时听的歌曲',
  },
  {
    id: '5',
    name: '学习专注',
    cover: sampleSongs[4].cover,
    songCount: 18,
    description: '学习时听的轻音乐',
  },
]

export const MyMusic: React.FC = () => {
  const { setPlaylist, playSongFromPlaylist } = usePlayerStore()

  const handlePlayPlaylist = (index: number) => {
    setPlaylist(sampleSongs)
    playSongFromPlaylist(index)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="pb-20"
    >
      <h2 className="text-2xl font-bold text-text-light mb-8">我的音乐</h2>

      <div className="mb-12">
        <h3 className="text-lg font-medium text-text-light mb-4">我的歌单</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {playlists.map((playlist, index) => (
            <motion.div
              key={playlist.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group cursor-pointer"
              onClick={() => handlePlayPlaylist(0)}
            >
              <div className="relative mb-3">
                <img
                  src={playlist.cover}
                  alt={playlist.name}
                  className="w-full aspect-square rounded-lg object-cover shadow-lg group-hover:shadow-xl transition-shadow"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                    <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                  {playlist.songCount} 首
                </div>
              </div>
              <h4 className="text-text-light text-sm font-medium truncate group-hover:text-primary transition-colors">
                {playlist.name}
              </h4>
              <p className="text-text-secondary text-xs truncate mt-1">
                {playlist.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium text-text-light mb-4">最近播放</h3>
        <div className="bg-dark-bg-2 rounded-lg overflow-hidden">
          <div className="grid grid-cols-12 gap-4 px-4 py-3 text-text-secondary text-sm border-b border-dark-bg-3">
            <div className="col-span-1 text-center">#</div>
            <div className="col-span-5">歌曲</div>
            <div className="col-span-3">专辑</div>
            <div className="col-span-2">时长</div>
            <div className="col-span-1"></div>
          </div>
          <div className="divide-y divide-dark-bg-3">
            {sampleSongs.map((song, index) => (
              <motion.div
                key={song.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => {
                  setPlaylist(sampleSongs)
                  playSongFromPlaylist(index)
                }}
                className="grid grid-cols-12 gap-4 px-4 py-3 cursor-pointer hover:bg-dark-bg-3 transition-colors group"
              >
                <div className="col-span-1 flex items-center justify-center text-text-secondary">
                  {index + 1}
                </div>
                <div className="col-span-5 flex items-center gap-3">
                  <img
                    src={song.cover}
                    alt={song.name}
                    className="w-10 h-10 rounded object-cover"
                  />
                  <div className="overflow-hidden">
                    <p className="text-text-light text-sm truncate group-hover:text-primary transition-colors">
                      {song.name}
                    </p>
                    <p className="text-text-secondary text-xs truncate">
                      {song.artist}
                    </p>
                  </div>
                </div>
                <div className="col-span-3 flex items-center text-text-secondary text-sm truncate">
                  {song.album}
                </div>
                <div className="col-span-2 flex items-center text-text-secondary text-sm">
                  {formatTime(song.duration)}
                </div>
                <div className="col-span-1 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
