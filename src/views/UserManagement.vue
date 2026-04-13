<template>
  <div class="min-h-full">
    <!-- 標題與新增按鈕 -->
    <div class="mb-6 flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-slate-900 mb-2">會員管理</h1>
        <p class="text-slate-500 text-sm">管理會員資料與帳號狀態</p>
      </div>
      <button
        type="button"
        @click="openModal('add')"
        class="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        <span> 新增會員</span>
      </button>
    </div>

    <!-- 搜尋與篩選 -->
    <div class="mb-6 bg-white rounded-lg border border-slate-200 p-4 shadow-sm">
      <div class="flex flex-wrap items-end gap-4">
        <div class="flex-1 min-w-[200px]">
          <label class="block text-sm font-medium text-slate-700 mb-1">搜尋</label>
          <input
            v-model="searchKeyword"
            type="text"
            placeholder="姓名或 Email"
            class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div class="min-w-[160px]">
          <label class="block text-sm font-medium text-slate-700 mb-1">帳號狀態</label>
          <select
            v-model="filterStatus"
            class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">全部</option>
            <option value="active">啟用</option>
            <option value="suspended">停權</option>
          </select>
        </div>
      </div>
    </div>

    <!-- 主表格 -->
    <div class="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-slate-50 border-b border-slate-200">
            <tr>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">會員編號</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">姓名</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">信箱</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">電話</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">生日</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">帳號狀態</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">累積消費</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">訂單總數</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">操作</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            <tr
              v-for="member in filteredMembers"
              :key="member.id"
              class="hover:bg-slate-50 transition-colors cursor-pointer"
              @click="openModal('edit', member)"
            >
              <td class="px-4 py-3 text-sm text-slate-600">
                <span
                  v-if="isBirthdayThisMonth(member)"
                  class="inline-block px-3 py-1.5 text-center font-medium rounded-full bg-orange-100 text-orange-700"
                >
                  {{ member.id }}
                </span>
                <span v-else class="inline-block px-3 py-1.5 text-center text-slate-700">{{ member.id }}</span>
              </td>
              <td class="px-4 py-3 font-medium text-slate-900">{{ member.name }}</td>
              <td class="px-4 py-3 text-sm text-slate-700">{{ member.email }}</td>
              <td class="px-4 py-3 text-sm text-slate-700">{{ member.phone }}</td>
              <td class="px-4 py-3 text-sm text-slate-600">{{ formatDate(member.birthday) }}</td>
              <td class="px-4 py-3" @click.stop>
                <button
                  type="button"
                  @click="toggleStatus(member)"
                  :class="[
                    'px-3 py-1.5 text-xs font-medium rounded-full transition-colors',
                    member.status === 'active'
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : 'bg-red-100 text-red-700 hover:bg-red-200'
                  ]"
                >
                  {{ member.status === 'active' ? '啟用' : '停權' }}
                </button>
              </td>
              <td class="px-4 py-3 text-sm text-slate-700">NT$ {{ formatNumber(member.totalSpent) }}</td>
              <td class="px-4 py-3 text-sm text-slate-700">{{ member.orderCount }}</td>
              <td class="px-4 py-3" @click.stop>
                <button
                  type="button"
                  @click="confirmDelete(member)"
                  class="px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  刪除
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-if="filteredMembers.length === 0" class="px-4 py-12 text-center text-slate-500">
        無符合條件的會員資料
      </div>
    </div>

    <!-- 新增/編輯 Modal -->
    <MemberModal
      v-if="modalVisible"
      :mode="modalMode"
      :member="editingMember"
      @close="closeModal"
      @submit="onModalSubmit"
    />

    <!-- 刪除確認視窗 -->
    <div
      v-if="deleteConfirmVisible"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      @click.self="deleteConfirmVisible = false"
    >
      <div class="bg-white rounded-xl shadow-xl p-6 max-w-sm w-full mx-4">
        <h3 class="text-lg font-semibold text-slate-900 mb-2">確認刪除</h3>
        <p class="text-slate-600 mb-6">
          確定要刪除會員「{{ memberToDelete?.name }}」嗎？此操作無法復原。
        </p>
        <div class="flex justify-end gap-3">
          <button
            type="button"
            @click="deleteConfirmVisible = false"
            class="px-4 py-2 text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
          >
            取消
          </button>
          <button
            type="button"
            @click="executeDelete"
            class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            確認刪除
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import MemberModal from '../components/MemberModal.vue'

