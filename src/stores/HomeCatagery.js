import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useUnifiedDataStore } from './UnifiedDataStore'

/**
 * 商品（票券）Store
 * 此 store 已整合到 UnifiedDataStore，此處保留以維持向後兼容性
 *
 * @deprecated 請優先使用 useUnifiedDataStore
 */
export const useProductsStore = defineStore('products', () => {
  // 使用統一資料源
  const unifiedStore = useUnifiedDataStore()

  const selectedCategory = ref('')
  const searchKeyword = ref('')

  // 從統一資料源獲取商品和分類
  const products = computed(() => unifiedStore.tickets)
  const categories = computed(() => unifiedStore.categories)

  // 篩選後的商品
  const filteredProducts = computed(() => {
    let result = products.value

    // 分類篩選
    if (selectedCategory.value) {
      result = result.filter((p) => p.category === selectedCategory.value)
    }

    // 搜尋篩選
    if (searchKeyword.value) {
      const keyword = searchKeyword.value.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(keyword) ||
          p.brand.toLowerCase().includes(keyword) ||
          p.description.toLowerCase().includes(keyword)
      )
    }

    return result
  })

  // 根據 ID 取得商品
  function getProductById(id) {
    return unifiedStore.getTicketById(id)
  }

  // 根據分類取得商品
  function getProductsByCategory(category) {
    return unifiedStore.getTicketsByCategory(category)
  }

  return {
    products,
    categories,
    selectedCategory,
    searchKeyword,
    filteredProducts,
    getProductById,
    getProductsByCategory,
  }
})

