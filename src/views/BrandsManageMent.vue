<template>
  <div class="min-h-full">
    <!-- 標題和新增按鈕 -->
    <div class="mb-6 flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-slate-900 mb-2">品牌管理</h1>
      </div>
      <button
        @click="handleAddBrand"
        class="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        <span>新增品牌</span>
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
            placeholder="品牌名稱/ID"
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
              <th class="px-4 py-3 text-left">
                <input
                  type="checkbox"
                  :checked="isAllSelected"
                  @change="toggleSelectAll"
                  class="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                />
              </th>
              <th
                class="px-4 py-3 text-left text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-100"
                @click="handleSort('name')"
              >
                <div class="flex items-center gap-2">
                  <span>品牌</span>
                  <SortIcon :field="'name'" :current-sort="sortField" :sort-order="sortOrder" />
                </div>
              </th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">分類</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">精選</th>
              <th
                class="px-4 py-3 text-left text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-100"
                @click="handleSort('stores')"
              >
                <div class="flex items-center gap-2">
                  <span>門市</span>
                  <SortIcon :field="'stores'" :current-sort="sortField" :sort-order="sortOrder" />
                </div>
              </th>
              <th
                class="px-4 py-3 text-left text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-100"
                @click="handleSort('offers')"
              >
                <div class="flex items-center gap-2">
                  <span>優惠</span>
                  <SortIcon :field="'offers'" :current-sort="sortField" :sort-order="sortOrder" />
                </div>
              </th>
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
                @click="handleSort('subscriptions')"
              >
                <div class="flex items-center gap-2">
                  <span>訂閱</span>
                  <SortIcon :field="'subscriptions'" :current-sort="sortField" :sort-order="sortOrder" />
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
              <th
                class="px-4 py-3 text-left text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-100"
                @click="handleSort('updatedAt')"
              >
                <div class="flex items-center gap-2">
                  <span>更新時間</span>
                  <SortIcon :field="'updatedAt'" :current-sort="sortField" :sort-order="sortOrder" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            <tr
              v-for="brand in paginatedBrands"
              :key="brand.id"
              @click="handleEditBrand(brand)"
              class="hover:bg-slate-50 cursor-pointer transition-colors"
            >
              <td class="px-4 py-3" @click.stop>
                <input
                  type="checkbox"
                  :checked="selectedBrands.includes(brand.id)"
                  @change="toggleSelectBrand(brand.id)"
                  class="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                />
              </td>
              <td class="px-4 py-3">
                <div class="flex items-center gap-3">
                  <img
                    v-if="brand.logo"
                    :src="brand.logo"
                    :alt="brand.name"
                    class="w-10 h-10 rounded object-cover"
                  />
                  <div>
                    <div class="font-medium text-slate-900">{{ brand.name }}</div>
                    <div class="text-sm text-slate-500">ID: {{ brand.brandId || brand.id }}</div>
                  </div>
                </div>
              </td>
              <td class="px-4 py-3">
                <div class="flex flex-wrap gap-1">
                  <span
                    v-for="category in brand.categories"
                    :key="category"
                    class="px-2 py-1 text-xs bg-slate-100 text-slate-700 rounded"
                  >
                    {{ category }}
                  </span>
                </div>
              </td>
              <td class="px-4 py-3">
                <span
                  v-if="brand.featured"
                  class="px-2 py-1 text-xs rounded whitespace-nowrap inline-block bg-blue-100 text-blue-700"
                >
                  精選
                </span>
                <span v-else class="text-sm text-slate-400">-</span>
              </td>
              <td class="px-4 py-3 text-sm text-slate-700">{{ formatNumber(brand.stores || 0) }}</td>
              <td class="px-4 py-3 text-sm text-slate-700">{{ formatNumber(brand.offers || 0) }}</td>
              <td class="px-4 py-3 text-sm text-slate-700">{{ formatNumber(brand.tickets || 0) }}</td>
              <td class="px-4 py-3 text-sm text-slate-700">{{ formatNumber(brand.subscriptions || 0) }}</td>
              <td class="px-4 py-3 text-sm text-slate-700">{{ formatNumber(brand.orders || 0) }}</td>
              <td class="px-4 py-3">
                <span
                  :class="[
                    'px-2 py-1 text-xs rounded whitespace-nowrap inline-block',
                    brand.status === 'listed'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  ]"
                >
                  {{ brand.status === 'listed' ? '上架' : '下架' }}
                </span>
              </td>
              <td class="px-4 py-3 text-sm text-slate-600">
                {{ formatDate(brand.updatedAt) }}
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
          顯示 {{ (currentPage - 1) * pageSize + 1 }} - {{ Math.min(currentPage * pageSize, filteredBrands.length) }} 筆，共 {{ filteredBrands.length }} 筆
        </div>
      </div>
