<template>
  <div class="w-full">
    <!-- 標題 -->
    <h2 class="mb-4 text-lg font-black text-black">Display images</h2>

    <!-- 上傳區域 -->
    <div
      v-if="!imagePreview"
      class="relative flex h-64 w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 transition-colors"
      :class="{
        'border-blue-400 bg-blue-50': isDragging,
      }"
      @dragover.prevent="handleDragOver"
      @dragleave.prevent="handleDragLeave"
      @drop.prevent="handleDrop"
    >
      <!-- 上傳圖標 -->
      <div class="mb-4 text-slate-400">
        <svg
          viewBox="0 0 24 24"
          class="h-16 w-16"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
          <circle cx="18" cy="6" r="1" fill="currentColor" />
        </svg>
      </div>

      <!-- 上傳提示文字 -->
      <p class="text-sm text-slate-600">
        Drag your photo here or
        <label
          for="file-input"
          class="cursor-pointer text-blue-600 underline hover:text-blue-700"
        >
          Browse from device
        </label>
      </p>

      <!-- 隱藏的檔案輸入 -->
      <input
        id="file-input"
        ref="fileInput"
        type="file"
        accept="image/*"
        class="hidden"
        @change="handleFileSelect"
      />
    </div>

    <!-- 圖片預覽區域 -->
    <div v-else class="relative w-full">
      <div class="relative h-[400px] w-[600px] overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
        <img
          :src="imagePreview"
          alt="預覽圖片"
          class="h-full w-full object-contain"
        />
        <!-- 刪除按鈕 -->
        <button
          type="button"
          class="absolute right-2 top-2 rounded-full bg-red-500 p-2 text-white shadow-lg transition-colors hover:bg-red-600"
          @click="handleRemove"
          aria-label="刪除圖片"
        >
          <svg
            viewBox="0 0 24 24"
            class="h-4 w-4"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  // 外部傳入的圖片 URL（用於顯示已有圖片，例如伺服器上的圖片路徑）
  modelValue: {
    type: String,
    default: null,
  },
})

const emit = defineEmits(['update:modelValue', 'change'])

const fileInput = ref(null)
const imagePreview = ref(props.modelValue || null)
const isDragging = ref(false)

// 監聽外部 modelValue 變化
watch(
  () => props.modelValue,
  (newValue) => {
    imagePreview.value = newValue
  }
)

// 處理拖拽懸停
const handleDragOver = (e) => {
  e.preventDefault()
  isDragging.value = true
}

// 處理拖拽離開
const handleDragLeave = () => {
  isDragging.value = false
}

// 處理拖拽放下
const handleDrop = (e) => {
  e.preventDefault()
  isDragging.value = false

  const files = e.dataTransfer.files
  if (files && files.length > 0) {
    processFile(files[0])
  }
}

// 處理檔案選擇
const handleFileSelect = (e) => {
  const files = e.target.files
  if (files && files.length > 0) {
    processFile(files[0])
  }
}

// 處理檔案處理
const processFile = (file) => {
  // 驗證檔案類型
  if (!file.type.startsWith('image/')) {
    alert('請選擇圖片檔案')
    return
  }

  // 驗證檔案大小（例如：限制 5MB）
  const maxSize = 5 * 1024 * 1024 // 5MB
  if (file.size > maxSize) {
    alert('圖片大小不能超過 5MB')
    return
  }

  // 讀取檔案並轉換為 base64 用於預覽
  const reader = new FileReader()
  reader.onload = (e) => {
    const previewUrl = e.target.result
    // 使用 base64 作為預覽（臨時顯示）
    imagePreview.value = previewUrl
    // 發出事件，傳遞文件對象給父組件處理（父組件可以上傳到伺服器等）
    emit('change', {
      file, // 原始文件對象，父組件可以用於上傳
      previewUrl, // base64 預覽 URL
    })
  }
  reader.onerror = () => {
    alert('讀取檔案失敗')
  }
  reader.readAsDataURL(file)
}

// 處理刪除圖片
const handleRemove = () => {
  imagePreview.value = null
  emit('update:modelValue', null)
  emit('change', null) // 通知父組件圖片已刪除
  // 清空 input 值，以便可以重新選擇相同檔案
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

defineOptions({
  name: 'UploadImg',
})
</script>

