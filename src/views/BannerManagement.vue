<template>
  <div class="min-h-full">
    <!-- Banner 管理區塊 -->
    <div class="mb-8">
      <div class="mb-6 flex items-center justify-between">
        <h1 class="text-3xl font-bold text-slate-900 mb-2">Banner（輪播管理）</h1>
        <!-- 編輯按鈕（僅非編輯模式顯示） -->
        <button
          v-if="!isEditMode"
          @click="toggleEditMode"
          class="px-4 py-2 rounded-lg transition-colors font-medium bg-blue-600 text-white hover:bg-blue-700"
        >
          編輯
        </button>
      </div>

      <!-- 統一邊框容器 -->
      <div
        class="rounded-lg bg-white overflow-hidden transition-all"
        :class="isEditMode ? 'border-4 border-orange-400' : 'border-2 border-slate-200'"
      >
        <!-- 圖片預覽區 -->
        <div class="aspect-[16/9] bg-slate-100 flex items-center justify-center relative">
          <img
            v-if="currentPreviewImage"
            :src="currentPreviewImage"
            alt="Banner 預覽"
            class="w-full h-full object-cover"
          />
          <div v-else class="text-slate-400 text-center">
            <svg class="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <p class="text-sm">點擊下方縮圖預覽 Banner</p>
          </div>
        </div>

        <!-- 縮圖區域 -->
        <div class="p-4">
          <div class="grid grid-cols-6 gap-4">
            <draggable
              v-model="banners"
              item-key="id"
              class="contents"
              :animation="200"
              ghost-class="opacity-50"
            >
              <template #item="{ element }">
                <div class="relative group aspect-square">
                  <!-- 縮圖 -->
                  <div
                    @click="handleThumbnailClick(element)"
                    class="w-full h-full rounded-lg border-2 overflow-hidden cursor-pointer transition-all"
                    :class="[
                      currentPreviewImage === element.url
                        ? 'border-blue-500 ring-2 ring-blue-200'
                        : 'border-slate-200 hover:border-blue-300',
                    ]"
                  >
                    <img :src="element.url" :alt="element.name" class="w-full h-full object-cover" />
                  </div>

                  <!-- 右上角按鈕 -->
                  <div class="absolute -top-2 -right-2 z-10">
                    <!-- 編輯模式：刪除按鈕 -->
                    <button
                      v-if="isEditMode"
                      @click.stop="handleDeleteBanner(element.id)"
                      class="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center shadow-lg hover:bg-red-600 transition-colors"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                    <!-- 正常模式：啟用狀態 checkbox -->
                    <button
                      v-else
                      @click.stop="toggleBannerStatus(element.id)"
                      class="w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-colors"
                      :class="element.enabled ? 'bg-green-500 hover:bg-green-600' : 'bg-slate-400 hover:bg-slate-500'"
                    >
                      <svg
                        v-if="element.enabled"
                        class="w-5 h-5 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </template>
            </draggable>

            <!-- 上傳區（最多12張） -->
            <div
              v-if="banners.length < 12"
              @click="openUploadDialog"
              class="aspect-square rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 flex items-center justify-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
            >
              <div class="text-center text-slate-400">
                <svg class="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                </svg>
                <p class="text-sm">上傳圖片</p>
                <p class="text-xs mt-1">{{ banners.length }}/12</p>
              </div>
            </div>
          </div>

          <!-- 完成按鈕（僅編輯模式顯示，置於縮圖區域下方） -->
          <button
            v-if="isEditMode"
            @click="toggleEditMode"
            class="w-full mt-4 px-4 py-2 rounded-lg transition-colors font-medium bg-orange-300 text-white hover:bg-green-500"
          >
            完成
          </button>
        </div>
      </div>
    </div>

    <!-- 上傳彈窗 -->
    <el-dialog v-model="uploadDialogVisible" title="上傳 Banner 圖片" width="500px">
      <el-tabs v-model="uploadType" class="mb-4">
        <el-tab-pane label="上傳檔案" name="file">
          <!-- 預覽 -->
          <div v-if="uploadPreview" class="mb-4">
            <p class="text-sm text-slate-600 mb-2">預覽：</p>
            <div class="relative aspect-video rounded-lg overflow-hidden border border-slate-200">
              <img :src="uploadPreview" alt="預覽" class="w-full h-full object-cover" />
            </div>
          </div>
          <div
            class="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors"
            :class="{ 'border-blue-400 bg-blue-50': isDragging }"
            @dragover.prevent="isDragging = true"
            @dragleave.prevent="isDragging = false"
            @drop.prevent="handleFileDrop"
          >
            <input
              ref="fileInput"
              type="file"
              accept="image/*"
              class="hidden"
              @change="handleFileSelect"
            />
            <svg class="w-16 h-16 mx-auto mb-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <p class="text-slate-600 mb-2">拖曳圖片到此處或</p>
            <button
              @click="$refs.fileInput.click()"
              type="button"
              class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              選擇檔案
            </button>
            <p class="text-xs text-slate-400 mt-2">支援 JPG、PNG、GIF 格式，檔案大小不超過 5MB</p>
          </div>
        </el-tab-pane>
        <el-tab-pane label="圖片網址" name="url">
          <!-- 預覽 -->
          <div v-if="uploadPreview" class="mb-4">
            <p class="text-sm text-slate-600 mb-2">預覽：</p>
            <div class="relative aspect-video rounded-lg overflow-hidden border border-slate-200">
              <img :src="uploadPreview" alt="預覽" class="w-full h-full object-cover" @error="handleImageError" />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">圖片 URL</label>
            <input
              v-model="uploadUrl"
              type="text"
              placeholder="https://example.com/image.jpg"
              class="w-full px-3 py-2 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              @input="handleUrlInput"
            />
          </div>
        </el-tab-pane>
      </el-tabs>

      <template #footer>
        <div class="flex justify-end gap-3">
          <button
            @click="closeUploadDialog"
            type="button"
            class="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
          >
            取消
          </button>
          <button
            @click="handleUploadConfirm"
            type="button"
            :disabled="!uploadPreview"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed"
          >
            確認上傳
          </button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import draggable from 'vuedraggable'
