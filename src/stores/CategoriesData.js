/**
 * 統一的分類資料管理
 * 整合 UnifiedDataStore 和 StoresStores 的所有分類
 */

/**
 * 完整的分類樹結構
 * 支持主分類和子分類
 */
export const categoryTree = [
  {
    id: 1,
    name: '美食',
    icon: '🍽️',
    subcategories: [
      '連鎖餐廳',
      '速食餐廳',
      '火鍋',
      '台菜',
      '日式餐廳',
      '韓式餐廳',
      '泰式餐廳',
      '港式餐廳',
      '異國餐廳',
      '素食餐廳',
      '吃到飽',
      '食品專賣',
    ],
  },
  {
    id: 2,
    name: '咖啡飲品',
    icon: '☕',
    subcategories: [
      '連鎖咖啡',
      '手搖飲',
      '茶飲店',
    ],
  },
  {
    id: 3,
    name: '冰品甜點',
    icon: '🍰',
    subcategories: [
      '蛋糕',
      '冰淇淋店',
      '甜品店',
      '珍珠奶茶',
    ],
  },
  {
    id: 4,
    name: '生活雜貨',
    icon: '🛒',
    subcategories: [
      '連鎖商店',
      '日用品',
    ],
  },
  {
    id: 5,
    name: '生活百貨',
    icon: '🏪',
    subcategories: [
      '連鎖商店',
      '百貨商場',
    ],
  },
  {
    id: 6,
    name: '量販超市',
    icon: '🛍️',
    subcategories: [
      '連鎖超市',
      '連鎖賣場',
    ],
  },
  {
    id: 7,
    name: '便利商店',
    icon: '🏪',
    subcategories: [
      '連鎖超商',
    ],
  },
  {
    id: 8,
    name: '百貨商場',
    icon: '🏬',
    subcategories: [
      '百貨公司',
    ],
  },
  {
    id: 9,
    name: '美妝保養',
    icon: '💄',
    subcategories: [
      '連鎖藥妝',
      '美容院',
      '美髮沙龍',
    ],
  },
  {
    id: 10,
    name: '藥妝保健',
    icon: '💊',
    subcategories: [
      '連鎖藥妝',
      '保健食品',
    ],
  },
  {
    id: 11,
    name: '運動健身',
    icon: '🏃',
    subcategories: [
      '健身中心',
      '運動用品',
      '瑜珈教室',
    ],
  },
  {
    id: 12,
    name: '服飾配件',
    icon: '👔',
    subcategories: [
      '服飾店',
      '配件店',
      '鞋店',
    ],
  },
  {
    id: 13,
    name: '時尚服飾',
    icon: '👗',
    subcategories: [
      '服飾店',
      '精品店',
    ],
  },
  {
    id: 14,
    name: '書籍文具',
    icon: '📚',
    subcategories: [
      '連鎖書店',
      '文具店',
    ],
  },
  {
    id: 15,
    name: '家居生活',
    icon: '🏠',
    subcategories: [
      '家具賣場',
      '家居用品',
      '生活修繕',
    ],
  },
  {
    id: 16,
    name: '傢俱收納',
    icon: '🛋️',
    subcategories: [
      '家具賣場',
      '收納用品',
    ],
  },
  {
    id: 17,
    name: '家電3C',
    icon: '📱',
    subcategories: [
      '連鎖賣場',
      '手機相機',
      '3C周邊',
    ],
  },
  {
    id: 18,
    name: '休閒娛樂',
    icon: '🎮',
    subcategories: [
      '電影院',
      'KTV',
      '遊樂場',
      '主題樂園',
    ],
  },
  {
    id: 19,
    name: '飯店旅館',
    icon: '🏨',
    subcategories: [
      '商務旅館',
      '度假飯店',
      '民宿',
    ],
  },
  {
    id: 20,
    name: '保健醫療',
    icon: '🏥',
    subcategories: [
      '診所',
      '藥局',
      '保健中心',
    ],
  },
  {
    id: 21,
    name: '寵物用品',
    icon: '🐾',
    subcategories: [
      '寵物店',
      '寵物醫院',
    ],
  },
  {
    id: 22,
    name: '園藝',
    icon: '🌱',
    subcategories: [
      '花店',
      '園藝資材',
    ],
  },
  {
    id: 23,
    name: '日用紙品',
    icon: '🧻',
    subcategories: [
      '紙品專賣',
    ],
  },
]

/**
 * 扁平化的主分類列表（用於向後兼容）
 */
