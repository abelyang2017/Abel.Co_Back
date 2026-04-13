<template>
  <div class="min-h-full">
    <!-- 標題和新增按鈕 -->
    <div class="mb-6 flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-slate-900 mb-2">店家管理</h1>
      </div>
      <button
        @click="handleAddStore"
        class="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        <span>新增店家</span>
      </button>
    </div>

    <!-- 篩選區域 -->
    <div class="mb-6 bg-white rounded-lg border border-slate-200 p-4">
      <div class="flex flex-wrap items-center gap-4">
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
          <label class="block text-sm font-medium text-slate-700 mb-1">狀態</label>
          <select
            v-model="filters.status"
            class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">全部</option>
            <option value="listed">上架</option>
            <option value="unlisted">下架</option>
          </select>
        </div>
        <div class="min-w-[150px]">
          <label class="block text-sm font-medium text-slate-700 mb-1">分類</label>
          <select
            v-model="filters.category"
            class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">全部</option>
            <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
          </select>
        </div>
        <div class="flex items-end gap-2 mt-5">
          <button
            @click="handleQuery"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            查詢
          </button>
          <button
            @click="handleReset"
            class="px-4 py-2 bg-white text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
          >
            重置
          </button>
        </div>
      </div>
    </div>

    <!-- 表格 -->
    <div class="bg-white rounded-lg border border-slate-200 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-slate-50 border-b border-slate-200">
            <tr>
              <th
                class="px-4 py-3 text-left text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-100"
                @click="handleSort('name')"
              >
                <div class="flex items-center gap-2">
                  <span>店家</span>
                  <SortIcon :field="'name'" :current-sort="sortField" :sort-order="sortOrder" />
                </div>
              </th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">分類</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">型態</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">優惠券</th>
              <th
                class="px-4 py-3 text-left text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-100"
                @click="handleSort('tickets')"
              >
                <div class="flex items-center gap-2">
                  <span>票券</span>
                  <SortIcon :field="'tickets'" :current-sort="sortField" :sort-order="sortOrder" />
                </div>
              </th>
              <th
                class="px-4 py-3 text-left text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-100"
                @click="handleSort('orders')"
              >
                <div class="flex items-center gap-2">
                  <span>近30日訂單</span>
                  <SortIcon :field="'orders'" :current-sort="sortField" :sort-order="sortOrder" />
                </div>
              </th>
              <th
                class="px-4 py-3 text-left text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-100"
                @click="handleSort('status')"
              >
                <div class="flex items-center gap-2">
                  <span>狀態</span>
                  <SortIcon :field="'status'" :current-sort="sortField" :sort-order="sortOrder" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            <tr
              v-for="store in paginatedStores"
              :key="store.id"
              @click="handleEditStore(store)"
              class="hover:bg-slate-50 cursor-pointer transition-colors"
            >
              <td class="px-4 py-3">
                <div class="flex items-center gap-3">
                  <img
                    v-if="store.image"
                    :src="store.image"
                    :alt="store.name"
                    class="w-10 h-10 rounded object-cover"
                  />
                  <div>
                    <div class="font-medium text-slate-900">{{ store.name }}</div>
                    <div class="text-sm text-slate-500">ID: {{ store.storeId || store.id }}</div>
                  </div>
                </div>
              </td>
              <td class="px-4 py-3">
                <span class="text-sm text-slate-700">{{ store.category || '-' }}</span>
              </td>
              <td class="px-4 py-3">
                <span class="text-sm text-slate-700">{{ store.storeType || '-' }}</span>
              </td>
              <td class="px-4 py-3">
                <span v-if="store.coupon" class="text-sm text-slate-700">{{ store.coupon }}</span>
                <span v-else class="text-sm text-slate-400">-</span>
              </td>
              <td class="px-4 py-3 text-sm text-slate-700">{{ formatNumber(store.tickets || 0) }}</td>
              <td class="px-4 py-3 text-sm text-slate-700">{{ formatNumber(store.orders || 0) }}</td>
              <td class="px-4 py-3">
                <span
                  :class="[
                    'px-2 py-1 text-xs rounded whitespace-nowrap inline-block',
                    store.status === 'listed'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  ]"
                >
                  {{ store.status === 'listed' ? '上架' : '下架' }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- 分頁 -->
      <div class="px-4 py-3 border-t border-slate-200 flex flex-col items-center gap-3">
        <div v-if="totalPages > 1" class="flex items-center gap-2">
          <button
            @click="currentPage = 1"
            :disabled="currentPage === 1"
            class="px-3 py-1.5 border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            |‹
          </button>
          <button
            @click="currentPage = Math.max(1, currentPage - 1)"
            :disabled="currentPage === 1"
            class="px-3 py-1.5 border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            ‹
          </button>
          <template v-for="page in visiblePages" :key="page">
            <button
              v-if="page !== '...'"
              @click="currentPage = page"
              class="transition-colors"
              :class="currentPage === page
                ? 'px-4 py-2 text-base bg-orange-500 text-white rounded-full font-medium'
                : 'px-3 py-1.5 text-sm border border-slate-300 text-slate-700 hover:bg-slate-50 rounded'"
            >
              {{ page }}
            </button>
            <span v-else class="px-3 py-1.5 text-slate-500">...</span>
          </template>
          <button
            @click="currentPage = Math.min(totalPages, currentPage + 1)"
            :disabled="currentPage === totalPages"
            class="px-3 py-1.5 border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            ›
          </button>
          <button
            @click="currentPage = totalPages"
            :disabled="currentPage === totalPages"
            class="px-3 py-1.5 border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            ›|
          </button>
        </div>
        <div class="text-sm text-slate-600">
          顯示 {{ (currentPage - 1) * pageSize + 1 }} - {{ Math.min(currentPage * pageSize, filteredStores.length) }} 筆，共 {{ filteredStores.length }} 筆
        </div>
      </div>
    </div>

    <!-- 編輯/新增店家彈窗（含店家所有資料，結構一致） -->
    <div
      v-if="showEditStoreModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="closeEditStoreModal"
    >
      <div class="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <div class="p-6 border-b border-slate-200 flex-shrink-0 flex items-center justify-between">
          <h3 class="text-xl font-semibold text-slate-900">{{ isAddMode ? '新增店家' : '編輯店家' }}</h3>
          <div class="flex items-center gap-3">
            <!-- 狀態開關：上架(綠) / 下架(灰) -->
            <label class="block text-sm font-medium text-slate-700 mb-1">狀態</label>
            <button
              type="button"
              role="switch"
              :aria-checked="editingStore.status === 'listed'"
              @click="editingStore.status = editingStore.status === 'listed' ? 'unlisted' : 'listed'"
              class="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              :class="editingStore.status === 'listed' ? 'bg-green-500' : 'bg-gray-300'"
            >
              <span
                class="pointer-events-none inline-block h-5 w-5 shrink-0 transform rounded-full bg-white shadow ring-0 transition-transform"
                :class="editingStore.status === 'listed' ? 'translate-x-6' : 'translate-x-1'"
              />
            </button>
            <!-- 刪除按鈕（僅編輯模式顯示） -->
            <button
              v-if="!isAddMode"
              type="button"
              @click="handleDeleteStore"
              class="w-9 h-9 rounded-full bg-slate-300 hover:bg-red-500 flex items-center justify-center text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              title="刪除店家"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
        <div class="p-6 overflow-y-auto flex-1 space-y-4">
          <!-- 店家 ID（編輯時顯示；新增時顯示「新增後自動產生」） -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">店家 ID</label>
            <div class="w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-600">
              {{ isAddMode ? '新增後自動產生' : (editingStore.storeId || editingStore.id || '-') }}
            </div>
          </div>

          <!-- 店家名稱 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">店家名稱</label>
            <input
              v-model="editingStore.name"
              type="text"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="請輸入店家名稱"
            />
          </div>

          <!-- 主分類 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">主分類</label>
            <select
              v-model="editingStore.mainCategory"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              @change="onMainCategoryChange"
            >
              <option value="">請選擇主分類</option>
              <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
            </select>
          </div>

          <!-- 型態（依主分類的子分類選單） -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">型態</label>
            <select
              v-model="editingStore.storeType"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              :disabled="!editingStore.mainCategory"
            >
              <option value="">請選擇型態</option>
              <option v-for="sub in subcategoryOptions" :key="sub" :value="sub">{{ sub }}</option>
            </select>
          </div>

          <!-- 縮圖（上傳 / 預覽 + 圓形紅色刪除） -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">圖片</label>
            <input
              v-model="editingStore.image"
              type="text"
              class="w-full mb-3 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="請輸入圖片網址"
            />
            <!-- 有縮圖時：預覽 + 圓形紅色刪除鍵 -->
            <div v-if="editingStore.image" class="relative inline-block">
              <img
                :src="editingStore.image"
                alt="預覽"
                class="w-32 h-32 object-cover rounded-lg border border-slate-200"
              />
              <button
                type="button"
                @click="removeEditStoreImage"
                class="absolute -top-1 -right-1 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors shadow-lg"
                title="刪除縮圖"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <!-- 無縮圖時：上傳區 -->
            <div
              v-else
              class="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer"
              @click="triggerEditStoreImageInput"
            >
              <input
                ref="editStoreImageInput"
                type="file"
                accept="image/*"
                class="hidden"
                @change="handleEditStoreImageUpload"
              />
              <svg class="w-12 h-12 mx-auto text-slate-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <p class="text-sm text-slate-600">點擊上傳縮圖</p>
              <p class="text-xs text-slate-400 mt-1">支援 JPG、PNG、GIF，最大 5MB</p>
            </div>
          </div>

          <!-- 地址 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">地址</label>
            <input
              v-model="editingStore.address"
              type="text"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="請輸入地址"
            />
          </div>

          <!-- 電話 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">電話</label>
            <input
              v-model="editingStore.phone"
              type="text"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="請輸入電話"
            />
          </div>

          <!-- 描述 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">描述</label>
            <textarea
              v-model="editingStore.description"
              rows="3"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="請輸入店家描述"
            />
          </div>
        </div>

        <div class="p-6 border-t border-slate-200 flex items-center justify-between flex-shrink-0">
          <span class="text-sm text-slate-500">更新時間：{{ isAddMode ? '-' : formatDateDisplay(editingStore.updatedAt) }}</span>
          <div class="flex gap-3">
            <button
              type="button"
              @click="closeEditStoreModal"
              class="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            >
              取消
            </button>
            <button
              type="button"
              @click="isAddMode ? saveAddStore() : saveEditStore()"
              class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              :disabled="!editingStore.name || !String(editingStore.name).trim()"
            >
              儲存
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useStoresStore } from '@/stores/StoresStores'
import { useUnifiedDataStore } from '@/stores/UnifiedDataStore'

