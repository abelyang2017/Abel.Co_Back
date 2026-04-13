<template>
  <div
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      @click.self="$emit('close')"
    >
      <div
        class="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden"
        role="dialog"
        aria-modal="true"
        :aria-label="isEdit ? '編輯店家' : '新增店家'"
      >
        <!-- 標題列 -->
        <div class="border-b border-slate-200 px-6 py-4 flex items-center justify-between bg-slate-50">
          <h2 class="text-xl font-semibold text-slate-900">
            {{ isEdit ? '編輯店家' : '新增店家' }}
          </h2>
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

        <!-- 表單 -->
        <form @submit.prevent="handleSubmit" class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">店家名稱 <span class="text-red-500">*</span></label>
            <input
              v-model="form.name"
              type="text"
              required
              placeholder="例：HOLA"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">副標題</label>
            <input
              v-model="form.subCategory"
              type="text"
              placeholder="例：生活家居 > 家居用品"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">評分</label>
              <input
                v-model.number="form.rating"
                type="number"
                min="0"
                max="5"
                step="0.1"
                placeholder="4.5"
                class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">距離 (km)</label>
              <input
                v-model="form.distance"
                type="text"
                placeholder="例：1.2"
                class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">店家縮圖連結</label>
            <input
              v-model="form.thumbImg"
              type="url"
              placeholder="https://..."
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div
              v-if="form.thumbImg"
              class="mt-2 rounded-lg overflow-hidden border border-slate-200 bg-slate-50 w-20 h-20 flex items-center justify-center"
            >
              <img
                :src="form.thumbImg"
                alt="縮圖預覽"
                class="w-full h-full object-cover"
                @error="thumbError = true"
              />
              <span v-if="thumbError" class="text-slate-400 text-xs">無法載入</span>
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
              儲存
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
  /** 編輯時傳入的店家資料，新增時為 null */
  store: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close', 'submit'])

const isEdit = computed(() => props.mode === 'edit')

const defaultForm = () => ({
  name: '',
  subCategory: '',
  rating: null,
  distance: '',
  thumbImg: '',
})

const form = ref({ ...defaultForm() })
const thumbError = ref(false)

watch(
  () => [props.mode, props.store],
  () => {
    thumbError.value = false
    if (props.mode === 'edit' && props.store) {
      form.value = {
        name: props.store.name ?? '',
        subCategory: props.store.subCategory ?? '',
        rating: props.store.rating ?? null,
        distance: props.store.distance ?? '',
        thumbImg: props.store.thumbImg ?? '',
      }
    } else {
      form.value = { ...defaultForm() }
    }
  },
  { immediate: true }
)

function handleSubmit() {
  const payload = {
    id: props.store?.id,
    name: form.value.name.trim(),
    subCategory: form.value.subCategory.trim(),
    rating: form.value.rating != null && form.value.rating !== '' ? Number(form.value.rating) : null,
    distance: String(form.value.distance ?? '').trim(),
    thumbImg: form.value.thumbImg.trim() || '',
  }
  emit('submit', payload)
}
</script>

