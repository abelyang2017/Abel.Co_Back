<template>
  <div class="min-h-full">
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-slate-900 mb-2">Categories（分類管理）</h1>
      <p class="text-slate-500 text-sm">管理商品分類與層級結構</p>
    </div>

    <!-- 搜尋區塊 -->
    <div class="mb-6 bg-white rounded-lg border border-slate-200 p-4">
      <div class="flex flex-wrap items-center gap-4">
        <!-- 關鍵字搜尋 -->
        <div class="flex-1 min-w-[200px]">
          <label class="block text-sm font-medium text-slate-700 mb-1">關鍵字</label>
          <input
            v-model="searchFilters.keyword"
            type="text"
            placeholder="店家名稱/ID"
            class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <!-- 狀態篩選 -->
        <div class="min-w-[150px]">
          <label class="block text-sm font-medium text-slate-700 mb-1">狀態</label>
          <select
            v-model="searchFilters.status"
            class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">全部</option>
            <option value="enabled">啟用</option>
            <option value="disabled">停用</option>
          </select>
        </div>

        <!-- 操作按鈕 -->
        <div class="flex items-end gap-2 mt-5">
          <button
            @click="handleSearch"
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

    <!-- 主要內容區塊 -->
    <div class="flex gap-6">
      <!-- 左側：分類列表 (25%) -->
      <div class="w-1/4">
        <div class="bg-white rounded-lg border border-slate-200 shadow-sm h-[calc(100vh-208px)] flex flex-col">
          <!-- 新增分類按鈕 -->
          <div class="p-4 border-b border-slate-200 flex-shrink-0">
            <button
              @click="showAddCategoryModal = true"
              class="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
              新增分類
            </button>
          </div>

          <!-- 分類列表 -->
          <div class="divide-y divide-slate-200 flex-1 overflow-y-auto">
            <!-- 全部分類選項 (長條按鈕樣式) -->
            <div class="p-4">
              <button
                @click="selectCategory('')"
                class="w-full px-6 py-3 rounded-full font-medium transition-all duration-200 flex items-center justify-center gap-2"
                :class="selectedCategory === ''
                  ? 'bg-orange-100 text-orange-600 shadow-sm hover:bg-orange-50 cursor-pointer transition-colors' // 選中時的樣式
                  : 'bg-slate-100 text-slate-600 font-medium hover:bg-orange-50 cursor-pointer transition-colors'"
              >
                <span>全部分類</span>
              </button>
            </div>

            <!-- 各分類選項 -->
            <div
              v-for="category in categoryList"
              :key="category.name"
              @click="selectCategory(category.name)"
              class="p-4 hover:bg-orange-50 cursor-pointer transition-colors"
              :class="{ 'bg-orange-100': selectedCategory === category.name }"
            >
              <div class="flex items-center justify-between">
                <span
                  class="font-medium transition-colors"
                  :class="selectedCategory === category.name ? 'text-orange-600' : 'text-slate-900'"
                >{{ category.name }}</span>
                <div class="flex items-center gap-2">
                  <!-- 開關 -->
                  <button
                    @click.stop="toggleCategoryStatus(category.name)"
                    class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
                    :class="category.enabled ? 'bg-green-500' : 'bg-gray-300'"
                  >
                    <span
                      class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
                      :class="category.enabled ? 'translate-x-6' : 'translate-x-1'"
                    ></span>
                  </button>

                  <!-- 刪除按鈕 -->
                  <button
                    @click.stop="deleteCategory(category.name)"
                    class="w-7 h-7 rounded-full bg-slate-400 hover:bg-red-500 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 中間：型態列表。選「全部分類」則隱藏；選具體分類則顯示該分類的型態相關資料 -->
      <div v-if="selectedCategory" class="w-1/4 flex-shrink-0">
        <div class="bg-white rounded-lg border border-slate-200 shadow-sm h-[calc(100vh-208px)] flex flex-col">
          <!-- 頂部：新增型態按鈕 -->
          <div class="p-4 border-b border-slate-200 flex-shrink-0">
            <button
              type="button"
              @click="openAddTypeModal"
              class="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
              新增型態
            </button>
          </div>

          <!-- 型態列表（min-h-0 讓 flex 子元素可正確縮放與捲動） -->
          <div class="divide-y divide-slate-200 flex-1 overflow-y-auto min-h-0">
            <!-- 全部型態 + 各型態項目（與分類區塊同款，可點擊選中） -->
            <div class="contents">
              <div class="p-4">
                <button
                  type="button"
                  @click="selectType('')"
                  class="w-full px-6 py-3 rounded-full font-medium transition-all duration-200 flex items-center justify-center gap-2"
                  :class="selectedType === ''
                    ? 'bg-orange-100 text-orange-600 shadow-sm hover:bg-orange-50 cursor-pointer transition-colors'
                    : 'bg-slate-100 text-slate-600 font-medium hover:bg-orange-50 cursor-pointer transition-colors'"
                >
                  <span>全部型態</span>
                </button>
              </div>
              <div
                v-for="typeName of (typeListForSelectedCategory || [])"
                :key="String(typeName)"
                @click="selectType(typeName)"
                class="p-4 hover:bg-orange-50 cursor-pointer transition-colors"
                :class="{ 'bg-orange-100': selectedType === typeName }"
              >
                <div class="flex items-center justify-between">
                  <span
                    class="font-medium transition-colors"
                    :class="selectedType === typeName ? 'text-orange-600' : 'text-slate-900'"
                  >{{ typeName }}</span>
                  <!-- 圓形刪除鈕：平時灰、hover 紅；該型態無店家時為淡橘色 -->
                  <button
                    type="button"
                    @click.stop="deleteType(typeName)"
                    class="w-7 h-7 rounded-full text-white flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
                    :class="storeCountByTypeForSelectedCategory[typeName] === 0
                      ? 'bg-orange-200 hover:bg-red-500'
                      : 'bg-slate-400 hover:bg-red-500'"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
              <div
                v-if="(typeListForSelectedCategory || []).length === 0"
                class="p-4 text-center text-slate-400 text-sm"
              >
                此分類暫無型態
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 右側：店家列表 -->
      <div class="flex-1 min-w-0">
        <div class="bg-white rounded-lg border border-slate-200 shadow-sm flex flex-col h-[calc(100vh-208px)]">
          <!-- 標題 -->
          <div class="p-4 border-b border-slate-200 flex-shrink-0">
            <div class="flex items-start justify-between">
              <div class="flex-1">
                <h2 class="text-lg font-semibold text-slate-900">
                  {{ storeListTitle }}
                </h2>
                <p class="text-sm text-slate-500 mt-1">
                  共 {{ filteredStores.length }} 家店舖
                </p>
              </div>
              <!-- 新增店家按鈕 -->
              <button
                @click="openAddStoreModal"
                class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                </svg>
                新增店家
              </button>
            </div>
          </div>

          <!-- 店家列表 -->
          <div class="divide-y divide-slate-200 flex-1 overflow-y-auto">
            <div
              v-if="paginatedStores.length === 0"
              class="p-8 text-center text-slate-500"
            >
              <p>{{ selectedCategory ? '此分類暫無店家' : '暫無店家資料' }}</p>
            </div>

            <div
              v-for="store in paginatedStores"
              :key="store.id"
              class="p-4 hover:bg-slate-50 transition-colors cursor-pointer"
              @click="openEditStoreModal(store)"
            >
              <div class="flex items-center gap-4">
                <!-- 店家縮圖 -->
                <div class="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-slate-100">
                  <img
                    :src="store.image"
                    :alt="store.name"
                    class="w-full h-full object-cover"
                  />
                </div>

                <!-- 店家資訊 -->
                <div class="flex-1 min-w-0">
                  <!-- 第一行：店名 -->
                  <h3 class="text-base font-semibold text-slate-900 truncate">
                    {{ store.name }}
                  </h3>

                  <!-- 第二行：分類 · 評分 · 距離 -->
                  <div class="flex items-center gap-2 mt-1 text-sm text-slate-600">
                    <span>{{ store.category }}</span>
                    <span>·</span>
                    <span class="flex items-center gap-1">
                      <svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      評分 {{ store.rating }}
                    </span>
                    <span>·</span>
                    <span>{{ store.distance }}km</span>
                  </div>

                  <!-- 第三行：優惠 -->
                  <div class="mt-1 text-sm">
                    <span class="text-orange-600 font-medium">優惠：{{ store.coupon }}</span>
                  </div>
                </div>

                <!-- 操作按鈕 -->
                <div class="flex items-center gap-3 flex-shrink-0">
                  <!-- 開關 -->
                  <button
                    @click.stop="toggleStoreStatus(store.id)"
                    class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
                    :class="getStoreStatus(store.id) ? 'bg-green-500' : 'bg-gray-300'"
                  >
                    <span
                      class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
                      :class="getStoreStatus(store.id) ? 'translate-x-6' : 'translate-x-1'"
                    ></span>
                  </button>

                  <!-- 刪除按鈕 -->
                  <button
                    @click.stop="deleteStore(store.id)"
                    class="w-8 h-8 rounded-full bg-slate-400 hover:bg-red-500 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- 分頁器 -->
          <div v-if="filteredStores.length > 0" class="p-4 border-t border-slate-200 flex-shrink-0">
            <div class="flex items-center justify-between">
              <!-- 左側：顯示資訊 -->
              <div class="text-sm text-slate-600">
                顯示 {{ (currentPage - 1) * pageSize + 1 }} - {{ Math.min(currentPage * pageSize, filteredStores.length) }} 筆，共 {{ filteredStores.length }} 筆
              </div>

              <!-- 右側：分頁按鈕 -->
              <div class="flex items-center gap-2">
                <!-- 回到最前頁（只有多頁時顯示）-->
                <button
                  v-if="totalPages > 1"
                  @click="goToPage(1)"
                  :disabled="currentPage === 1"
                  class="px-3 py-1.5 rounded border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  |‹
                </button>

                <!-- 上一頁（只有多頁時顯示）-->
                <button
                  v-if="totalPages > 1"
                  @click="prevPage"
                  :disabled="currentPage === 1"
                  class="px-3 py-1.5 rounded border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  ‹
                </button>

                <!-- 頁碼按鈕 -->
                <button
                  v-for="page in displayedPages"
                  :key="page"
                  @click="goToPage(page)"
                  class="transition-colors"
                  :class="page === currentPage
                    ? 'px-4 py-2 text-base bg-orange-500 text-white rounded-full font-medium'
                    : 'px-3 py-1.5 text-sm border border-slate-300 text-slate-700 hover:bg-slate-50 rounded'"
                >
                  {{ page }}
                </button>

                <!-- 下一頁（只有多頁時顯示）-->
                <button
                  v-if="totalPages > 1"
                  @click="nextPage"
                  :disabled="currentPage === totalPages"
                  class="px-3 py-1.5 rounded border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  ›
                </button>

                <!-- 回到最後頁（只有多頁時顯示）-->
                <button
                  v-if="totalPages > 1"
                  @click="goToPage(totalPages)"
                  :disabled="currentPage === totalPages"
                  class="px-3 py-1.5 rounded border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  ›|
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 新增分類彈窗 -->
    <div
      v-if="showAddCategoryModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="showAddCategoryModal = false"
    >
      <div class="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
        <h3 class="text-xl font-semibold text-slate-900 mb-4">新增分類</h3>

        <div class="mb-4">
          <label class="block text-sm font-medium text-slate-700 mb-2">分類名稱</label>
          <input
            v-model="newCategoryName"
            type="text"
            class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="請輸入分類名稱"
            @keyup.enter="addCategory"
          />
        </div>

        <div class="flex justify-end gap-3">
          <button
            @click="showAddCategoryModal = false"
            class="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            取消
          </button>
          <button
            @click="addCategory"
            class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
            :disabled="!newCategoryName.trim()"
          >
            確認新增
          </button>
        </div>
      </div>
    </div>

    <!-- 新增型態彈窗 -->
    <div
      v-if="showAddTypeModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="showAddTypeModal = false"
    >
      <div class="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
        <h3 class="text-xl font-semibold text-slate-900 mb-4">新增型態</h3>
        <p class="text-sm text-slate-500 mb-4">目前分類：{{ selectedCategory }}</p>

        <div class="mb-4">
          <label class="block text-sm font-medium text-slate-700 mb-2">型態名稱</label>
          <input
            v-model="newTypeName"
            type="text"
            class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="請輸入型態名稱（例如：火鍋、手搖飲）"
            @keyup.enter="addType"
          />
        </div>

        <div class="flex justify-end gap-3">
          <button
            type="button"
            @click="showAddTypeModal = false"
            class="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            取消
          </button>
          <button
            type="button"
            @click="addType"
            class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
            :disabled="!newTypeName.trim()"
          >
            確認新增
          </button>
        </div>
      </div>
    </div>

    <!-- 新增店家彈窗 -->
    <div
      v-if="showAddStoreModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="showAddStoreModal = false"
    >
      <div class="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto">
        <h3 class="text-xl font-semibold text-slate-900 mb-4">新增店家</h3>

        <div class="space-y-4">
          <!-- 店家名稱 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">店家名稱</label>
            <input
              v-model="newStore.name"
              type="text"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="請輸入店家名稱"
            />
          </div>

          <!-- 分類 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">分類</label>
            <select
              v-model="newStore.category"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">請選擇分類</option>
              <option v-for="category in categoryList" :key="category.name" :value="category.name">
                {{ category.name }}
              </option>
            </select>
          </div>

          <!-- 圖片 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">圖片</label>

            <!-- 圖片 URL 輸入 -->
            <input
              v-model="newStore.image"
              type="text"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
              placeholder="請輸入圖片 URL"
            />

            <!-- 圖片上傳區（沒有圖片時顯示） -->
            <div v-if="!newStore.image" class="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer" @click="triggerFileInput('new')">
              <input
                ref="newFileInput"
                type="file"
                accept="image/*"
                class="hidden"
                @change="handleFileUpload($event, 'new')"
              />
              <svg class="w-12 h-12 mx-auto text-slate-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <p class="text-sm text-slate-600">點擊或拖拽圖片到此處上傳</p>
              <p class="text-xs text-slate-400 mt-1">支援 JPG、PNG、GIF 格式</p>
            </div>

            <!-- 圖片預覽區（有圖片時顯示） -->
            <div v-if="newStore.image" class="relative inline-block">
              <img :src="newStore.image" alt="預覽" class="w-48 h-48 object-cover rounded-lg border border-slate-200" />
              <!-- 刪除按鈕 -->
              <button
                @click="removeImage('new')"
                class="absolute -top-2 -right-2 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors shadow-lg"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <!-- 地址 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">地址</label>
            <input
              v-model="newStore.address"
              type="text"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="請輸入地址"
            />
          </div>

          <!-- 電話 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">電話</label>
            <input
              v-model="newStore.phone"
              type="text"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="請輸入電話"
            />
          </div>

          <!-- 描述 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">描述</label>
            <textarea
              v-model="newStore.description"
              rows="3"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="請輸入店家描述"
            ></textarea>
          </div>
        </div>

        <div class="flex justify-end gap-3 mt-6">
          <button
            @click="showAddStoreModal = false"
            class="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            取消
          </button>
          <button
            @click="addStore"
            class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
            :disabled="!newStore.name || !newStore.name.trim()"
          >
            確認新增
          </button>
        </div>
      </div>
    </div>

    <!-- 編輯店家彈窗 -->
    <div
      v-if="showEditStoreModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="showEditStoreModal = false"
    >
      <div class="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto">
        <h3 class="text-xl font-semibold text-slate-900 mb-4">編輯店家</h3>

        <div class="space-y-4">
          <!-- 店家名稱 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">店家名稱</label>
            <input
              v-model="editingStore.name"
              type="text"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="請輸入店家名稱"
            />
          </div>

          <!-- 分類 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">分類</label>
            <select
              v-model="editingStore.category"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">請選擇分類</option>
              <option v-for="category in categoryList" :key="category.name" :value="category.name">
                {{ category.name }}
              </option>
            </select>
          </div>

          <!-- 圖片 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">圖片</label>

            <!-- 圖片 URL 輸入 -->
            <input
              v-model="editingStore.image"
              type="text"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
              placeholder="請輸入圖片 URL"
            />

            <!-- 圖片上傳區（沒有圖片時顯示） -->
            <div v-if="!editingStore.image" class="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer" @click="triggerFileInput('edit')">
              <input
                ref="editFileInput"
                type="file"
                accept="image/*"
                class="hidden"
                @change="handleFileUpload($event, 'edit')"
              />
              <svg class="w-12 h-12 mx-auto text-slate-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <p class="text-sm text-slate-600">點擊或拖拽圖片到此處上傳</p>
              <p class="text-xs text-slate-400 mt-1">支援 JPG、PNG、GIF 格式</p>
            </div>

            <!-- 圖片預覽區（有圖片時顯示） -->
            <div v-if="editingStore.image" class="relative inline-block">
              <img :src="editingStore.image" alt="預覽" class="w-48 h-48 object-cover rounded-lg border border-slate-200" />
              <!-- 刪除按鈕 -->
              <button
                @click="removeImage('edit')"
                class="absolute -top-2 -right-2 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors shadow-lg"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <!-- 地址 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">地址</label>
            <input
              v-model="editingStore.address"
              type="text"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="請輸入地址"
            />
          </div>

          <!-- 電話 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">電話</label>
            <input
              v-model="editingStore.phone"
              type="text"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="請輸入電話"
            />
          </div>

          <!-- 描述 -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">描述</label>
            <textarea
              v-model="editingStore.description"
              rows="3"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="請輸入店家描述"
            ></textarea>
          </div>
        </div>

        <div class="flex justify-end gap-3 mt-6">
          <button
            @click="showEditStoreModal = false"
            class="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            取消
          </button>
          <button
            @click="saveStore"
            class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
            :disabled="!editingStore.name || !editingStore.name.trim()"
          >
            儲存
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useStoresStore } from '@/stores/StoresStores'
import { useUnifiedDataStore } from '@/stores/UnifiedDataStore'