defineOptions({
  name: 'StoresManageMent',
})

// 排序圖標組件
const SortIcon = {
  props: ['field', 'currentSort', 'sortOrder'],
  template: `
    <svg v-if="currentSort === field" class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
      <path v-if="sortOrder === 'asc'" d="M5 12l5-5 5 5H5z" />
      <path v-else d="M5 8l5 5 5-5H5z" />
    </svg>
    <svg v-else class="w-4 h-4 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
      <path d="M5 12l5-5 5 5H5z" opacity="0.3" />
      <path d="M5 8l5 5 5-5H5z" opacity="0.3" />
    </svg>
  `
}

const storesStore = useStoresStore()
const unifiedStore = useUnifiedDataStore()

// 假資料：擴展店家資料（包含所有需要的欄位）
const generateStoreData = (stores) => {
  const statuses = ['listed', 'unlisted']

  return stores.map((store, index) => {
    const storeId = store.id < 10 ? `store0${store.id}` : `store${store.id}`

    // 從分類中提取主分類（例如 "美食 > 連鎖餐廳" -> "美食"）
    const mainCategory = store.category ? store.category.split(' > ')[0] : ''
    // 型態：優先使用 store.storeType，否則從「主分類 > 型態」字串解析
    const storeType = store.storeType ?? (store.category && store.category.includes(' > ') ? (store.category.split(' > ')[1] || '').trim() : '')

    // 生成假資料，但保持可預期性（基於 index）
    const base = store.id * 7
    return {
      ...store,
      storeId,
      storeType,
      tickets: (base % 8) + 1, // 票券數：1-8
      orders: Math.floor((base % 20) * 100) + 50, // 訂單數：50-2000
      status: statuses[index % 2],
      updatedAt: new Date(Date.now() - (index % 30) * 24 * 60 * 60 * 1000).toISOString(),
      mainCategory // 用於分類篩選
    }
  })
}