export const mainCategories = categoryTree.map((cat) => cat.name)

/**
 * 扁平化的所有分類列表（包含主分類和子分類，使用 "主分類 > 子分類" 格式）
 */
export const allCategoriesFlat = categoryTree.reduce((acc, mainCat) => {
  // 添加主分類
  acc.push(mainCat.name)
  // 添加所有子分類（格式：主分類 > 子分類）
  if (mainCat.subcategories && mainCat.subcategories.length > 0) {
    mainCat.subcategories.forEach((subCat) => {
      acc.push(`${mainCat.name} > ${subCat}`)
    })
  }
  return acc
}, [])

/**
 * 分類映射表（方便快速查詢）
 */
export const categoryMap = new Map(
  categoryTree.map((cat) => [cat.name, cat])
)

/**
 * 根據完整分類字符串（例如 "美食 > 火鍋"）獲取主分類和子分類
 * @param {string} fullCategory - 完整分類字符串
 * @returns {{main: string, sub: string|null}}
 */
export function parseCategoryString(fullCategory) {
  if (!fullCategory) return { main: '', sub: null }

  const parts = fullCategory.split('>')
  if (parts.length === 1) {
    return { main: parts[0].trim(), sub: null }
  }
  return {
    main: parts[0].trim(),
    sub: parts[1].trim(),
  }
}

/**
 * 根據主分類名稱獲取所有子分類
 * @param {string} mainCategory - 主分類名稱
 * @returns {Array<string>}
 */
export function getSubcategories(mainCategory) {
  const cat = categoryMap.get(mainCategory)
  return cat?.subcategories || []
}

/**
 * 檢查分類是否存在
 * @param {string} category - 分類名稱（可以是主分類或 "主分類 > 子分類"）
 * @returns {boolean}
 */
export function categoryExists(category) {
  if (!category) return false

  const { main, sub } = parseCategoryString(category)
  const mainCat = categoryMap.get(main)

  if (!mainCat) return false
  if (!sub) return true

  return mainCat.subcategories?.includes(sub) || false
}

/**
 * 獲取分類圖標
 * @param {string} category - 分類名稱
 * @returns {string}
 */
export function getCategoryIcon(category) {
  const { main } = parseCategoryString(category)
  const cat = categoryMap.get(main)
  return cat?.icon || '📦'
}

/**
 * 舊版本兼容：簡化的分類列表（僅主分類，與 UnifiedDataStore 原有格式一致）
 * @deprecated 建議使用 mainCategories 或 categoryTree
 */
export const legacyCategories = [
  '美味餐廳',      // 對應 美食
  '生活雜貨',      // 保持
  '飯店旅館',      // 保持
  '運動健身',      // 保持
  '美容保養',      // 對應 美妝保養
  '咖啡飲品',      // 保持
  '家電',          // 對應 家電3C
  '保健醫療',      // 對應 藥妝保健
  '傢俱收納',      // 對應 家居生活
  '手機相機',      // 對應 家電3C > 手機相機
  '日用紙品',      // 保持
  '3C周邊',        // 對應 家電3C > 3C周邊
  '寵物用品',      // 保持
  '園藝',          // 保持
]

/**
 * 舊版分類到新版分類的映射
 */
export const legacyToNewCategoryMap = {
  '美味餐廳': '美食',
  '生活雜貨': '生活雜貨',
  '飯店旅館': '飯店旅館',
  '運動健身': '運動健身',
  '美容保養': '美妝保養',
  '咖啡飲品': '咖啡飲品',
  '家電': '家電3C',
  '保健醫療': '保健醫療',
  '傢俱收納': '傢俱收納',
  '手機相機': '家電3C',
  '日用紙品': '日用紙品',
  '3C周邊': '家電3C',
  '寵物用品': '寵物用品',
  '園藝': '園藝',
}

/**
 * 新版分類到舊版分類的映射（用於向後兼容）
 */
export const newToLegacyCategoryMap = {
  '美食': '美味餐廳',
  '生活雜貨': '生活雜貨',
  '飯店旅館': '飯店旅館',
  '運動健身': '運動健身',
  '美妝保養': '美容保養',
  '咖啡飲品': '咖啡飲品',
  '家電3C': '家電',
  '保健醫療': '保健醫療',
  '傢俱收納': '傢俱收納',
  '寵物用品': '寵物用品',
  '園藝': '園藝',
  '日用紙品': '日用紙品',
}
