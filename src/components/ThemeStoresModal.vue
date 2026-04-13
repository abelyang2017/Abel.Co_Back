<template>
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    @click.self="$emit('close')"
  >
    <div
      class="bg-white rounded-xl shadow-xl w-full max-w-3xl h-[90vh] max-h-[90vh] overflow-hidden flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="主題店家"
    >
      <!-- 標題列 -->
      <div class="flex-shrink-0 border-b border-slate-200 px-6 py-4 flex items-center justify-between bg-slate-50">
        <h2 class="text-xl font-semibold text-slate-900">主題店家</h2>
        <button
          type="button"
          @click="$emit('close')"
          class="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
          aria-label="關閉"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div class="flex-1 min-h-0 flex flex-col p-6 overflow-hidden">
        <!-- 上區塊：目前主題店家（可收起） -->
        <div class="flex-shrink-0 rounded-lg border border-slate-200 bg-white overflow-hidden">
          <button
            type="button"
            class="w-full flex items-center justify-between px-4 py-3 text-left bg-slate-50 hover:bg-slate-100 transition-colors"
            @click="currentStoresCollapsed = !currentStoresCollapsed"
          >
            <h3 class="text-sm font-medium text-slate-700">{{ theme?.title ?? '目前主題' }} </h3>
            <span class="flex items-center gap-1 text-slate-500 text-sm">
              {{ currentStoresCollapsed ? '展開' : '收起' }}
              <svg
                class="w-4 h-4 transition-transform"
                :class="currentStoresCollapsed ? '' : 'rotate-180'"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </span>
          </button>
          <ul
            v-show="!currentStoresCollapsed"
            class="divide-y divide-slate-200 bg-slate-50/50"
          >
            <li
              v-for="store in themeStores"
              :key="store.id"
              class="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors"
            >
              <button
                type="button"
                @click="$emit('remove', store)"
                class="flex-shrink-0 w-6 h-6 rounded-full border-2 border-green-500 bg-green-500 flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
                aria-label="移出主題"
              >
                <svg class="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
              </button>
              <div class="w-12 h-12 rounded-lg overflow-hidden bg-slate-200 flex-shrink-0">
                <img
                  v-if="store.thumbImg"
                  :src="store.thumbImg"
                  :alt="store.name"
                  class="w-full h-full object-cover"
                />
                <span v-else class="w-full h-full flex items-center justify-center text-slate-400 text-xs">無</span>
              </div>
              <div class="flex-1 min-w-0">
                <div class="font-medium text-slate-900 truncate">{{ store.name }}</div>
                <div class="text-sm text-slate-500 truncate">{{ store.subCategory || '－' }}</div>
                <div class="flex items-center gap-2 mt-0.5 text-sm text-slate-600">
                  <span v-if="store.rating != null">★ {{ store.rating }}</span>
                  <span v-if="store.distance">· {{ store.distance }} km</span>
                </div>
              </div>
            </li>
            <li v-if="themeStores.length === 0" class="px-4 py-6 text-center text-slate-500 text-sm">
              尚無店家，請於下方搜尋並加入
            </li>
          </ul>
        </div>

        <!-- 下區塊：搜尋 + 結果（佔滿剩餘高度，收起上區塊時顯示更多筆） -->
        <div class="flex-1 min-h-0 flex flex-col gap-4 pt-6">
          <!-- 搜尋框：關鍵字、分類、查詢、重置 -->
          <div class="flex-shrink-0 bg-slate-50 rounded-lg border border-slate-200 p-4">
            <div class="flex flex-wrap items-end gap-4">
              <div class="flex-1 min-w-[200px]">
                <label class="block text-sm font-medium text-slate-700 mb-1">關鍵字</label>
                <input
                  v-model="filters.keyword"
                  type="text"
                  placeholder="店家名稱/ID"
                  class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div class="min-w-[150px]">
                <label class="block text-sm font-medium text-slate-700 mb-1">分類</label>
                <select
                  v-model="filters.category"
                  class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">全部</option>
                  <option v-for="cat in categoryOptionsList" :key="cat" :value="cat">{{ cat }}</option>
                </select>
              </div>
              <div class="flex gap-2">
                <button
                  type="button"
                  @click="applySearch"
                  class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  查詢
                </button>
                <button
                  type="button"
                  @click="resetSearch"
                  class="px-4 py-2 bg-white text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  重置
                </button>
              </div>
            </div>
          </div>

          <!-- 搜尋結果列表（佔滿剩餘空間，可捲動） -->
          <div class="flex-1 min-h-0 flex flex-col">
            <h3 class="flex-shrink-0 text-sm font-medium text-slate-700 mb-3">搜尋結果</h3>
            <ul class="flex-1 min-h-0 rounded-lg border border-slate-200 divide-y divide-slate-200 bg-white overflow-y-auto">
              <li
                v-for="store in searchResults"
                :key="store.id"
                class="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors"
              >
                <button
                  type="button"
                  :disabled="!isInTheme(store) && themeStores.length >= maxStores"
                  @click="toggleStore(store)"
                  class="flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  :class="isInTheme(store)
                    ? 'border-green-500 bg-green-500 hover:opacity-90'
                    : 'border-slate-300 bg-white hover:border-slate-400'"
                  :aria-label="isInTheme(store) ? '移出主題' : '加入主題'"
                >
                  <svg
                    v-if="isInTheme(store)"
                    class="w-3.5 h-3.5 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                  </svg>
                </button>
                <div class="w-12 h-12 rounded-lg overflow-hidden bg-slate-200 flex-shrink-0">
                  <img
                    v-if="store.thumbImg"
                    :src="store.thumbImg"
                    :alt="store.name"
                    class="w-full h-full object-cover"
                  />
                  <span v-else class="w-full h-full flex items-center justify-center text-slate-400 text-xs">無</span>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="font-medium text-slate-900 truncate">{{ store.name }}</div>
                  <div class="text-sm text-slate-500 truncate">{{ store.subCategory || '－' }}</div>
                  <div class="flex items-center gap-2 mt-0.5 text-sm text-slate-600">
                    <span v-if="store.rating != null">★ {{ store.rating }}</span>
                    <span v-if="store.distance">· {{ store.distance }} km</span>
                  </div>
                </div>
              </li>
              <li v-if="searchResults.length === 0 && hasSearched" class="px-4 py-8 text-center text-slate-500 text-sm">
                無符合條件的店家
              </li>
              <li v-if="!hasSearched" class="px-4 py-8 text-center text-slate-400 text-sm">
                輸入條件後點擊「查詢」顯示結果
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  /** 目前選中的主題（含 stores 陣列） */
  theme: {
    type: Object,
    default: null,
  },
  /** 可搜尋的店家清單（含 status、mainCategory 等） */
  availableStores: {
    type: Array,
    default: () => [],
  },
  /** 主題店家上限 */
  maxStores: {
    type: Number,
    default: 3,
  },
  /** 分類選項（與分類管理頁同源，傳入主分類名稱陣列） */
  categoryOptions: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['close', 'add', 'remove'])