const stores = ref([])
const sortField = ref('name')
const sortOrder = ref('desc')
const currentPage = ref(1)
const pageSize = ref(10)

// 篩選條件
const filters = ref({
  keyword: '',
  status: '',
  category: ''
})

// 分類選項（使用統一的主分類系統）
const categories = computed(() => {
  return unifiedStore.mainCategories
})

// 型態選項（依目前選擇的主分類之子分類）
const subcategoryOptions = computed(() => {
  const main = editingStore.value?.mainCategory
  return main ? (unifiedStore.getSubcategoriesFromTree(main) || []) : []
})

// 篩選和排序後的店家
const filteredStores = computed(() => {
  let result = [...stores.value]

  // 關鍵字篩選
  if (filters.value.keyword) {
    const keyword = filters.value.keyword.toLowerCase()
    result = result.filter(store =>
      store.name.toLowerCase().includes(keyword) ||
      (store.storeId || '').toLowerCase().includes(keyword)
    )
  }

  // 狀態篩選
  if (filters.value.status) {
    result = result.filter(store => store.status === filters.value.status)
  }

  // 分類篩選
  if (filters.value.category) {
    result = result.filter(store =>
      store.mainCategory === filters.value.category
    )
  }

  // 排序
  result.sort((a, b) => {
    let aVal = a[sortField.value]
    let bVal = b[sortField.value]

    // 處理數字
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sortOrder.value === 'asc' ? aVal - bVal : bVal - aVal
    }

    // 處理字串
    if (typeof aVal === 'string' && typeof bVal === 'string') {
      return sortOrder.value === 'asc'
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal)
    }

    return 0
  })

  return result
})