defineOptions({
  name: 'CategoriesManageMent',
})

// Stores
const storesStore = useStoresStore()
const unifiedStore = useUnifiedDataStore()

// 狀態管理
const selectedCategory = ref('')
const showAddCategoryModal = ref(false)
const newCategoryName = ref('')
const showAddTypeModal = ref(false)
const newTypeName = ref('')
const showAddStoreModal = ref(false)
const newStore = ref({
  name: '',
  category: '',
  image: '',
  address: '',
  phone: '',
  description: ''
})
const showEditStoreModal = ref(false)
const editingStore = ref({
  id: null,
  name: '',
  category: '',
  image: '',
  address: '',
  phone: '',
  description: ''
})

// 文件輸入引用
const newFileInput = ref(null)
const editFileInput = ref(null)

// 搜尋篩選條件
const searchFilters = ref({
  keyword: '',
  status: ''
})

// 分頁狀態
const currentPage = ref(1)
const pageSize = ref(10)

// 分類列表（使用統一的主分類）
const categoryList = ref(
  unifiedStore.mainCategories.map(name => ({
    name,
    enabled: true,
    icon: unifiedStore.getCategoryIcon(name), // 添加圖標
    subcategories: unifiedStore.getSubcategories(name) // 添加子分類
  }))
)