import { ElMessage } from 'element-plus'

defineOptions({
  name: 'BannerManagement',
})

// 狀態管理
const isEditMode = ref(false)
const uploadDialogVisible = ref(false)
const uploadType = ref('file')
const uploadUrl = ref('')
const uploadPreview = ref('')
const uploadFile = ref(null)
const isDragging = ref(false)
const fileInput = ref(null)

// 監聽標籤頁切換，清除預覽
watch(uploadType, () => {
  uploadPreview.value = ''
  uploadUrl.value = ''
  uploadFile.value = null
  if (fileInput.value) {
    fileInput.value.value = ''
  }
})

// Banner 資料列表
const banners = ref([
  // 範例資料，實際應從後端獲取
  {
    id: 1,
    name: 'Banner 1',
    url: 'https://picsum.photos/800/450?random=1',
    enabled: true,
  },
  {
    id: 2,
    name: 'Banner 2',
    url: 'https://picsum.photos/800/450?random=2',
    enabled: true,
  },
  {
    id: 3,
    name: 'Banner 3',
    url: 'https://picsum.photos/800/450?random=3',
    enabled: false,
  },
])

// 當前預覽的圖片（預設為第一張已啟用的）
const currentPreviewImage = ref(banners.value.find((b) => b.enabled)?.url || banners.value[0]?.url || '')

// 切換編輯模式
const toggleEditMode = () => {
  isEditMode.value = !isEditMode.value

  // 退出編輯模式時顯示提示
  if (!isEditMode.value) {
    ElMessage.success('編輯完成')
  }
}

// 點擊縮圖預覽
const handleThumbnailClick = (banner) => {
  currentPreviewImage.value = banner.url
}

