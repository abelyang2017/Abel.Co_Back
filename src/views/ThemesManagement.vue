<template>
  <div class="min-h-full">
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-slate-900 mb-2">主題管理</h1>
      <p class="text-slate-500 text-sm">管理前台「主題推薦」區塊：主題分類與所屬店家</p>
    </div>

    <!-- 兩欄式佈局 -->
    <div class="flex gap-6 flex-col lg:flex-row">
      <!-- 左欄：主題列表 -->
      <div class="flex-1 min-w-0 bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div class="px-4 py-3 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 class="text-lg font-semibold text-slate-800">主題分類</h2>
          <button
            type="button"
            @click="openThemeModal('add')"
            class="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            新增主題
          </button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-slate-50 border-b border-slate-200">
              <tr>
                <th class="px-2 py-3 text-left text-sm font-semibold text-slate-700 w-10"></th>
                <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">主題名稱</th>
                <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700">封面縮圖</th>
                <th class="px-4 py-3 text-right text-sm font-semibold text-slate-700">操作</th>
              </tr>
            </thead>
            <draggable
              v-model="themes"
              tag="tbody"
              item-key="id"
              handle=".theme-drag-handle"
              :animation="200"
              class="divide-y divide-slate-200"
              ghost-class="bg-slate-200/80"
              chosen-class="bg-blue-50/80"
            >
              <template #item="{ element: theme }">
                <tr
                  :class="[
                    'transition-colors cursor-pointer',
                    selectedThemeId === theme.id ? 'bg-blue-50' : 'hover:bg-slate-50'
                  ]"
                  @click="selectTheme(theme.id)"
                >
                  <td class="px-2 py-3 w-10" @click.stop>
                    <span
                      class="theme-drag-handle flex w-8 h-8 items-center justify-center rounded text-slate-400 hover:bg-slate-200 hover:text-slate-600 cursor-grab active:cursor-grabbing transition-colors"
                      aria-label="拖曳排序"
                    >
                      <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 6h2v2H8V6zm0 5h2v2H8v-2zm0 5h2v2H8v-2zm5-10h2v2h-2V6zm0 5h2v2h-2v-2zm0 5h2v2h-2v-2z" />
                      </svg>
                    </span>
                  </td>
                  <td class="px-4 py-3 font-medium text-slate-900">{{ theme.title }}</td>
                  <td class="px-4 py-3">
                    <div class="w-14 h-14 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center">
                      <img
                        v-if="theme.coverImg"
                        :src="theme.coverImg"
                        :alt="theme.title"
                        class="w-full h-full object-cover"
                      />
                      <span v-else class="text-slate-400 text-xs">無圖</span>
                    </div>
                  </td>
                  <td class="px-4 py-3 text-right" @click.stop>
                    <div class="flex items-center justify-end gap-1 flex-wrap">
                      <button
                        type="button"
                        @click="openThemeModal('edit', theme)"
                        class="px-2 py-1.5 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                      >
                        編輯
                      </button>
                      <button
                        type="button"
                        @click="confirmDeleteTheme(theme)"
                        class="px-2 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        刪除
                      </button>
                    </div>
                  </td>
                </tr>
              </template>
            </draggable>
          </table>
        </div>
      </div>

      <!-- 右欄：所選主題的店家列表 -->
      <div class="w-full lg:w-[420px] flex-shrink-0 bg-white rounded-lg border border-slate-200 overflow-hidden">
        <template v-if="selectedTheme">
          <div class="px-4 py-3 border-b border-slate-200 flex items-center justify-between bg-slate-50">
            <h2 class="text-lg font-semibold text-slate-800">{{ selectedTheme.title }} <span class="text-slate-500 font-normal text-sm">（最多 3 家）</span></h2>
            <button
              type="button"
              @click="selectedTheme.stores.length >= 3 ? openThemeStoresModal() : openStoreModal('add')"
              class="flex items-center gap-2 px-3 py-2 rounded-lg transition-colors text-sm"
              :class="selectedTheme.stores.length >= 3
                ? 'bg-slate-600 text-white hover:bg-slate-700'
                : 'bg-emerald-600 text-white hover:bg-emerald-700'"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path v-if="selectedTheme.stores.length < 3" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              {{ selectedTheme.stores.length >= 3 ? '主題店家' : '主題店家' }}
            </button>
          </div>
          <div class="p-4 space-y-3 max-h-[calc(100vh-280px)] overflow-y-auto">
            <div
              v-for="(store, index) in selectedTheme.stores"
              :key="store.id"
              class="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors group"
            >
              <!-- 排序 -->
              <div class="flex flex-col gap-0.5">
                <button
                  type="button"
                  :disabled="index === 0"
                  @click="moveStore(index, -1)"
                  class="p-1 rounded text-slate-400 hover:bg-slate-200 hover:text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  aria-label="上移"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
                  </svg>
                </button>
                <button
                  type="button"
                  :disabled="index === selectedTheme.stores.length - 1"
                  @click="moveStore(index, 1)"
                  class="p-1 rounded text-slate-400 hover:bg-slate-200 hover:text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  aria-label="下移"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
              <!-- 縮圖 -->
              <div class="w-14 h-14 rounded-lg overflow-hidden bg-slate-200 flex-shrink-0 flex items-center justify-center">
                <img
                  v-if="store.thumbImg"
                  :src="store.thumbImg"
                  :alt="store.name"
                  class="w-full h-full object-cover"
                />
                <span v-else class="text-slate-400 text-xs">無圖</span>
              </div>
              <!-- 資訊 -->
              <div class="flex-1 min-w-0">
                <div class="font-medium text-slate-900 truncate">{{ store.name }}</div>
                <div class="text-sm text-slate-500 truncate">{{ store.subCategory || '－' }}</div>
                <div class="flex items-center gap-2 mt-0.5 text-sm text-slate-600">
                  <span v-if="store.rating != null">★ {{ store.rating }}</span>
                  <span v-if="store.distance">· {{ store.distance }} km</span>
                </div>
              </div>
              <!-- 操作 -->
              <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  @click="openStoreModal('edit', store)"
                  class="p-2 text-slate-500 hover:bg-slate-200 hover:text-slate-700 rounded-lg transition-colors"
                  title="編輯"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  type="button"
                  @click="confirmDeleteStore(store)"
                  class="p-2 text-slate-500 hover:bg-red-100 hover:text-red-600 rounded-lg transition-colors"
                  title="刪除"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
            <p
              v-if="selectedTheme.stores.length === 0"
              class="text-center text-slate-500 py-8"
            >
              尚無店家，點擊「新增店家」加入
            </p>
          </div>
        </template>
        <div
          v-else
          class="p-8 text-center text-slate-500 bg-slate-50/50"
        >
          <p>請從左側選擇一個主題以管理店家</p>
        </div>
      </div>
    </div>

    <!-- 主題 Modal -->
    <Transition name="modal">
      <ThemeModal
        v-if="showThemeModal"
        :mode="themeModalMode"
        :theme="editingTheme"
        @close="showThemeModal = false"
        @submit="onThemeSubmit"
      />
    </Transition>

    <!-- 店家 Modal -->
    <Transition name="modal">
      <StoreModal
        v-if="showStoreModal"
        :mode="storeModalMode"
        :store="editingStore"
        @close="showStoreModal = false"
        @submit="onStoreSubmit"
      />
    </Transition>

    <!-- 主題店家彈窗（編輯店家時） -->
    <Transition name="modal">
      <ThemeStoresModal
        v-if="showThemeStoresModal && selectedTheme"
        :theme="selectedTheme"
        :available-stores="availableStoresForSearch"
        :category-options="categoryOptionsFromCategories"
        :max-stores="3"
        @close="showThemeStoresModal = false"
        @add="onThemeStoreAdd"
        @remove="onThemeStoreRemove"
      />
    </Transition>

    <!-- 刪除確認對話框：主題 -->
    <Transition name="modal">
      <div
        v-if="deleteConfirm.type === 'theme'"
        class="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
        @click.self="deleteConfirm = { type: null, theme: null, store: null }"
      >
        <div class="bg-white rounded-xl shadow-xl w-full max-w-sm p-6">
          <p class="text-slate-800 font-medium mb-2">確定要刪除此主題嗎？</p>
          <p class="text-sm text-slate-500 mb-4">主題「{{ deleteConfirm.theme?.title }}」及其店家關聯將一併移除。</p>
          <div class="flex justify-end gap-3">
            <button
              type="button"
              @click="deleteConfirm = { type: null, theme: null, store: null }"
              class="px-4 py-2 text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
            >
              取消
            </button>
            <button
              type="button"
              @click="doDeleteTheme"
              class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              確定刪除
            </button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- 刪除確認對話框：店家 -->
    <Transition name="modal">
      <div
        v-if="deleteConfirm.type === 'store'"
        class="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
        @click.self="deleteConfirm = { type: null, theme: null, store: null }"
      >
        <div class="bg-white rounded-xl shadow-xl w-full max-w-sm p-6">
          <p class="text-slate-800 font-medium mb-2">確定要將此店家移出主題嗎？</p>
          <p class="text-sm text-slate-500 mb-4">店家「{{ deleteConfirm.store?.name }}」將從本主題中移除。</p>
          <div class="flex justify-end gap-3">
            <button
              type="button"
              @click="deleteConfirm = { type: null, theme: null, store: null }"
              class="px-4 py-2 text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
            >
              取消
            </button>
            <button
              type="button"
              @click="doDeleteStore"
              class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              確定刪除
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import draggable from 'vuedraggable'
import { useStoresStore } from '@/stores/StoresStores'
import { useUnifiedDataStore } from '@/stores/UnifiedDataStore'
import ThemeModal from '@/components/ThemeModal.vue'
import StoreModal from '@/components/StoreModal.vue'
import ThemeStoresModal from '@/components/ThemeStoresModal.vue'