const categoryOptionsList = computed(() => props.categoryOptions && props.categoryOptions.length ? props.categoryOptions : [])

const themeStores = computed(() => props.theme?.stores ?? [])

const currentStoresCollapsed = ref(false)

const filters = ref({
  keyword: '',
  category: '',
})

const appliedFilters = ref({ keyword: '', category: '' })
const hasSearched = computed(() => appliedFilters.value.keyword !== '' || appliedFilters.value.category !== '')

function applySearch() {
  appliedFilters.value = { ...filters.value }
}

function resetSearch() {
  filters.value = { keyword: '', category: '' }
  appliedFilters.value = { keyword: '', category: '' }
}

const searchResults = computed(() => {
  const { keyword, category } = appliedFilters.value
  // 只顯示上架店家
  let list = props.availableStores.filter((s) => s.status !== 'unlisted')
  const kw = keyword.trim().toLowerCase()
  if (kw) {
    list = list.filter(
      (s) =>
        (s.name && s.name.toLowerCase().includes(kw)) ||
        (s.id && String(s.id).toLowerCase().includes(kw))
    )
  }
  if (category) {
    list = list.filter((s) => (s.mainCategory || (s.subCategory && s.subCategory.split(' > ')[0])) === category)
  }
  return list
})

function isInTheme(store) {
  return themeStores.value.some((s) => s.id === store.id)
}

function toggleStore(store) {
  if (isInTheme(store)) {
    if (themeStores.value.length <= 1) return
    emit('remove', store)
  } else {
    if (themeStores.value.length >= props.maxStores) return
    emit('add', store)
  }
}
</script>
