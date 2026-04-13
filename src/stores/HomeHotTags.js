import { computed } from 'vue'
import { defineStore } from 'pinia'
import { useUnifiedDataStore } from './UnifiedDataStore'

/**
 * 熱門標籤 Store
 * 此 store 已整合到 UnifiedDataStore，此處保留以維持向後兼容性
 * 
 * @deprecated 請優先使用 useUnifiedDataStore
 */
export const usePopularTagsStore = defineStore('popularTags', () => {
  // 使用統一資料源
  const unifiedStore = useUnifiedDataStore()
  
  // 從統一資料源獲取標籤
  const tags = computed(() => unifiedStore.tags)

  return {
    tags,
  }
})