// 店家狀態管理
const storeStatusMap = ref(new Map())

// 所選型態（點擊型態時右側只顯示該型態店家）
const selectedType = ref('')

// 選擇分類
function selectCategory(category) {
  selectedCategory.value = category
  selectedType.value = '' // 切換分類時清空型態篩選
  currentPage.value = 1 // 切換分類時重置頁碼
}

// 選擇型態
function selectType(typeName) {
  selectedType.value = typeName
  currentPage.value = 1
}

// 刪除型態（點擊型態列右側刪除鈕）
function deleteType(typeName) {
  if (confirm(`確定要刪除型態「${typeName}」嗎？`)) {
    // TODO: 從分類樹移除該型態或標記為刪除（目前型態來自 CategoriesData，需依後端/狀態設計實作）
  }
}

// 依所選分類顯示的型態列表（從 store 分類樹取得，會包含新增的型態）
const typeListForSelectedCategory = computed(() => {
  if (!selectedCategory.value) return []
  return unifiedStore.getSubcategoriesFromTree(selectedCategory.value) || []
})

// 所選分類下各型態的店家數量（用於刪除鈕：無店家時顯示淡橘色）
const storeCountByTypeForSelectedCategory = computed(() => {
  const main = selectedCategory.value
  if (!main) return {}
  const count = {}
  for (const typeName of typeListForSelectedCategory.value) {
    count[typeName] = 0
  }
  for (const store of storesStore.stores) {
    const { main: m, sub } = unifiedStore.parseCategoryString(store.category)
    if (m === main && sub && sub in count) count[sub]++
  }
  return count
})

