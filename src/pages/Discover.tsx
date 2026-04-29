import { motion } from 'framer-motion'
import { sampleSongs } from '@/data/songs'
import { SongList } from '@/components'

export const Discover: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="mb-8 rounded-xl overflow-hidden relative h-64 bg-gradient-to-r from-primary to-primary-dark"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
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
                transition={{ delay: 0.3 + index * 0.1 }}
                className="relative"
              >
                <img
                  src={song.cover}
                  alt={song.name}
                  className="w-32 h-32 rounded-lg object-cover shadow-2xl"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <SongList songs={sampleSongs} title="热门歌曲" />
      </motion.div>
    </motion.div>
  )
}