defineOptions({
  name: 'UserManagement',
})

// 假資料：至少 5 筆會員（方便日後替換為 API）
const members = ref([
  {
    id: 'M001',
    name: '王小明',
    email: 'wang@example.com',
    phone: '0912-345678',
    registrationDate: '2024-01-15',
    birthday: '1990-05-15',
    status: 'active',
    totalSpent: 15800,
    orderCount: 12,
  },
  {
    id: 'M002',
    name: '陳美玲',
    email: 'chen.meiling@example.com',
    phone: '0923-456789',
    registrationDate: '2024-02-20',
    birthday: '1988-11-22',
    status: 'active',
    totalSpent: 3200,
    orderCount: 4,
  },
  {
    id: 'M003',
    name: '林志偉',
    email: 'lin.wei@example.com',
    phone: '0934-567890',
    registrationDate: '2024-03-10',
    birthday: '1995-03-08',
    status: 'suspended',
    totalSpent: 0,
    orderCount: 0,
  },
  {
    id: 'M004',
    name: '張雅婷',
    email: 'chang.ya@example.com',
    phone: '0945-678901',
    registrationDate: '2024-04-05',
    birthday: '1992-07-30',
    status: 'active',
    totalSpent: 25600,
    orderCount: 18,
  },
  {
    id: 'M005',
    name: '李建國',
    email: 'lee.jian@example.com',
    phone: '0956-789012',
    registrationDate: '2024-05-22',
    birthday: '1985-01-10',
    status: 'active',
    totalSpent: 8900,
    orderCount: 7,
  },
])

const searchKeyword = ref('')
const filterStatus = ref('')

// 即時過濾：搜尋姓名/Email + 狀態篩選
const filteredMembers = computed(() => {
  let list = members.value
  const keyword = searchKeyword.value.trim().toLowerCase()
  if (keyword) {
    list = list.filter(
      (m) =>
        m.name.toLowerCase().includes(keyword) || m.email.toLowerCase().includes(keyword)
    )
  }
  if (filterStatus.value) {
    list = list.filter((m) => m.status === filterStatus.value)
  }
  return list
})

const modalVisible = ref(false)
const modalMode = ref('add') // 'add' | 'edit'
const editingMember = ref(null)

function openModal(mode, member = null) {
  modalMode.value = mode
  editingMember.value = member ? { ...member } : null
  modalVisible.value = true
}

function closeModal() {
  modalVisible.value = false
  editingMember.value = null
}

function nextMemberId() {
  const max = members.value.reduce((acc, m) => {
    const num = parseInt(m.id.replace(/\D/g, ''), 10) || 0
    return num > acc ? num : acc
  }, 0)
  return 'M' + String(max + 1).padStart(3, '0')
}

function onModalSubmit(payload) {
  if (modalMode.value === 'add') {
    members.value.push({ ...payload, id: nextMemberId() })
  } else {
    const idx = members.value.findIndex((m) => m.id === payload.id)
    if (idx !== -1) members.value[idx] = { ...payload }
  }
  closeModal()
}

function toggleStatus(member) {
  const m = members.value.find((x) => x.id === member.id)
  if (m) m.status = m.status === 'active' ? 'suspended' : 'active'
}

const deleteConfirmVisible = ref(false)
const memberToDelete = ref(null)

function confirmDelete(member) {
  memberToDelete.value = member
  deleteConfirmVisible.value = true
}

function executeDelete() {
  if (!memberToDelete.value) return
  members.value = members.value.filter((m) => m.id !== memberToDelete.value.id)
  deleteConfirmVisible.value = false
  memberToDelete.value = null
}

/** 是否為當月壽星（依生日欄位判斷） */
function isBirthdayThisMonth(member) {
  if (!member?.birthday) return false
  const d = new Date(member.birthday)
  const now = new Date()
  return d.getMonth() === now.getMonth()
}

function formatDate(dateStr) {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

function formatNumber(n) {
  return Number(n).toLocaleString()
}
</script>
