<template>
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    @click.self="$emit('close')"
  >
    <div
      class="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      :aria-label="isEdit ? '編輯會員' : '新增會員'"
    >
      <!-- 標題列 -->
      <div class="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <h2 class="text-xl font-semibold text-slate-900">
          {{ isEdit ? '編輯會員' : '新增會員' }}
        </h2>
        <button
          type="button"
          @click="$emit('close')"
          class="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
          aria-label="關閉"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- 表單 -->
      <form @submit.prevent="handleSubmit" class="p-6 space-y-4">
        <div v-if="isEdit" class="grid grid-cols-1 gap-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">會員編號</label>
            <input
              :value="form.id"
              type="text"
              disabled
              class="w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-500 cursor-not-allowed"
            />
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">姓名 <span class="text-red-500">*</span></label>
          <input
            v-model="form.name"
            type="text"
            required
            placeholder="請輸入姓名"
            class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">信箱 <span class="text-red-500">*</span></label>
          <input
            v-model="form.email"
            type="email"
            required
            placeholder="example@email.com"
            class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">電話</label>
          <input
            v-model="form.phone"
            type="tel"
            placeholder="0912-345678"
            class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">生日</label>
          <input
            v-model="form.birthday"
            type="date"
            class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">帳號狀態</label>
          <select
            v-model="form.status"
            class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="active">啟用</option>
            <option value="suspended">停權</option>
          </select>
        </div>

        <!-- 僅編輯時顯示，唯讀純文字 -->
        <div v-if="isEdit" class="space-y-4">
          <div>
            <span class="block text-sm font-medium text-slate-500 mb-1">註冊日期</span>
            <p class="text-slate-900">{{ formatDate(form.registrationDate) }}</p>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <span class="block text-sm font-medium text-slate-500 mb-1">累積消費金額</span>
              <p class="text-slate-900">NT$ {{ formatNumber(form.totalSpent) }}</p>
            </div>
            <div>
              <span class="block text-sm font-medium text-slate-500 mb-1">訂單總數</span>
              <p class="text-slate-900">{{ form.orderCount }}</p>
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-3 pt-4 border-t border-slate-200">
          <button
            type="button"
            @click="$emit('close')"
            class="px-4 py-2 text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
          >
            取消
          </button>
          <button
            type="submit"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            確認
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'

const props = defineProps({
  /** 'add' | 'edit' */
  mode: {
    type: String,
    required: true,
    validator: (v) => ['add', 'edit'].includes(v),
  },
  /** 編輯時傳入的會員資料，新增時為 null */
  member: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close', 'submit'])

const isEdit = computed(() => props.mode === 'edit')

const defaultForm = () => ({
  id: '',
  name: '',
  email: '',
  phone: '',
  registrationDate: new Date().toISOString().slice(0, 10),
  birthday: '',
  status: 'active',
  totalSpent: 0,
  orderCount: 0,
})

const form = ref({ ...defaultForm() })

watch(
  () => [props.mode, props.member],
  () => {
    if (props.mode === 'edit' && props.member) {
      form.value = {
        id: props.member.id,
        name: props.member.name,
        email: props.member.email,
        phone: props.member.phone ?? '',
        registrationDate: props.member.registrationDate ?? '',
        birthday: props.member.birthday ?? '',
        status: props.member.status ?? 'active',
        totalSpent: Number(props.member.totalSpent) || 0,
        orderCount: Number(props.member.orderCount) || 0,
      }
    } else {
      form.value = { ...defaultForm() }
    }
  },
  { immediate: true }
)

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

function handleSubmit() {
  const payload = {
    id: form.value.id,
    name: form.value.name.trim(),
    email: form.value.email.trim(),
    phone: form.value.phone.trim(),
    registrationDate: form.value.registrationDate || undefined,
    birthday: form.value.birthday?.trim() || undefined,
    status: form.value.status,
    totalSpent: Number(form.value.totalSpent) || 0,
    orderCount: Number(form.value.orderCount) || 0,
  }
  emit('submit', payload)
}
</script>
