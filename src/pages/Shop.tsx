import { motion } from 'framer-motion'
import { useState } from 'react'

const categories = [
  { id: 'all', name: '全部' },
  { id: 'cd', name: 'CD/黑胶' },
  { id: 'digital', name: '数字专辑' },
  { id: 'peripheral', name: '周边' },
  { id: 'ticket', name: '门票' },
]

const products = [
  {
    id: '1',
    name: '周杰伦 - 最伟大的作品 CD',
    category: 'cd',
    price: 128,
    originalPrice: 158,
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20CD%20album%20cover%20Jay%20Chou%20greatest%20works%20of%20art%20elegant%20packaging&image_size=square',
    sales: 12580,
    isNew: true,
  },
  {
    id: '2',
    name: '周杰伦 - 范特西 黑胶唱片',
    category: 'cd',
    price: 399,
    originalPrice: 499,
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vinyl%20record%20album%20Jay%20Chou%20Fantasy%20classic%20retro%20packaging&image_size=square',
    sales: 5680,
    isHot: true,
  },
  {
    id: '3',
    name: '周杰伦 - 七里香 数字专辑',
    category: 'digital',
    price: 20,
    originalPrice: 25,
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=digital%20music%20album%20Jay%20Chou%20Common%20Jasmine%20Orange%20modern%20digital%20art&image_size=square',
    sales: 89560,
    isHot: true,
  },
  {
    id: '4',
    name: '云音乐 联名耳机',
    category: 'peripheral',
    price: 299,
    originalPrice: 399,
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=premium%20wireless%20headphones%20red%20and%20black%20music%20theme%20product%20photo&image_size=square',
    sales: 3420,
    isNew: true,
  },
  {
    id: '5',
    name: '周杰伦 演唱会门票',
    category: 'ticket',
    price: 880,
    originalPrice: 1080,
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=concert%20ticket%20Jay%20Chou%20world%20tour%20premium%20VIP%20pass%20elegant%20design&image_size=square',
    sales: 2560,
    isHot: true,
  },
  {
    id: '6',
    name: '云音乐 定制T恤',
    category: 'peripheral',
    price: 99,
    originalPrice: 129,
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=black%20cotton%20t-shirt%20with%20music%20note%20design%20red%20accent%20product%20photo&image_size=square',
    sales: 7890,
  },
  {
    id: '7',
    name: '周杰伦 - 叶惠美 数字专辑',
    category: 'digital',
    price: 15,
    originalPrice: 20,
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=digital%20album%20cover%20Jay%20Chou%20Ye%20Hui%20Mei%20warm%20artistic%20design&image_size=square',
    sales: 45230,
  },
  {
    id: '8',
    name: '云音乐 蓝牙音箱',
    category: 'peripheral',
    price: 199,
    originalPrice: 269,
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=compact%20bluetooth%20speaker%20red%20and%20black%20modern%20design%20product%20photo&image_size=square',
    sales: 4560,
    isNew: true,
  },
]

export const Shop: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="pb-20"
    >
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-text-light">商城</h2>
        <div className="flex items-center gap-4">
          <button className="text-text-secondary hover:text-text-light transition-colors flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
            </svg>
            <span className="text-sm">购物车</span>
          </button>
          <button className="text-text-secondary hover:text-text-light transition-colors flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span className="text-sm">收藏</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
        {categories.map((category) => (
          <motion.button
            key={category.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory(category.id)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
              activeCategory === category.id
                ? 'bg-primary text-white'
                : 'bg-dark-bg-2 text-text-secondary hover:bg-dark-bg-3 hover:text-text-light'
            }`}
          >
            {category.name}
          </motion.button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -5 }}
            className="bg-dark-bg-2 rounded-lg overflow-hidden cursor-pointer group"
          >
            <div className="relative aspect-square overflow-hidden">
              <img
                src={product.cover}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                  </svg>
                </button>
              </div>
              {product.isNew && (
                <div className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
                  新品
                </div>
              )}
              {product.isHot && (
                <div className="absolute top-2 left-2 bg-primary text-white text-xs px-2 py-1 rounded">
                  热卖
                </div>
              )}
            </div>
            <div className="p-3">
              <h4 className="text-text-light text-sm font-medium mb-2 line-clamp-2 h-10">
                {product.name}
              </h4>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-primary text-lg font-bold">¥{product.price}</span>
                <span className="text-text-secondary text-sm line-through">¥{product.originalPrice}</span>
              </div>
              <p className="text-text-secondary text-xs">已售 {product.sales.toLocaleString()}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-text-secondary">
          <svg className="w-16 h-16 mb-4 opacity-50" fill="currentColor" viewBox="0 0 24 24">
            <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
          </svg>
          <p>该分类暂无商品</p>
        </div>
      )}
    </motion.div>
  )
}
