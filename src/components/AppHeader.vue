<template>
  <header class="sticky top-0 z-30 shrink-0 border-b border-slate-400 bg-white/90 backdrop-blur">
    <div class="flex h-20 w-full items-center gap-2 px-4 lg:px-6">
      <!-- Left -->
      <div class="flex min-w-0 items-center gap-4">
        <button
          type="button"
          :class="[
            sidebarMode === 'hover'
              ? 'rounded-full bg-slate-200 p-2 text-slate-700 hover:bg-slate-300'
              : 'rounded-md p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          ]"
          @click="$emit('toggle-sidebar-mode')"
          aria-label="切換側邊欄模式"
        >
          <!-- 固定模式：三條線一樣長 -->
          <Bars3Icon v-if="sidebarMode === 'expanded'" class="h-5 w-5" />
          <!-- Hover 模式：三條線不一樣長（第一和第三條較短，第二條較長） -->
          <svg
            v-else
            viewBox="0 0 24 24"
            class="h-5 w-5"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <!-- 第一條線（較短） -->
            <line x1="4" y1="6" x2="18" y2="6" />
            <!-- 第二條線（較長） -->
            <line x1="4" y1="12" x2="16" y2="12" />
            <!-- 第三條線（較短） -->
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        </button>

        <div class="min-w-0 ml-2">
          <div class="truncate text-5xl font-black tracking-tight">Abel.Co</div>
          <div class="truncate text-xs font-bold ml-1 text-slate-500">MyPay 後台</div>
        </div>
      </div>

      <!-- Center search -->
      <div class="flex min-w-0 flex-1 items-center justify-center">
        <div class="relative w-full max-w-xl">
          <span class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
            <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.3-4.3M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z" />
            </svg>
          </span>
          <input
            type="search"
            :placeholder="searchPlaceholder"
            class="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-10 pr-3 text-sm font-semibold text-slate-500 placeholder:text-slate-400 focus:border-slate-400 focus:bg-orange-100 focus:outline-none focus:ring-2 focus:ring-slate-200"
          />
        </div>
      </div>

      <!-- Right actions -->
      <div class="flex items-center gap-1">
        <button
          type="button"
          class="rounded-md p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          aria-label="主題"
        >
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.36 6.36-1.41-1.41M7.05 7.05 5.64 5.64m12.72 0-1.41 1.41M7.05 16.95l-1.41 1.41" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z" />
          </svg>
        </button>

        <button
          type="button"
          class="rounded-md p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          aria-label="通知"
        >
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h5" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 17a3 3 0 0 0 6 0" />
          </svg>
        </button>

        <button
          type="button"
          class="hidden rounded-md p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 sm:inline-flex"
          aria-label="應用程式"
        >
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 5h4v4H5V5zm10 0h4v4h-4V5zM5 15h4v4H5v-4zm10 0h4v4h-4v-4z" />
          </svg>
        </button>

        <div class="relative ml-2" ref="userMenuContainerRef">
          <button
            type="button"
            @click="toggleUserMenu"
            class="flex items-center gap-2 rounded-lg p-1 hover:bg-slate-100 transition-colors"
            aria-label="使用者選單"
          >
            <div class="hidden text-right sm:block">
              <div class="text-base font-extrabold">{{ authStore.user?.displayName || 'Admin' }}</div>
              <div class="text-sm font-semibold text-slate-500">{{ authStore.user?.role || '管理員' }}</div>
            </div>
            <div class="h-12 w-12 rounded-full bg-slate-900 text-white cursor-pointer">
              <div class="flex h-full w-full items-center justify-center text-base font-black">A</div>
            </div>
          </button>

          <!-- 下拉選單 -->
          <div
            v-if="showUserMenu"
            ref="userMenuRef"
            class="absolute right-0 top-full mt-2 w-48 rounded-lg border border-slate-200 bg-white shadow-lg z-50 overflow-hidden"
          >
            <button
              type="button"
              @click="handleProfile"
              class="flex w-full items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <UserIcon class="h-5 w-5 shrink-0 text-slate-600" />
              <span>個人資料</span>
            </button>
            <button
              type="button"
              @click="handleLogout"
              class="flex w-full items-center gap-3 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors border-t border-slate-200"
            >
              <ArrowRightOnRectangleIcon class="h-5 w-5 shrink-0 text-red-600" />
              <span>登出</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { Bars3Icon, UserIcon, ArrowRightOnRectangleIcon } from '@heroicons/vue/24/outline'

defineProps({
  showSidebarToggle: { type: Boolean, default: false },
  searchPlaceholder: { type: String, default: 'Search...' },
  sidebarMode: { type: String, default: 'expanded', validator: (value) => ['expanded', 'hover'].includes(value) },
})

defineEmits(['toggle-sidebar', 'toggle-sidebar-collapse', 'toggle-sidebar-mode'])

defineOptions({
  name: 'AppHeader',
})

const router = useRouter()
const authStore = useAuthStore()
const showUserMenu = ref(false)
const userMenuRef = ref(null)
const userMenuContainerRef = ref(null)

// 切換使用者選單
const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
}

// 關閉使用者選單
const closeUserMenu = () => {
  showUserMenu.value = false
}

// 點擊外部關閉選單
const handleClickOutside = (event) => {
  if (userMenuContainerRef.value && !userMenuContainerRef.value.contains(event.target)) {
    closeUserMenu()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

// 處理個人資料
const handleProfile = () => {
  closeUserMenu()
  // TODO: 導航到個人資料頁面
  console.log('前往個人資料')
}

// 處理登出
const handleLogout = () => {
  authStore.logout()
  closeUserMenu()
  // 登出後導航到首頁
  // TODO: 創建登入頁面後，改為重定向到登入頁
  router.push({ name: 'home-banners' })
}
</script>