// 右側店家列表標題（含分類與型態）
const storeListTitle = computed(() => {
  if (!selectedCategory.value) return '全部分類 - 店家列表'
  if (selectedType.value) return `${selectedCategory.value} - ${selectedType.value} - 店家列表`
  return `${selectedCategory.value} - 店家列表`
})

// 搜尋處理
function handleSearch() {
  currentPage.value = 1 // 搜尋時重置頁碼
}

// 重置搜尋條件
function handleReset() {
  searchFilters.value = {
    keyword: '',
    status: ''
  }
  currentPage.value = 1
}

// 根據選中的分類和搜尋條件篩選店家
const filteredStores = computed(() => {
  // 如果選擇「全部分類」，獲取所有店家
  let result = [...storesStore.stores]

  // 如果有選擇特定分類，則按分類篩選
  if (selectedCategory.value) {
    result = result.filter(store => {
      const { main, sub } = unifiedStore.parseCategoryString(store.category)
      if (main !== selectedCategory.value) return false
      // 若有選擇型態，只顯示該型態（子分類）的店家
      if (selectedType.value) return sub === selectedType.value
      return true
    })
  }

  // 關鍵字搜尋
  if (searchFilters.value.keyword) {
    const keyword = searchFilters.value.keyword.toLowerCase()
    result = result.filter(store =>
      store.name.toLowerCase().includes(keyword) ||
      (store.id && store.id.toString().includes(keyword))
    )
  }

  // 狀態篩選
  if (searchFilters.value.status) {
    const status = searchFilters.value.status
    result = result.filter(store => {
      const storeStatus = storeStatusMap.value.get(store.id)
      if (status === 'enabled') {
        return storeStatus !== false
      } else if (status === 'disabled') {
        return storeStatus === false
      }
      return true
    })
  }

  return result
})