// 切換 Banner 啟用狀態
const toggleBannerStatus = (id) => {
  const banner = banners.value.find((b) => b.id === id)
  if (banner) {
    banner.enabled = !banner.enabled
    if (banner.enabled) {
      ElMessage.success('Banner 已啟用')
    } else {
      ElMessage.info('Banner 已停用')
    }
  }
}

// 刪除 Banner
const handleDeleteBanner = (id) => {
  const index = banners.value.findIndex((b) => b.id === id)
  if (index > -1) {
    banners.value.splice(index, 1)
    // 如果刪除的是當前預覽的圖片，切換到第一張
    if (banners.value.length > 0 && currentPreviewImage.value === banners.value[index]?.url) {
      currentPreviewImage.value = banners.value[0]?.url || ''
    } else if (banners.value.length === 0) {
      currentPreviewImage.value = ''
    }
    ElMessage.error('Banner 已刪除')
  }
}

// 開啟上傳彈窗
const openUploadDialog = () => {
  if (banners.value.length >= 12) {
    ElMessage.warning('最多只能上傳 12 張 Banner 圖片')
    return
  }
  uploadDialogVisible.value = true
  resetUploadForm()
}

// 關閉上傳彈窗
const closeUploadDialog = () => {
  uploadDialogVisible.value = false
  resetUploadForm()
}

// 重置上傳表單
const resetUploadForm = () => {
  uploadType.value = 'file'
  uploadUrl.value = ''
  uploadPreview.value = ''
  uploadFile.value = null
  isDragging.value = false
}

// 處理檔案選擇
const handleFileSelect = (event) => {
  const file = event.target.files?.[0]
  if (file) {
    processFile(file)
  }
}

// 處理檔案拖放
const handleFileDrop = (event) => {
  isDragging.value = false
  const file = event.dataTransfer.files?.[0]
  if (file) {
    processFile(file)
  }
}

// 處理檔案
const processFile = (file) => {
  // 驗證檔案類型
  if (!file.type.startsWith('image/')) {
    ElMessage.error('請選擇圖片檔案')
    return
  }

  // 驗證檔案大小（5MB）
  const maxSize = 5 * 1024 * 1024
  if (file.size > maxSize) {
    ElMessage.error('圖片大小不能超過 5MB')
    return
  }

  // 讀取檔案並生成預覽
  const reader = new FileReader()
  reader.onload = (e) => {
    uploadPreview.value = e.target.result
    uploadFile.value = file
  }
  reader.onerror = () => {
    ElMessage.error('讀取檔案失敗')
  }
  reader.readAsDataURL(file)
}

// 處理 URL 輸入
const handleUrlInput = () => {
  if (uploadUrl.value.trim()) {
    uploadPreview.value = uploadUrl.value.trim()
  } else {
    uploadPreview.value = ''
  }
}

// 處理圖片載入錯誤
const handleImageError = () => {
  ElMessage.error('圖片載入失敗，請檢查網址是否正確')
  uploadPreview.value = ''
}

// 確認上傳
const handleUploadConfirm = () => {
  if (!uploadPreview.value) {
    ElMessage.warning('請選擇圖片或輸入圖片網址')
    return
  }

  // 檢查數量限制
  if (banners.value.length >= 12) {
    ElMessage.warning('最多只能上傳 12 張 Banner 圖片')
    return
  }

  // 生成新的 Banner ID
  const newId = banners.value.length > 0 ? Math.max(...banners.value.map((b) => b.id)) + 1 : 1

  // 新增 Banner（預設為未啟用）
  const newBanner = {
    id: newId,
    name: `Banner ${newId}`,
    url: uploadPreview.value,
    enabled: false,
  }

  banners.value.push(newBanner)

  // 設定為當前預覽圖片
  currentPreviewImage.value = newBanner.url

  ElMessage.success('Banner 上傳成功')
  closeUploadDialog()

  // 實際專案中，這裡應該呼叫 API 上傳檔案到伺服器
  // 如果是檔案上傳，需要使用 FormData 上傳 uploadFile.value
  // 如果是 URL，直接傳送 uploadUrl.value
}
</script>
