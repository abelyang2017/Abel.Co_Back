/**
 * Stores 統一入口
 *
 * 提供所有 store 的統一導出,方便在組件中使用
 */

// 統一資料管理 Store (推薦使用)
export { useUnifiedDataStore } from './UnifiedDataStore'

// 分類資料 (新增)
export {
  categoryTree,
  mainCategories,
  allCategoriesFlat,
  legacyCategories,
  parseCategoryString,
  getSubcategories,
  categoryExists,
  getCategoryIcon,
} from './CategoriesData'

// 商品/票券 Store (已整合到 UnifiedDataStore)
export { useProductsStore } from './HomeCatagery'

// 熱門標籤 Store (已整合到 UnifiedDataStore)
export { usePopularTagsStore } from './HomeHotTags'

// 店家管理 Store (包含大量開發用資料)
export { useStoresStore } from './StoresStores'

// 其他 Stores
export { useAuthStore } from './auth'
export { useUserStores } from './UserStores'
export { default as useCounterStore } from './CounterStores'

/**
 * 使用建議:
 *
 * 1. 新功能開發 - 優先使用 useUnifiedDataStore
 *    import { useUnifiedDataStore } from '@/stores'
 *    const store = useUnifiedDataStore()
 *
 * 2. 現有功能維護 - 繼續使用原有 store
 *    import { useProductsStore, useStoresStore } from '@/stores'
 *
 * 3. 管理後台 - 使用 useStoresStore (包含大量假資料)
 *    import { useStoresStore } from '@/stores'
 */
