<template>
  <div
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      @click.self="$emit('close')"
    >
      <div
        class="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden"
        role="dialog"
        aria-modal="true"
        :aria-label="isEdit ? '編輯主題' : '新增主題'"
      >
        <!-- 標題列 -->
        <div class="border-b border-slate-200 px-6 py-4 flex items-center justify-between bg-slate-50">
          <h2 class="text-xl font-semibold text-slate-900">
            {{ isEdit ? '編輯主題' : '新增主題' }}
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
            <label class="block text-sm font-medium text-slate-700 mb-1">主題名稱 <span class="text-red-500">*</span></label>
            <input
              v-model="form.title"
              type="text"
              required
              placeholder="例：生活家居"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">大封面圖連結</label>
            <input
              v-model="form.coverImg"
              type="url"
              placeholder="https://..."
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p class="mt-1 text-xs text-slate-500">輸入圖片 URL，前台將顯示為該主題的封面圖</p>
            <div
              v-if="form.coverImg"
              class="mt-2 rounded-lg overflow-hidden border border-slate-200 bg-slate-50 aspect-video flex items-center justify-center"
            >
              <img
                :src="form.coverImg"
                alt="封面預覽"
                class="max-h-32 w-auto object-contain"
                @error="coverError = true"
              />
              <span v-if="coverError" class="text-slate-400 text-sm">無法載入圖片</span>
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
  /** 編輯時傳入的主題資料，新增時為 null */
  theme: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close', 'submit'])

const isEdit = computed(() => props.mode === 'edit')

const defaultForm = () => ({
  title: '',
  coverImg: '',
})

const form = ref({ ...defaultForm() })
const coverError = ref(false)

watch(
  () => [props.mode, props.theme],
  () => {
    coverError.value = false
    if (props.mode === 'edit' && props.theme) {
      form.value = {
        title: props.theme.title ?? '',
        coverImg: props.theme.coverImg ?? '',
      }
    } else {
      form.value = { ...defaultForm() }
    }
  },
  { immediate: true }
)

function handleSubmit() {
  const payload = {
    id: props.theme?.id,
    title: form.value.title.trim(),
    coverImg: form.value.coverImg.trim() || '',
  }
  emit('submit', payload)
}
</script>