const storesStore = useStoresStore()
const unifiedStore = useUnifiedDataStore()

defineOptions({
  name: 'ThemesManagement',
})

// --- Mock 資料結構 ---
// Theme: { id, title, storeCount 由 stores.length 推算, coverImg, stores: Store[] }
// Store: { id, name, subCategory, rating, distance, thumbImg }

const nextThemeId = ref(10)
const nextStoreId = ref(100)

function getNextThemeId() {
  return String(nextThemeId.value++)
}
function getNextStoreId() {
  return String(nextStoreId.value++)
}

const themes = ref([
  {
    id: '1',
    title: '生活家居',
    coverImg: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400',
    stores: [
      { id: 's1', name: 'HOLA', subCategory: '生活家居 > 家居用品', rating: 4.5, distance: '1.2', thumbImg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=150' },
      { id: 's2', name: 'IKEA', subCategory: '生活家居 > 傢俱', rating: 4.8, distance: '2.5', thumbImg: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=150' },
      { id: 's3', name: 'Nitori', subCategory: '生活家居 > 收納', rating: 4.3, distance: '0.8', thumbImg: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=150' },
    ],
  },
  {
    id: '2',
    title: '休閒娛樂',
    coverImg: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400',
    stores: [
      { id: 's4', name: '威秀影城', subCategory: '休閒娛樂 > 電影', rating: 4.6, distance: '0.5', thumbImg: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=150' },
      { id: 's5', name: 'KTV 星聚點', subCategory: '休閒娛樂 > K歌', rating: 4.2, distance: '1.8', thumbImg: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=150' },
      { id: 's6', name: '湯姆熊', subCategory: '休閒娛樂 > 遊樂', rating: 4.0, distance: '2.0', thumbImg: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=150' },
    ],
  },
  {
    id: '3',
    title: '運動健身',
    coverImg: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400',
    stores: [
      { id: 's7', name: 'World Gym', subCategory: '運動健身 > 健身房', rating: 4.4, distance: '1.0', thumbImg: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=150' },
      { id: 's8', name: '健身工廠', subCategory: '運動健身 > 健身房', rating: 4.5, distance: '1.5', thumbImg: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=150' },
      { id: 's9', name: '迪卡儂', subCategory: '運動健身 > 用品', rating: 4.7, distance: '3.2', thumbImg: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=150' },
    ],
  },
  {
    id: '4',
    title: '美味甜點',
    coverImg: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400',
    stores: [
      { id: 's10', name: 'Lady M', subCategory: '美味甜點 > 蛋糕', rating: 4.9, distance: '0.3', thumbImg: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=150' },
      { id: 's11', name: '八月堂', subCategory: '美味甜點 > 可頌', rating: 4.6, distance: '1.1', thumbImg: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=150' },
      { id: 's12', name: '星巴克', subCategory: '美味甜點 > 咖啡輕食', rating: 4.3, distance: '0.6', thumbImg: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=150' },
    ],
  },
  {
    id: '5',
    title: '時尚服飾',
    coverImg: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400',
    stores: [
      { id: 's13', name: 'ZARA', subCategory: '時尚服飾 > 服裝', rating: 4.4, distance: '1.2', thumbImg: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=150' },
      { id: 's14', name: 'UNIQLO', subCategory: '時尚服飾 > 服裝', rating: 4.6, distance: '0.9', thumbImg: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=150' },
      { id: 's15', name: 'GU', subCategory: '時尚服飾 > 服裝', rating: 4.2, distance: '0.9', thumbImg: 'https://images.unsplash.com/photo-1558769132-cb1aeaed002a?w=150' },
    ],
  },
  {
    id: '6',
    title: '美食饗宴',
    coverImg: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
    stores: [
      { id: 's16', name: '鼎泰豐', subCategory: '美食饗宴 > 中式', rating: 4.8, distance: '0.4', thumbImg: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=150' },
      { id: 's17', name: '王品牛排', subCategory: '美食饗宴 > 西式', rating: 4.5, distance: '1.6', thumbImg: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=150' },
      { id: 's18', name: '海底撈', subCategory: '美食饗宴 > 火鍋', rating: 4.7, distance: '2.1', thumbImg: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=150' },
    ],
  },
])

const selectedThemeId = ref(null)
const selectedTheme = computed(() => themes.value.find((t) => t.id === selectedThemeId.value) ?? null)

function selectTheme(id) {
  selectedThemeId.value = id
}

// 供「主題店家」彈窗搜尋用的店家清單（與分類管理頁同源：StoresStores + UnifiedDataStore）
const availableStoresForSearch = computed(() => {
  const list = storesStore.stores?.value ?? storesStore.stores ?? []
  return list.map((s) => {
    const { main } = unifiedStore.parseCategoryString(s.category || '')
    return {
      id: s.id,
      name: s.name,
      subCategory: s.category || '',
      rating: s.rating ?? null,
      distance: s.distance != null ? String(s.distance) : '',
      thumbImg: s.image || '',
      status: s.status ?? 'listed',
      mainCategory: main || '',
    }
  })
})

// 分類選項（與分類管理頁同源：UnifiedDataStore 主分類）
const categoryOptionsFromCategories = computed(() => unifiedStore.mainCategories || [])

const showThemeStoresModal = ref(false)
function openThemeStoresModal() {
  showThemeStoresModal.value = true
}

function onThemeStoreAdd(store) {
  const theme = selectedTheme.value
  if (!theme || theme.stores.length >= 3) return
  if (theme.stores.some((s) => s.id === store.id)) return
  theme.stores.push({
    id: store.id,
    name: store.name,
    subCategory: store.subCategory ?? '',
    rating: store.rating,
    distance: store.distance ?? '',
    thumbImg: store.thumbImg ?? '',
  })
}

function onThemeStoreRemove(store) {
  const theme = selectedTheme.value
  if (!theme) return
  const i = theme.stores.findIndex((s) => s.id === store.id)
  if (i !== -1) theme.stores.splice(i, 1)
}

// --- 主題 Modal ---
const showThemeModal = ref(false)
const themeModalMode = ref('add')
const editingTheme = ref(null)

function openThemeModal(mode, theme = null) {
  themeModalMode.value = mode
  editingTheme.value = theme ? { ...theme } : null
  showThemeModal.value = true
}

function onThemeSubmit(payload) {
  if (themeModalMode.value === 'add') {
    themes.value.push({
      id: getNextThemeId(),
      title: payload.title,
      coverImg: payload.coverImg || '',
      stores: [],
    })
  } else {
    const t = themes.value.find((x) => x.id === payload.id)
    if (t) {
      t.title = payload.title
      t.coverImg = payload.coverImg || ''
    }
  }
  showThemeModal.value = false
}

// --- 店家 Modal（僅作用於當前選中主題）---
const showStoreModal = ref(false)
const storeModalMode = ref('add')
const editingStore = ref(null)

function openStoreModal(mode, store = null) {
  if (!selectedTheme.value && mode === 'add') return
  storeModalMode.value = mode
  editingStore.value = store ? { ...store } : null
  showStoreModal.value = true
}

function onStoreSubmit(payload) {
  const theme = selectedTheme.value
  if (!theme) {
    showStoreModal.value = false
    return
  }
  if (storeModalMode.value === 'add') {
    if (theme.stores.length >= 3) {
      showStoreModal.value = false
      return
    }
    theme.stores.push({
      id: getNextStoreId(),
      name: payload.name,
      subCategory: payload.subCategory || '',
      rating: payload.rating,
      distance: payload.distance || '',
      thumbImg: payload.thumbImg || '',
    })
  } else {
    const s = theme.stores.find((x) => x.id === payload.id)
    if (s) {
      s.name = payload.name
      s.subCategory = payload.subCategory || ''
      s.rating = payload.rating
      s.distance = payload.distance || ''
      s.thumbImg = payload.thumbImg || ''
    }
  }
  showStoreModal.value = false
}

// --- 店家排序（上移/下移）---
function moveStore(index, delta) {
  const theme = selectedTheme.value
  if (!theme) return
  const newIndex = index + delta
  if (newIndex < 0 || newIndex >= theme.stores.length) return
  const arr = [...theme.stores]
  const [removed] = arr.splice(index, 1)
  arr.splice(newIndex, 0, removed)
  theme.stores = arr
}

// --- 刪除確認與執行 ---
const deleteConfirm = ref({ type: null, theme: null, store: null })

function confirmDeleteTheme(theme) {
  deleteConfirm.value = { type: 'theme', theme, store: null }
}

function confirmDeleteStore(store) {
  deleteConfirm.value = { type: 'store', theme: null, store }
}

function doDeleteTheme() {
  const theme = deleteConfirm.value.theme
  if (theme) {
    const i = themes.value.findIndex((t) => t.id === theme.id)
    if (i !== -1) themes.value.splice(i, 1)
    if (selectedThemeId.value === theme.id) selectedThemeId.value = null
  }
  deleteConfirm.value = { type: null, theme: null, store: null }
}

function doDeleteStore() {
  const store = deleteConfirm.value.store
  const theme = selectedTheme.value
  if (store && theme) {
    const i = theme.stores.findIndex((s) => s.id === store.id)
    if (i !== -1) theme.stores.splice(i, 1)
  }
  deleteConfirm.value = { type: null, theme: null, store: null }
}
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
