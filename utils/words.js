/**
 * 疯狂猜词 - 本地词库（按分类）
 * 分类：随机、动物、植物、食物、生活用品、交通工具
 */
const WORDS_BY_CATEGORY = {
  animal: [
    '大象', '老虎', '兔子', '熊猫', '长颈鹿', '企鹅', '猴子', '狮子', '小狗', '小猫', '金鱼', '蝴蝶',
    '老鼠', '松鼠', '刺猬', '河马', '袋鼠', '考拉', '孔雀', '乌鸦', '燕子', '青蛙', '蛇', '恐龙'
  ],
  plant: [
    '苹果', '香蕉', '西瓜', '草莓', '葡萄', '橙子', '桃子', '梨', '樱桃', '芒果', '菠萝', '椰子',
    '玫瑰', '向日葵', '仙人掌', '竹子', '柳树', '荷花', '菊花', '梅花', '松树', '枫叶', '蘑菇', '胡萝卜'
  ],
  food: [
    '蛋糕', '冰淇淋', '披萨', '汉堡', '面条', '米饭', '饺子', '包子', '油条', '馒头', '面包', '饼干',
    '巧克力', '糖果', '薯条', '鸡腿', '鸡蛋', '牛奶', '豆浆', '咖啡', '茶', '火锅', '烧烤', '寿司'
  ],
  daily: [
    '手机', '电脑', '电视', '冰箱', '空调', '洗衣机', '台灯', '书包', '铅笔', '橡皮', '尺子', '剪刀',
    '钥匙', '雨伞', '眼镜', '手表', '闹钟', '镜子', '牙刷', '毛巾', '枕头', '被子', '椅子', '桌子'
  ],
  vehicle: [
    '飞机', '火车', '自行车', '汽车', '公交车', '地铁', '轮船', '摩托车', '出租车', '救护车', '消防车',
    '卡车', '热气球', '火箭', '滑板', '轮椅', '电梯', '缆车', '帆船', '潜水艇'
  ]
}

const CATEGORY_KEYS = ['random', 'animal', 'plant', 'food', 'daily', 'vehicle']
const CATEGORY_NAMES = {
  random: '随机',
  animal: '动物',
  plant: '植物',
  food: '食物',
  daily: '生活用品',
  vehicle: '交通工具'
}

/**
 * 打乱数组并返回新数组（Fisher-Yates）
 */
function shuffle(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * 根据分类获取词库（打乱后取前 count 个）
 * @param {string} category - 'random' | 'animal' | 'plant' | 'food' | 'daily' | 'vehicle'
 * @param {number} count - 取词数量
 */
function getWordsForRound(category = 'random', count = 30) {
  let list = []
  if (category === 'random') {
    CATEGORY_KEYS.forEach(key => {
      if (key !== 'random') list = list.concat(WORDS_BY_CATEGORY[key])
    })
  } else if (WORDS_BY_CATEGORY[category]) {
    list = WORDS_BY_CATEGORY[category].slice()
  }
  const shuffled = shuffle(list)
  return shuffled.slice(0, Math.min(count, shuffled.length))
}

module.exports = {
  WORDS_BY_CATEGORY,
  CATEGORY_KEYS,
  CATEGORY_NAMES,
  getWordsForRound
}