// 計算總頁數
const totalPages = computed(() => {
  return Math.ceil(filteredStores.value.length / pageSize.value)
})

// 當前頁的店家列表
const paginatedStores = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredStores.value.slice(start, end)
})

// 顯示的頁碼（最多顯示 5 個頁碼）
const displayedPages = computed(() => {
  const pages = []
  const maxDisplay = 5
  let startPage = Math.max(1, currentPage.value - Math.floor(maxDisplay / 2))
  let endPage = Math.min(totalPages.value, startPage + maxDisplay - 1)

  // 調整起始頁
  if (endPage - startPage < maxDisplay - 1) {
    startPage = Math.max(1, endPage - maxDisplay + 1)
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i)
  }

  return pages
})

// 切換分類狀態
function toggleCategoryStatus(categoryName) {
  const category = categoryList.value.find(c => c.name === categoryName)
  if (category) {
    category.enabled = !category.enabled
  }
}

// 刪除分類
function deleteCategory(categoryName) {
  if (confirm(`確定要刪除分類「${categoryName}」嗎？`)) {
    const index = categoryList.value.findIndex(c => c.name === categoryName)
    if (index !== -1) {
      categoryList.value.splice(index, 1)
      if (selectedCategory.value === categoryName) {
        selectedCategory.value = ''
      }
    }
  }
}