// 分頁後的店家
const paginatedStores = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredStores.value.slice(start, end)
})

// 總頁數
const totalPages = computed(() => {
  return Math.ceil(filteredStores.value.length / pageSize.value)
})

// 可見頁碼
const visiblePages = computed(() => {
  const pages = []
  const total = totalPages.value
  const current = currentPage.value

  if (total <= 7) {
    for (let i = 1; i <= total; i++) {
      pages.push(i)
    }
  } else {
    if (current <= 3) {
      for (let i = 1; i <= 5; i++) pages.push(i)
      pages.push('...')
      pages.push(total)
    } else if (current >= total - 2) {
      pages.push(1)
      pages.push('...')
      for (let i = total - 4; i <= total; i++) pages.push(i)
    } else {
      pages.push(1)
      pages.push('...')
      for (let i = current - 1; i <= current + 1; i++) pages.push(i)
      pages.push('...')
      pages.push(total)
    }
  }
  return pages
})

// 排序處理
const handleSort = (field) => {
  if (sortField.value === field) {
    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortField.value = field
    sortOrder.value = 'asc'
  }
  currentPage.value = 1
}

// 查詢和重置
const handleQuery = () => {
  currentPage.value = 1
}

const handleReset = () => {
  filters.value = {
    keyword: '',
    status: '',
    category: ''
  }
  currentPage.value = 1
}

