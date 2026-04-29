import { motion } from 'framer-motion'
import { sampleSongs } from '@/data/songs'

const friends = [
  {
    id: '1',
    name: '小明',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20avatar%20of%20a%20young%20man%20with%20glasses%20friendly%20smile&image_size=square',
    status: '正在听 ' + sampleSongs[0].name,
    isOnline: true,
  },
  {
    id: '2',
    name: '小红',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20avatar%20of%20a%20young%20woman%20with%20long%20hair%20smiling&image_size=square',
    status: '正在听 ' + sampleSongs[1].name,
    isOnline: true,
  },
  {
    id: '3',
    name: '小李',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20avatar%20of%20a%20young%20man%20with%20short%20hair%20cool%20look&image_size=square',
    status: '1小时前在线',
    isOnline: false,
  },
  {
    id: '4',
    name: '小王',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20avatar%20of%20a%20young%20woman%20with%20bob%20hair%20cute%20smile&image_size=square',
    status: '正在听 ' + sampleSongs[2].name,
    isOnline: true,
  },
]

const activities = [
  {
    id: '1',
    user: friends[0],
    song: sampleSongs[0],
    action: '分享了一首歌曲',
    time: '10分钟前',
    likes: 23,
    comments: 5,
  },
  {
    id: '2',
    user: friends[1],
    song: sampleSongs[1],
    action: '创建了新歌单',
    time: '30分钟前',
    likes: 45,
    comments: 12,
  },
  {
    id: '3',
    user: friends[3],
    song: sampleSongs[3],
    action: '收藏了这首歌曲',
    time: '1小时前',
    likes: 18,
    comments: 3,
  },
]

export const Friends: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="pb-20"
    >
      <h2 className="text-2xl font-bold text-text-light mb-8">朋友</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-dark-bg-2 rounded-lg p-4">
            <h3 className="text-lg font-medium text-text-light mb-4">在线好友</h3>
            <div className="space-y-3">
              {friends.map((friend, index) => (
                <motion.div
                  key={friend.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-dark-bg-3 transition-colors cursor-pointer"
                >
                  <div className="relative">
                    <img
                      src={friend.avatar}
                      alt={friend.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    {friend.isOnline && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-dark-bg-2" />
                    )}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="text-text-light text-sm font-medium">{friend.name}</p>
                    <p className="text-text-secondary text-xs truncate">{friend.status}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-lg font-medium text-text-light mb-4">好友动态</h3>
          <div className="space-y-4">
            {activities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                className="bg-dark-bg-2 rounded-lg p-4"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={activity.user.avatar}
                    alt={activity.user.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-text-light font-medium">{activity.user.name}</span>
                      <span className="text-primary text-sm">{activity.action}</span>
                    </div>
                    <p className="text-text-secondary text-xs mb-3">{activity.time}</p>
                    
                    <div className="flex items-center gap-3 p-3 bg-dark-bg-3 rounded-lg">
                      <img
                        src={activity.song.cover}
                        alt={activity.song.name}
                        className="w-14 h-14 rounded object-cover"
                      />
                      <div className="flex-1 overflow-hidden">
                        <p className="text-text-light text-sm font-medium truncate">
                          {activity.song.name}
                        </p>
                        <p className="text-text-secondary text-xs truncate">
                          {activity.song.artist}
                        </p>
                      </div>
                      <button className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-primary-dark transition-colors">
                        <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </button>
                    </div>

                    <div className="flex items-center gap-6 mt-3 pt-3 border-t border-dark-bg-3">
                      <button className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                        <span className="text-sm">{activity.likes}</span>
                      </button>
                      <button className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM18 14H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
                        </svg>
                        <span className="text-sm">{activity.comments}</span>
                      </button>
                      <button className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z" />
                        </svg>
                        <span className="text-sm">分享</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