</div>
</div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useStoresStore } from '@/stores/StoresStores'

defineOptions({
  name: 'BrandsManageMent',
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

// 假資料：擴展品牌資料（包含所有需要的欄位）
const generateBrandData = (brands) => {
  const categories = ['美味餐廳', '運動健身', '生活雜貨', '飯店旅館', '咖啡飲品', '美容保養', '保健醫療']
  const statuses = ['listed', 'unlisted']

  return brands.map((brand, index) => {
    const brandId = brand.id < 10 ? `brand0${brand.id}` : `brand${brand.id}`
    const categoryCount = Math.floor(Math.random() * 3) + 1
    const selectedCategories = categories
      .sort(() => Math.random() - 0.5)
      .slice(0, categoryCount)

    // 生成假資料，但保持可預期性（基於 index）
    const base = brand.id * 7
    return {
      ...brand,
      brandId,
      categories: selectedCategories,
      featured: index % 3 === 0, // 每三個品牌有一個是精選
      stores: (base % 5),
      offers: (base % 10),
      tickets: (base % 8),
      subscriptions: Math.floor((base % 30) * 1000) + 1000, // 1K - 30K
      orders: Math.floor((base % 20) * 1000) + 1000, // 1K - 20K
      status: statuses[index % 2],
      updatedAt: new Date(Date.now() - (index % 30) * 24 * 60 * 60 * 1000).toISOString()
    }
  })
}

const brands = ref([])
const selectedBrands = ref([])
const sortField = ref('updatedAt')
const sortOrder = ref('desc')
const currentPage = ref(1)
const pageSize = ref(10)

// 篩選條件
const filters = ref({
  keyword: '',
  status: '',
  category: ''
})

// 分類選項（從品牌資料中提取）
const categories = computed(() => {
  const allCategories = new Set()
  brands.value.forEach(brand => {
    brand.categories?.forEach(cat => allCategories.add(cat))
  })
  return Array.from(allCategories).sort()
})

// 篩選和排序後的品牌
const filteredBrands = computed(() => {
  let result = [...brands.value]

  // 關鍵字篩選
  if (filters.value.keyword) {
    const keyword = filters.value.keyword.toLowerCase()
    result = result.filter(brand =>
      brand.name.toLowerCase().includes(keyword) ||
      (brand.brandId || '').toLowerCase().includes(keyword)
    )
  }

  // 狀態篩選
  if (filters.value.status) {
    result = result.filter(brand => brand.status === filters.value.status)
  }

  // 分類篩選
  if (filters.value.category) {
    result = result.filter(brand =>
      brand.categories?.includes(filters.value.category)
    )
  }

  // 排序
  result.sort((a, b) => {
    let aVal = a[sortField.value]
    let bVal = b[sortField.value]

    // 處理日期
    if (sortField.value === 'updatedAt') {
      aVal = new Date(aVal).getTime()
      bVal = new Date(bVal).getTime()
    }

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

// 分頁後的品牌
const paginatedBrands = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredBrands.value.slice(start, end)
})

// 總頁數
const totalPages = computed(() => {
  return Math.ceil(filteredBrands.value.length / pageSize.value)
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

// 是否全選
const isAllSelected = computed(() => {
  return paginatedBrands.value.length > 0 &&
         paginatedBrands.value.every(brand => selectedBrands.value.includes(brand.id))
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

// 選擇處理
const toggleSelectAll = () => {
  if (isAllSelected.value) {
    paginatedBrands.value.forEach(brand => {
      const index = selectedBrands.value.indexOf(brand.id)
      if (index > -1) selectedBrands.value.splice(index, 1)
    })
  } else {
    paginatedBrands.value.forEach(brand => {
      if (!selectedBrands.value.includes(brand.id)) {
        selectedBrands.value.push(brand.id)
      }
    })
  }
}

const toggleSelectBrand = (id) => {
  const index = selectedBrands.value.indexOf(id)
  if (index > -1) {
    selectedBrands.value.splice(index, 1)
  } else {
    selectedBrands.value.push(id)
  }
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

// 新增和編輯
const handleAddBrand = () => {
  // TODO: 實作新增品牌功能
  console.log('新增品牌')
  alert('新增品牌功能開發中...')
}

const handleEditBrand = (brand) => {
  // TODO: 實作編輯品牌功能
  console.log('編輯品牌:', brand)
  alert(`編輯品牌: ${brand.name}`)
}

// 格式化
const formatNumber = (num) => {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

const formatDate = (dateString) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${year}-${month}-${day} ${hours}:${minutes}`
}

// 初始化
onMounted(() => {
  // 從 store 取得品牌資料並擴展
  const storeBrands = storesStore.brands || []
  brands.value = generateBrandData(storeBrands)
})
</script>