// 編輯/新增彈窗狀態（共用同一彈窗，以 isAddMode 區分）
const showEditStoreModal = ref(false)
const isAddMode = ref(false)
const editingStore = ref({
  id: null,
  storeId: '',
  name: '',
  category: '',
  storeType: '',
  mainCategory: '',
  rating: null,
  distance: null,
  coupon: '',
  image: '',
  address: '',
  phone: '',
  description: '',
  tickets: 0,
  orders: 0,
  status: 'listed',
  updatedAt: null
})

const editStoreImageInput = ref(null)

// 使用者切換主分類時：若有子分類選項則預先帶入第一個，否則清空型態
const onMainCategoryChange = () => {
  const subs = unifiedStore.getSubcategoriesFromTree(editingStore.value.mainCategory)
  editingStore.value.storeType = (subs && subs.length) ? subs[0] : ''
}

// 觸發縮圖檔案選擇
const triggerEditStoreImageInput = () => {
  editStoreImageInput.value?.click()
}

// 縮圖上傳：讀取檔案並設為預覽（base64）
const handleEditStoreImageUpload = (event) => {
  const file = event.target.files?.[0]
  if (!file) return
  if (!file.type.startsWith('image/')) {
    alert('請選擇圖片檔案')
    return
  }
  if (file.size > 5 * 1024 * 1024) {
    alert('圖片大小不能超過 5MB')
    return
  }
  const reader = new FileReader()
  reader.onload = (e) => {
    editingStore.value.image = e.target?.result ?? ''
  }
  reader.readAsDataURL(file)
  event.target.value = ''
}

// 刪除縮圖（隱藏預覽、改顯示上傳區）
const removeEditStoreImage = () => {
  editingStore.value.image = ''
}

// 新增店家：開啟與編輯相同結構的彈窗，表單為空
const handleAddStore = () => {
  isAddMode.value = true
  editingStore.value = {
    id: null,
    storeId: '',
    name: '',
    category: '',
    storeType: '',
    mainCategory: '',
    rating: null,
    distance: null,
    coupon: '',
    image: '',
    address: '',
    phone: '',
    description: '',
    tickets: 0,
    orders: 0,
    status: 'listed',
    updatedAt: null
  }
  showEditStoreModal.value = true
}

// 點擊列開啟編輯彈窗（含店家所有資料）；有 category 時以解析結果預先帶入主分類與型態
const handleEditStore = (store) => {
  isAddMode.value = false
  const { main, sub } = unifiedStore.parseCategoryString(store.category ?? '')
  editingStore.value = {
    id: store.id,
    storeId: store.storeId ?? (store.id < 10 ? `store0${store.id}` : `store${store.id}`),
    name: store.name ?? '',
    category: store.category ?? '',
    mainCategory: main || store.mainCategory || '',
    storeType: sub ?? store.storeType ?? '',
    rating: store.rating ?? null,
    distance: store.distance ?? null,
    coupon: store.coupon ?? '',
    image: store.image ?? '',
    address: store.address ?? '',
    phone: store.phone ?? '',
    description: store.description ?? '',
    tickets: store.tickets ?? 0,
    orders: store.orders ?? 0,
    status: store.status ?? 'listed',
    updatedAt: store.updatedAt ?? null
  }
  showEditStoreModal.value = true
}

// 關閉編輯彈窗
const closeEditStoreModal = () => {
  showEditStoreModal.value = false
}

// 刪除店家（從本頁列表與 store 來源移除後關閉彈窗）
const handleDeleteStore = () => {
  if (!confirm('確定要刪除此店家？')) return
  const id = editingStore.value.id
  const idx = stores.value.findIndex(s => s.id === id)
  if (idx !== -1) stores.value.splice(idx, 1)
  const rawIdx = (storesStore.stores || []).findIndex(s => s.id === id)
  if (rawIdx !== -1 && storesStore.stores) storesStore.stores.splice(rawIdx, 1)
  closeEditStoreModal()
}

