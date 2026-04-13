<template>
  <div class="min-h-full">
    <!-- 標題和新增按鈕 -->
    <div class="mb-6 flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-slate-900 mb-2">票券管理</h1>
      </div>
      <button
        @click="handleAddTicket"
        class="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        <span>新增票券</span>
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
            placeholder="票券名稱/店家名稱/ID"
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
            <option value="active">啟用</option>
            <option value="inactive">停用</option>
          </select>
        </div>
        <div class="min-w-[150px]">
          <label class="block text-sm font-medium text-slate-700 mb-1">點數範圍</label>
          <select
            v-model="filters.pointsRange"
            class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">全部</option>
            <option value="low">0-200</option>
            <option value="medium">201-400</option>
            <option value="high">401+</option>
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
              <th class="px-2 py-3 text-center w-12">
                <svg class="w-5 h-5 text-slate-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                </svg>
              </th>
              <th class="px-4 py-3 text-left">
                <input
                  type="checkbox"
                  :checked="isAllSelected"
                  @change="toggleSelectAll"
                  class="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                />
              </th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">票券名稱</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">店家名稱</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">點數</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">到期日</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">庫存量</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">狀態</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">更新時間</th>
            </tr>
          </thead>
          <draggable
            v-model="paginatedTicketsArray"
            tag="tbody"
            item-key="id"
            handle=".drag-handle"
            class="divide-y divide-slate-200"
            @end="handleDragEnd"
          >
            <template #item="{ element: ticket }">
              <tr
                @click="handleEditTicket(ticket)"
                class="hover:bg-slate-50 cursor-pointer transition-colors"
              >
                <td class="px-2 py-3 text-center drag-handle cursor-move" @click.stop>
                  <svg class="w-5 h-5 text-slate-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8h16M4 16h16" />
                  </svg>
                </td>
                <td class="px-4 py-3" @click.stop>
                  <input
                    type="checkbox"
                    :checked="selectedTickets.includes(ticket.id)"
                    @change="toggleSelectTicket(ticket.id)"
                    class="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                  />
                </td>
              <td class="px-4 py-3">
                <div class="flex items-center gap-3">
                  <img
                    v-if="ticket.image"
                    :src="ticket.image"
                    :alt="ticket.ticketName"
                    class="w-10 h-10 rounded object-cover"
                  />
                  <div>
                    <div class="font-medium text-slate-900">{{ ticket.ticketName }}</div>
                    <div class="text-sm text-slate-500">ID: {{ ticket.ticketId || ticket.id }}</div>
                  </div>
                </div>
              </td>
              <td class="px-4 py-3 text-sm text-slate-700">{{ ticket.storeName }}</td>
              <td class="px-4 py-3 text-sm text-slate-700 font-medium">{{ formatNumber(ticket.points || 0) }}</td>
              <td class="px-4 py-3 text-sm text-slate-600">
                {{ ticket.period || '-' }}
              </td>
              <td class="px-4 py-3">
                <span
                  :class="[
                    'text-sm font-medium',
                    ticket.stock > 100 ? 'text-green-600' :
                    ticket.stock > 50 ? 'text-yellow-600' :
                    ticket.stock > 0 ? 'text-orange-600' : 'text-red-600'
                  ]"
                >
                  {{ formatNumber(ticket.stock || 0) }}
                </span>
              </td>
              <td class="px-4 py-3">
                <span
                  :class="[
                    'px-2 py-1 text-xs rounded',
                    ticket.status === 'active'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  ]"
                >
                  {{ ticket.status === 'active' ? '啟用' : '停用' }}
                </span>
              </td>
              <td class="px-4 py-3 text-sm text-slate-600">
                {{ formatDate(ticket.updatedAt) }}
              </td>
            </tr>
            </template>
          </draggable>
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
          顯示 {{ (currentPage - 1) * pageSize + 1 }} - {{ Math.min(currentPage * pageSize, filteredTickets.length) }} 筆，共 {{ filteredTickets.length }} 筆
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useStoresStore } from '@/stores/StoresStores'
import draggable from 'vuedraggable'

defineOptions({
  name: 'TicketManageMent',
})

const storesStore = useStoresStore()

// 假資料：擴展票券資料（包含所有需要的欄位）
const generateTicketData = (tickets) => {
  const statuses = ['active', 'inactive']

  return tickets.map((ticket, index) => {
    const ticketId = ticket.id < 10 ? `ticket0${ticket.id}` : `ticket${ticket.id}`

    // 生成隨機庫存量（0-500之間）
    const stock = ticket.stock !== undefined ? ticket.stock : Math.floor(Math.random() * 500)

    return {
      ...ticket,
      ticketId,
      // 如果沒有 period，生成一個假的有效期
      period: ticket.period || generatePeriod(index),
      stock, // 庫存量
      status: statuses[index % 2],
      updatedAt: new Date(Date.now() - (index % 30) * 24 * 60 * 60 * 1000).toISOString()
    }
  })
}