// 新增分類
function addCategory() {
  if (!newCategoryName.value.trim()) return

  // 檢查是否已存在
  if (categoryList.value.some(c => c.name === newCategoryName.value.trim())) {
    alert('此分類已存在！')
    return
  }

  categoryList.value.push({
    name: newCategoryName.value.trim(),
    enabled: true,
  })

  newCategoryName.value = ''
  showAddCategoryModal.value = false
}

// 打開新增型態彈窗（需已選分類）
function openAddTypeModal() {
  if (!selectedCategory.value) return
  newTypeName.value = ''
  showAddTypeModal.value = true
}

// 新增型態
function addType() {
  const name = newTypeName.value.trim()
  if (!name || !selectedCategory.value) return
  const list = unifiedStore.getSubcategoriesFromTree(selectedCategory.value) || []
  if (list.includes(name)) {
    alert('此型態已存在！')
    return
  }
  unifiedStore.addSubcategory(selectedCategory.value, name)
  newTypeName.value = ''
  showAddTypeModal.value = false
}

// 打開新增店家彈窗
function openAddStoreModal() {
  // 重置表單並自動填充當前選中的分類
  newStore.value = {
    name: '',
    category: selectedCategory.value || '',
    image: '',
    address: '',
    phone: '',
    description: ''
  }
  showAddStoreModal.value = true
}

