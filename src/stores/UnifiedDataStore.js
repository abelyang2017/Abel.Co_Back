import { ref } from 'vue'
import { defineStore } from 'pinia'
import { maybeShuffleArray } from '@/utils/shuffle'
import {
  categoryTree,
  mainCategories,
  allCategoriesFlat as allCategoriesFlatData,
  legacyCategories,
  parseCategoryString,
  getSubcategories,
  categoryExists,
  getCategoryIcon,
} from './CategoriesData'

/**
 * 統一資料管理 Store
 * 整合所有店家、分類、票券、品牌、標籤資料
 *
 * 更新說明：
 * - 整合 StoresStores 和 UnifiedDataStore 的分類系統
 * - 支持主分類和子分類（格式：主分類 > 子分類）
 * - 保持向後兼容性
 */

// ==================== 分類資料 ====================
// 使用新的統一分類系統
const categories = legacyCategories // 向後兼容的簡化分類列表

// ==================== 品牌資料 ====================
const brands = [
  { id: 1, name: '星巴克', logo: 'https://images.unsplash.com/photo-1657979964801-3e3bb6c03a7e?w=800&h=800&fit=crop&q=90' },
  { id: 2, name: 'IKEA', logo: 'https://images.unsplash.com/photo-1679050367261-d7a4a7747ef4?w=800&h=800&fit=crop&q=90' },
  { id: 3, name: '全聯', logo: 'https://images.unsplash.com/photo-1671427478482-2968e71a6311?w=800&h=800&fit=crop&q=90' },
  { id: 4, name: '家樂福', logo: 'https://images.unsplash.com/photo-1757940059931-6e3c6572d989?w=800&h=800&fit=crop&q=90' },
  { id: 5, name: '誠品書店', logo: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&h=800&fit=crop&q=90' },
  { id: 6, name: '康是美', logo: 'https://images.unsplash.com/photo-1761036602705-48c4b69232c8?w=800&h=800&fit=crop&q=90' },
  { id: 7, name: '7-11', logo: 'https://images.unsplash.com/photo-1613535738534-5e4d22597ab5?w=800&h=800&fit=crop&q=90' },
  { id: 8, name: '屈臣氏', logo: 'https://images.unsplash.com/photo-1713937187927-4e80f5a54efa?w=800&h=800&fit=crop&q=90' },
  { id: 9, name: '寶雅', logo: 'https://images.unsplash.com/photo-1601599561213-832382fd07ba?w=800&h=800&fit=crop&q=90' },
  { id: 10, name: 'NET', logo: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&h=800&fit=crop&q=90' },
  { id: 11, name: 'UNIQLO', logo: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=800&fit=crop&q=90' },
  { id: 12, name: 'MUJI無印良品', logo: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&h=800&fit=crop&q=90' },
  { id: 13, name: '肯德基', logo: 'https://images.unsplash.com/photo-1696522618649-403387cb93bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
  { id: 14, name: 'Taco Bell', logo: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&h=800&fit=crop&q=90' },
  { id: 15, name: 'DQ', logo: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&h=800&fit=crop&q=90' },
  { id: 16, name: 'Subway', logo: 'https://images.unsplash.com/photo-1764344815160-0e2afc6939a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
  { id: 17, name: '漢堡王', logo: 'https://images.unsplash.com/photo-1654573821777-e00c3a414335?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
  { id: 18, name: '麥當勞', logo: 'https://images.unsplash.com/photo-1699727277806-fc241c142c04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
  { id: 19, name: '必勝客', logo: 'https://images.unsplash.com/photo-1620174645265-05820da4ff20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
]

// ==================== 熱門標籤資料 ====================
const popularTags = [
  '星巴克',
  'IKEA',
  '全聯',
  '家樂福',
  '誠品書店',
  '康是美',
  '屈臣氏',
  '寶雅',
]

// ==================== 票券資料 ====================
/**
 * 統一的票券資料結構
 * @typedef {Object} Ticket
 * @property {number} id - 票券ID
 * @property {string} name - 票券名稱
 * @property {string} brand - 品牌名稱
 * @property {string} category - 分類
 * @property {number} price - 售價
 * @property {number} originalPrice - 原價
 * @property {number} discount - 折扣百分比
 * @property {string} image - 圖片URL
 * @property {string} description - 描述
 * @property {number} [points] - 點數（選填）
 * @property {string} [period] - 使用期限（選填）
 * @property {Array<string>} [usageSteps] - 使用步驟（選填）
 * @property {Array<string>} [usageTerms] - 使用條款（選填）
 */
const tickets = [
  {
    id: 1,
    name: '星巴克咖啡券',
    brand: '星巴克',
    category: '咖啡飲品',
    price: 150,
    originalPrice: 180,
    discount: 17,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=300&h=300&fit=crop&q=90',
    description: '星巴克經典咖啡券，可兌換任一中杯飲品',
    points: 150,
    period: '2024/12/31',
  },
  {
    id: 2,
    name: 'IKEA 收納盒組',
    brand: 'IKEA',
    category: '傢俱收納',
    price: 299,
    originalPrice: 399,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop&q=90',
    description: 'IKEA 經典收納盒，多種尺寸組合',
    points: 299,
    period: '2024/12/31',
  },
  {
    id: 3,
    name: '全聯購物金',
    brand: '全聯',
    category: '生活雜貨',
    price: 500,
    originalPrice: 500,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=300&fit=crop&q=90',
    description: '全聯福利中心購物金，全店通用',
    points: 500,
    period: '2024/12/31',
  },
  {
    id: 4,
    name: '家樂福禮券',
    brand: '家樂福',
    category: '生活雜貨',
    price: 1000,
    originalPrice: 1000,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop&q=90',
    description: '家樂福購物禮券，全店商品適用',
    points: 1000,
    period: '2024/12/31',
  },
  {
    id: 5,
    name: '誠品書店購書券',
    brand: '誠品書店',
    category: '生活雜貨',
    price: 200,
    originalPrice: 200,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&q=90',
    description: '誠品書店購書券，可購買書籍及文創商品',
    points: 200,
    period: '2024/12/31',
  },
  {
    id: 6,
    name: '康是美美妝券',
    brand: '康是美',
    category: '美容保養',
    price: 300,
    originalPrice: 300,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&h=300&fit=crop&q=90',
    description: '康是美美妝保養品購物券',
    points: 300,
    period: '2024/12/31',
  },
  {
    id: 7,
    name: '屈臣氏購物券',
    brand: '屈臣氏',
    category: '美容保養',
    price: 250,
    originalPrice: 250,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=300&h=300&fit=crop&q=90',
    description: '屈臣氏全店商品購物券',
    points: 250,
    period: '2024/12/31',
  },
  {
    id: 8,
    name: '寶雅生活券',
    brand: '寶雅',
    category: '生活雜貨',
    price: 400,
    originalPrice: 400,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1601599561213-832382fd07ba?w=300&h=300&fit=crop&q=90',
    description: '寶雅生活用品購物券',
    points: 400,
    period: '2024/12/31',
  },
  {
    id: 9,
    name: '運動中心月票',
    brand: '運動中心',
    category: '運動健身',
    price: 800,
    originalPrice: 1000,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&h=300&fit=crop&q=90',
    description: '運動中心月票，無限次使用',
    points: 800,
    period: '2024/12/31',
  },
  {
    id: 10,
    name: '餐廳套餐券',
    brand: '精選餐廳',
    category: '美味餐廳',
    price: 500,
    originalPrice: 600,
    discount: 17,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300&h=300&fit=crop&q=90',
    description: '精選餐廳雙人套餐券',
    points: 500,
    period: '2024/12/31',
  },
  {
    id: 11,
    name: '飯店住宿券',
    brand: '精選飯店',
    category: '飯店旅館',
    price: 2000,
    originalPrice: 2500,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&h=300&fit=crop&q=90',
    description: '精選飯店住宿券，含早餐',
    points: 2000,
    period: '2024/12/31',
  },
  {
    id: 12,
    name: '家電優惠券',
    brand: '家電專賣',
    category: '家電',
    price: 1000,
    originalPrice: 1200,
    discount: 17,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop&q=90',
    description: '家電商品專用優惠券',
    points: 1000,
    period: '2024/12/31',
  },
]

// ==================== 店家資料 ====================
/**
 * 統一的店家資料結構
 * @typedef {Object} Store
 * @property {number} id - 店家ID
 * @property {string} name - 店家名稱
 * @property {string} category - 分類
 * @property {string} image - 圖片URL
 * @property {string} description - 描述
 * @property {string} address - 地址
 * @property {string} phone - 電話
 * @property {string} hours - 營業時間
 * @property {Array<Object>} coupons - 優惠券列表
 * @property {Array<Object>} eTickets - 電子票券列表
 * @property {Array<string>} usageNotes - 使用說明
 */
const stores = [
  {
    id: 1,
    name: '西堤牛排',
    category: '美味餐廳',
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=300&h=200&fit=crop',
    description: '西堤牛排提供經典牛排與套餐組合，適合聚餐約會。',
    address: '新北市板橋區文化路一段188號',
    phone: '02-2952-8899',
    hours: '週一至週日 11:00-22:00',
    coupons: [
      { id: 1, name: '牛排套餐 9 折', discount: 10 },
      { id: 2, name: '飲料免費升級', discount: 0 },
    ],
    eTickets: [],
    usageNotes: [
      '請於消費前出示優惠券給店員確認',
      '每筆訂單限用一張優惠券',
      '優惠券不得與其他促銷活動併用',
    ],
  },
  {
    id: 2,
    name: '星巴克咖啡',
    category: '咖啡飲品',
    image: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=300&h=200&fit=crop',
    description: '星巴克門市提供咖啡、茶飲與輕食，適合外帶與休憩。',
    address: '台北市大安區信義路四段6號',
    phone: '02-2706-3008',
    hours: '週一至週日 07:00-22:00',
    coupons: [
      { id: 1, name: '中杯飲品券', discount: 0 },
      { id: 2, name: '第二杯半價', discount: 50 },
    ],
    eTickets: [],
    usageNotes: [
      '請於消費前出示優惠券給店員確認',
      '每筆訂單限用一張優惠券',
      '優惠券不得與其他促銷活動併用',
    ],
  },
  {
    id: 3,
    name: 'IKEA 宜家家居',
    category: '傢俱收納',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=200&fit=crop',
    description: 'IKEA 提供家具家飾與餐飲服務，適合家庭採買。',
    address: '新北市新莊區中正路1號',
    phone: '02-2276-5388',
    hours: '週一至週日 10:00-22:00',
    coupons: [
      { id: 1, name: '滿千送百', discount: 0 },
      { id: 2, name: '會員專屬折扣', discount: 5 },
    ],
    eTickets: [],
    usageNotes: [
      '請於消費前出示優惠券給店員確認',
      '每筆訂單限用一張優惠券',
      '優惠券不得與其他促銷活動併用',
    ],
  },
  {
    id: 4,
    name: '大創百貨',
    category: '生活雜貨',
    image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=300&h=200&fit=crop',
    description: '大創百貨提供平價生活用品，日常補貨方便。',
    address: '桃園市中壢區中北路二段366號',
    phone: '03-456-7890',
    hours: '週一至週日 09:00-22:00',
    coupons: [
      { id: 1, name: '滿 300 折 30', discount: 0 },
    ],
    eTickets: [],
    usageNotes: [
      '請於消費前出示優惠券給店員確認',
      '每筆訂單限用一張優惠券',
      '優惠券不得與其他促銷活動併用',
    ],
  },
  {
    id: 5,
    name: 'MUJI 無印良品',
    category: '生活雜貨',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300&h=200&fit=crop',
    description: '無印良品提供簡約生活用品、服飾與食品。',
    address: '台中市西屯區台灣大道三段301號',
    phone: '04-2251-0000',
    hours: '週一至週日 11:00-22:00',
    coupons: [
      { id: 1, name: '會員九折', discount: 10 },
    ],
    eTickets: [],
    usageNotes: [
      '請於消費前出示優惠券給店員確認',
      '每筆訂單限用一張優惠券',
      '優惠券不得與其他促銷活動併用',
    ],
  },
  {
    id: 6,
    name: '金石堂書店',
    category: '生活雜貨',
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300&h=200&fit=crop',
    description: '金石堂書店提供書籍、文具與生活選物。',
    address: '高雄市三民區建國三路125號',
    phone: '07-123-4567',
    hours: '週一至週日 10:00-22:00',
    coupons: [
      { id: 1, name: '購書滿千送百', discount: 0 },
    ],
    eTickets: [],
    usageNotes: [
      '請於消費前出示優惠券給店員確認',
      '每筆訂單限用一張優惠券',
      '優惠券不得與其他促銷活動併用',
    ],
  },
]

// ==================== 主題店家資料 ====================
const themeStores = [
  {
    id: 1,
    theme: '人氣美食',
    stores: [1, 2], // 店家ID列表
  },
  {
    id: 2,
    theme: '生活好物',
    stores: [3, 4, 5, 6],
  },
]

// ==================== Store 定義 ====================
export const useUnifiedDataStore = defineStore('unifiedData', () => {
  // 初始化資料（洗牌一次避免每次重新計算）
  const allCategories = ref(maybeShuffleArray([...categories])) // 簡化版分類（向後兼容）
  const allCategoryTree = ref([...categoryTree]) // 完整分類樹（包含子分類）
  const allMainCategories = ref([...mainCategories]) // 所有主分類
  const allCategoriesFlat = ref([...allCategoriesFlatData]) // 扁平化的所有分類
  const allBrands = ref(maybeShuffleArray([...brands]))
  const allTags = ref(maybeShuffleArray([...popularTags]))
  const allTickets = ref(maybeShuffleArray([...tickets]))
  const allStores = ref(maybeShuffleArray([...stores]))
  const allThemes = ref([...themeStores])

  // ==================== Getters ====================

  /**
   * 根據分類篩選票券
   */
  function getTicketsByCategory(category) {
    if (!category) return allTickets.value
    return allTickets.value.filter((t) => t.category === category)
  }

  /**
   * 根據品牌篩選票券
   */
  function getTicketsByBrand(brand) {
    if (!brand) return allTickets.value
    return allTickets.value.filter((t) => t.brand === brand)
  }

  /**
   * 根據ID取得票券
   */
  function getTicketById(id) {
    return allTickets.value.find((t) => t.id === Number(id))
  }

  /**
   * 根據分類篩選店家
   */
  function getStoresByCategory(category) {
    if (!category) return allStores.value
    return allStores.value.filter((s) => s.category === category)
  }

  /**
   * 根據ID取得店家
   */
  function getStoreById(id) {
    return allStores.value.find((s) => s.id === Number(id))
  }

  /**
   * 根據主題取得店家列表
   */
  function getStoresByTheme(themeId) {
    const theme = allThemes.value.find((t) => t.id === Number(themeId))
    if (!theme) return []
    return theme.stores.map((storeId) => getStoreById(storeId)).filter(Boolean)
  }

  /**
   * 根據品牌名稱取得品牌資訊
   */
  function getBrandByName(name) {
    return allBrands.value.find((b) => b.name === name)
  }

  /**
   * 搜尋功能（支援票券和店家）
   */
  function search(keyword) {
    if (!keyword) {
      return {
        tickets: allTickets.value,
        stores: allStores.value,
      }
    }

    const kw = keyword.toLowerCase()

    const matchedTickets = allTickets.value.filter((t) =>
      t.name.toLowerCase().includes(kw) ||
      t.brand.toLowerCase().includes(kw) ||
      t.category.toLowerCase().includes(kw) ||
      t.description.toLowerCase().includes(kw)
    )

    const matchedStores = allStores.value.filter((s) =>
      s.name.toLowerCase().includes(kw) ||
      s.category.toLowerCase().includes(kw) ||
      s.description.toLowerCase().includes(kw)
    )

    return {
      tickets: matchedTickets,
      stores: matchedStores,
    }
  }

  /**
   * 從 store 的分類樹取得指定主分類的子分類（型態）列表，會反映新增型態
   */
  function getSubcategoriesFromTree(mainCategoryName) {
    if (!mainCategoryName) return []
    const cat = allCategoryTree.value.find((c) => c.name === mainCategoryName)
    return cat?.subcategories ? [...cat.subcategories] : []
  }

  /**
   * 為指定主分類新增子分類（型態）；若已存在則不重複新增
   */
  function addSubcategory(mainCategoryName, subcategoryName) {
    const name = (subcategoryName || '').trim()
    if (!mainCategoryName || !name) return false
    const cat = allCategoryTree.value.find((c) => c.name === mainCategoryName)
    if (!cat) return false
    if (!Array.isArray(cat.subcategories)) cat.subcategories = []
    if (cat.subcategories.includes(name)) return true // 已存在視為成功
    cat.subcategories.push(name)
    return true
  }

  return {
    // 資料
    categories: allCategories, // 簡化版分類（向後兼容）
    categoryTree: allCategoryTree, // 完整分類樹
    mainCategories: allMainCategories, // 主分類列表
    allCategories: allCategoriesFlat, // 所有分類（扁平化）
    brands: allBrands,
    tags: allTags,
    tickets: allTickets,
    stores: allStores,
    themes: allThemes,

    // 方法
    getTicketsByCategory,
    getTicketsByBrand,
    getTicketById,
    getStoresByCategory,
    getStoreById,
    getStoresByTheme,
    getBrandByName,
    search,

    // 分類相關工具方法
    parseCategoryString,
    getSubcategories,
    getSubcategoriesFromTree,
    addSubcategory,
    categoryExists,
    getCategoryIcon,
  }
})