// 生成假的到期日
const generatePeriod = (index) => {
  const today = new Date()
  const endDate = new Date(today)
  // 設定到期日為未來 1-6 個月
  endDate.setMonth(endDate.getMonth() + ((index % 6) + 1))

  const formatDate = (date) => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}/${month}/${day}`
  }

  return formatDate(endDate)
}

const tickets = ref([])
const selectedTickets = ref([])
const currentPage = ref(1)
const pageSize = ref(10)

// 篩選條件
const filters = ref({
  keyword: '',
  status: '',
  pointsRange: ''
})

// 篩選和排序後的票券
const filteredTickets = computed(() => {
  let result = [...tickets.value]

  // 關鍵字篩選
  if (filters.value.keyword) {
    const keyword = filters.value.keyword.toLowerCase()
    result = result.filter(ticket =>
      ticket.ticketName?.toLowerCase().includes(keyword) ||
      ticket.storeName?.toLowerCase().includes(keyword) ||
      (ticket.ticketId || '').toLowerCase().includes(keyword) ||
      String(ticket.id).includes(keyword)
    )
  }

  // 狀態篩選
  if (filters.value.status) {
    result = result.filter(ticket => ticket.status === filters.value.status)
  }

  // 點數範圍篩選
  if (filters.value.pointsRange) {
    result = result.filter(ticket => {
      const points = ticket.points || 0
      switch (filters.value.pointsRange) {
        case 'low':
          return points >= 0 && points <= 200
        case 'medium':
          return points >= 201 && points <= 400
        case 'high':
          return points >= 401
        default:
          return true
      }
    })
  }

  return result
})

// 分頁後的票券
const paginatedTickets = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredTickets.value.slice(start, end)
})

// 用於拖拽的票券陣列（必須是 ref 才能正確綁定 v-model）
const paginatedTicketsArray = ref([])

// 監聽 paginatedTickets 變化，同步到拖拽陣列
const updatePaginatedArray = () => {
  paginatedTicketsArray.value = [...paginatedTickets.value]
}

// 拖拽結束處理 - 更新原始資料順序
const handleDragEnd = () => {
  // 取得拖拽後的票券 ID 列表
  const draggedIds = paginatedTicketsArray.value.map(t => t.id)

  // 在 tickets.value 中找到這些票券並更新順序
  const ticketsMap = new Map(tickets.value.map(t => [t.id, t]))

  // 找到不在當前拖拽列表中的票券
  const untouchedTickets = tickets.value.filter(t => !draggedIds.includes(t.id))

  // 獲取拖拽後的完整票券資料
  const reorderedTickets = paginatedTicketsArray.value.map(t => ticketsMap.get(t.id))

  // 計算插入位置
  const insertIndex = (currentPage.value - 1) * pageSize.value

  // 重新組合：前半部分 + 重新排序的票券 + 後半部分
  const result = [
    ...untouchedTickets.slice(0, insertIndex),
    ...reorderedTickets,
    ...untouchedTickets.slice(insertIndex)
  ]

  // 更新原始資料
  tickets.value = result

  console.log('拖拽排序已更新')
}

// 總頁數
const totalPages = computed(() => {
  return Math.ceil(filteredTickets.value.length / pageSize.value)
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
  return paginatedTickets.value.length > 0 &&
         paginatedTickets.value.every(ticket => selectedTickets.value.includes(ticket.id))
})

// 選擇處理
const toggleSelectAll = () => {
  if (isAllSelected.value) {
    paginatedTickets.value.forEach(ticket => {
      const index = selectedTickets.value.indexOf(ticket.id)
      if (index > -1) selectedTickets.value.splice(index, 1)
    })
  } else {
    paginatedTickets.value.forEach(ticket => {
      if (!selectedTickets.value.includes(ticket.id)) {
        selectedTickets.value.push(ticket.id)
      }
    })
  }
}

const toggleSelectTicket = (id) => {
  const index = selectedTickets.value.indexOf(id)
  if (index > -1) {
    selectedTickets.value.splice(index, 1)
  } else {
    selectedTickets.value.push(id)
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
    pointsRange: ''
  }
  currentPage.value = 1
}

// 新增和編輯
const handleAddTicket = () => {
  // TODO: 實作新增票券功能
  console.log('新增票券')
  alert('新增票券功能開發中...')
}

const handleEditTicket = (ticket) => {
  // TODO: 實作編輯票券功能
  console.log('編輯票券:', ticket)
  alert(`編輯票券: ${ticket.ticketName}`)
}

// 格式化
const formatNumber = (num) => {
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

// 監聽分頁票券變化，同步到拖拽陣列
watch(paginatedTickets, () => {
  updatePaginatedArray()
}, { immediate: true })

// 初始化
onMounted(() => {
  // 從 store 取得票券資料並擴展
  const storeTickets = storesStore.tickets || []
  tickets.value = generateTicketData(storeTickets)
})
</script>