// 新增店家
function addStore() {
  if (!newStore.value.name || !newStore.value.name.trim()) {
    alert('請輸入店家名稱')
    return
  }

  // 檢查是否已存在
  if (storesStore.stores.some(s => s.name === newStore.value.name.trim())) {
    alert('此店家已存在！')
    return
  }

  // 生成新的店家 ID（使用當前最大 ID + 1）
  const maxId = storesStore.stores.length > 0
    ? Math.max(...storesStore.stores.map(s => s.id || 0))
    : 0
  const newId = maxId + 1

  // 創建新店家（使用選中的分類，如果沒有則使用表單中的分類）
  const defaultCategory = newStore.value.category || selectedCategory.value || (categoryList.value.length > 0 ? categoryList.value[0].name : '')

  storesStore.stores.push({
    id: newId,
    name: newStore.value.name.trim(),
    image: newStore.value.image || 'https://via.placeholder.com/150',
    category: defaultCategory,
    rating: 0,
    distance: 0,
    coupon: '無優惠',
    address: newStore.value.address || '',
    phone: newStore.value.phone || '',
    description: newStore.value.description || ''
  })

  // 重置表單
  newStore.value = {
    name: '',
    category: '',
    image: '',
    address: '',
    phone: '',
    description: ''
  }
  showAddStoreModal.value = false
}

// 打開編輯店家彈窗
function openEditStoreModal(store) {
  // 解析分類，提取主分類（如果是 "美食 > 連鎖餐廳" 格式，提取 "美食"）
  let category = store.category || ''
  if (category) {
    const { main } = unifiedStore.parseCategoryString(category)
    category = main || category
  }

  editingStore.value = {
    id: store.id,
    name: store.name || '',
    category: category, // 使用主分類
    image: store.image || '',
    address: store.address || '',
    phone: store.phone || '',
    description: store.description || ''
  }
  showEditStoreModal.value = true
}

// 儲存店家編輯
function saveStore() {
  if (!editingStore.value.name || !editingStore.value.name.trim()) {
    alert('請輸入店家名稱')
    return
  }

  const storeIndex = storesStore.stores.findIndex(s => s.id === editingStore.value.id)
  if (storeIndex === -1) {
    alert('找不到要編輯的店家')
    return
  }

  // 更新店家資料（保留原始評分、距離、優惠值）
  storesStore.stores[storeIndex] = {
    ...storesStore.stores[storeIndex],
    name: editingStore.value.name.trim(),
    category: editingStore.value.category,
    image: editingStore.value.image || 'https://via.placeholder.com/150',
    // 保留原始值，不更新評分、距離、優惠
    address: editingStore.value.address || '',
    phone: editingStore.value.phone || '',
    description: editingStore.value.description || ''
  }

  showEditStoreModal.value = false
}

// 觸發文件輸入
function triggerFileInput(type) {
  if (type === 'new') {
    newFileInput.value?.click()
  } else {
    editFileInput.value?.click()
  }
}

// 處理文件上傳
function handleFileUpload(event, type) {
  const file = event.target.files?.[0]
  if (!file) return

  // 檢查文件類型
  if (!file.type.startsWith('image/')) {
    alert('請選擇圖片文件')
    return
  }

  // 檢查文件大小（限制 5MB）
  if (file.size > 5 * 1024 * 1024) {
    alert('圖片大小不能超過 5MB')
    return
  }

  // 使用 FileReader 讀取文件並轉換為 base64 或創建本地 URL
  const reader = new FileReader()
  reader.onload = (e) => {
    const imageUrl = e.target?.result
    if (type === 'new') {
      newStore.value.image = imageUrl
    } else {
      editingStore.value.image = imageUrl
    }
  }
  reader.readAsDataURL(file)

  // 重置文件輸入，以便可以再次選擇同一文件
  event.target.value = ''
}

// 刪除圖片
function removeImage(type) {
  if (type === 'new') {
    newStore.value.image = ''
  } else {
    editingStore.value.image = ''
  }
}

// 取得店家狀態
function getStoreStatus(storeId) {
  return storeStatusMap.value.get(storeId) ?? true
}

// 切換店家狀態
function toggleStoreStatus(storeId) {
  const currentStatus = getStoreStatus(storeId)
  storeStatusMap.value.set(storeId, !currentStatus)
}

// 刪除店家
function deleteStore(storeId) {
  const store = storesStore.stores.find(s => s.id === storeId)
  if (store && confirm(`確定要刪除店家「${store.name}」嗎？`)) {
    const index = storesStore.stores.findIndex(s => s.id === storeId)
    if (index !== -1) {
      storesStore.stores.splice(index, 1)
      // 如果刪除後當前頁沒有資料，返回上一頁
      if (paginatedStores.value.length === 0 && currentPage.value > 1) {
        currentPage.value--
      }
    }
  }
}

// 分頁控制
function prevPage() {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}

function nextPage() {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
  }
}

function goToPage(page) {
  currentPage.value = page
}
</script>