// 依主分類與型態組合成「主分類 > 型態」格式（與靜態資料一致）
const buildCategoryString = (mainCategory, storeType) => {
  const main = (mainCategory ?? '').trim()
  const sub = (storeType ?? '').trim()
  return sub ? `${main} > ${sub}` : main
}

// 儲存新增的店家（產生新 ID、寫入本頁列表與 store 來源）
const saveAddStore = () => {
  const name = String(editingStore.value.name ?? '').trim()
  if (!name) return

  const existingIds = stores.value.map(s => s.id).filter(Boolean)
  const newId = existingIds.length ? Math.max(...existingIds) + 1 : 1
  const newStoreId = newId < 10 ? `store0${newId}` : `store${newId}`
  const now = new Date().toISOString()
  const categoryStr = buildCategoryString(editingStore.value.mainCategory, editingStore.value.storeType)

  const newStore = {
    id: newId,
    storeId: newStoreId,
    name,
    category: categoryStr,
    storeType: editingStore.value.storeType ?? '',
    mainCategory: editingStore.value.mainCategory ?? '',
    rating: editingStore.value.rating ?? null,
    distance: editingStore.value.distance ?? null,
    coupon: editingStore.value.coupon ?? '',
    image: editingStore.value.image ?? '',
    address: editingStore.value.address ?? '',
    phone: editingStore.value.phone ?? '',
    description: editingStore.value.description ?? '',
    tickets: 0,
    orders: 0,
    status: editingStore.value.status ?? 'listed',
    updatedAt: now
  }

  stores.value.push(newStore)
  const rawStore = {
    id: newId,
    name: newStore.name,
    category: categoryStr,
    image: newStore.image,
    address: newStore.address,
    phone: newStore.phone,
    description: newStore.description
  }
  if (!storesStore.stores) storesStore.stores = []
  storesStore.stores.push(rawStore)
  closeEditStoreModal()
}

// 儲存編輯後的店家（更新本頁列表與 store 來源）
const saveEditStore = () => {
  const name = String(editingStore.value.name ?? '').trim()
  if (!name) return

  const idx = stores.value.findIndex(s => s.id === editingStore.value.id)
  if (idx === -1) {
    alert('找不到要更新的店家')
    return
  }

  const categoryStr = buildCategoryString(editingStore.value.mainCategory, editingStore.value.storeType)
  const edited = { ...editingStore.value, name, category: categoryStr }
  stores.value[idx] = {
    ...stores.value[idx],
    ...edited,
    mainCategory: editingStore.value.mainCategory ?? '',
    storeType: editingStore.value.storeType ?? ''
  }

  // 同步更新 storesStore 的原始欄位（供其他頁或重新載入使用）
  const rawIdx = (storesStore.stores || []).findIndex(s => s.id === editingStore.value.id)
  if (rawIdx !== -1 && storesStore.stores) {
    storesStore.stores[rawIdx] = {
      ...storesStore.stores[rawIdx],
      name: edited.name,
      category: categoryStr,
      rating: edited.rating,
      distance: edited.distance,
      coupon: edited.coupon,
      image: edited.image || storesStore.stores[rawIdx].image,
      address: edited.address,
      phone: edited.phone,
      description: edited.description
    }
  }

  closeEditStoreModal()
}

// 僅供彈窗內更新時間唯讀顯示
const formatDateDisplay = (dateString) => {
  if (!dateString) return '-'
  const d = new Date(dateString)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const h = String(d.getHours()).padStart(2, '0')
  const min = String(d.getMinutes()).padStart(2, '0')
  return `${y}-${m}-${day} ${h}:${min}`
}

// 格式化
const formatNumber = (num) => {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

// 初始化
onMounted(() => {
  // 從 store 取得店家資料並擴展
  const storeStores = storesStore.stores || []
  stores.value = generateStoreData(storeStores)
})
</script>



