<template>
  <div class="flex h-screen flex-col overflow-hidden bg-slate-100 text-slate-900">
    <!-- Header (full width) -->
    <AppHeader
      :show-sidebar-toggle="true"
      :sidebar-mode="sidebarMode"
      @toggle-sidebar="mobileSidebarOpen = true"
      @toggle-sidebar-collapse="sidebarCollapsed = !sidebarCollapsed"
      @toggle-sidebar-mode="toggleSidebarMode"
    />

    <!-- Body (height = 100vh - header) -->
    <div class="flex min-h-0 flex-1 min-w-0">
      <!-- Desktop sidebar (starts under header, hence 'shorter') -->
      <aside
        :class="desktopSidebarWidth"
        class="hidden shrink-0 border-r border-slate-200 bg-white lg:block transition-all duration-200 overflow-hidden"
        aria-label="Sidebar"
        @mouseenter="handleSidebarMouseEnter"
        @mouseleave="handleSidebarMouseLeave"
      >
        <div class="h-full overflow-y-auto">
          <SideBar
            :collapsed="sidebarCollapsed"
            :mode="sidebarMode"
            :hovered="sidebarHovered"
          />
        </div>
      </aside>

      <!-- Mobile sidebar overlay (also starts under header) -->
      <div v-if="mobileSidebarOpen" class="lg:hidden">
        <div
          class="fixed inset-x-0 bottom-0 top-20 z-40 bg-slate-900/30"
          @click="mobileSidebarOpen = false"
        />
        <aside
          class="fixed bottom-0 left-0 top-20 z-50 w-72 border-r border-slate-200 bg-white shadow-xl"
          aria-label="Sidebar"
        >
          <div class="flex h-12 items-center justify-end border-b border-slate-200 px-3 shrink-0">
            <button
              type="button"
              class="rounded-md p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              @click="mobileSidebarOpen = false"
              aria-label="關閉側邊欄"
            >
              <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div class="h-[calc(100vh-5rem-3rem)] overflow-y-auto">
            <SideBar :collapsed="false" />
          </div>
        </aside>
      </div>

      <!-- Content scroll container -->
      <main class="min-w-0 flex-1 overflow-y-auto overflow-x-hidden">
        <div class="mx-auto w-full max-w-7xl p-4 lg:p-6">
          <div class="rounded-xl border border-slate-200 bg-white p-4 lg:p-6">
            <router-view />
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import AppHeader from '../components/AppHeader.vue'
import SideBar from '../components/SideBar.vue'

defineOptions({
  name: 'DefaultLayout',
})

// 移動端側邊欄開關狀態
const mobileSidebarOpen = ref(false)

// 桌面端側邊欄收合狀態
const sidebarCollapsed = ref(false)

// SideBar 模式：'expanded'（固定展開）或 'hover'（Hover 展開）
const sidebarMode = ref('expanded')

// SideBar hover 狀態（僅在 hover 模式下使用）
const sidebarHovered = ref(false)

// 計算桌面端 SideBar 寬度
const desktopSidebarWidth = computed(() => {
  if (sidebarMode.value === 'expanded') {
    // 模式一：固定展開，寬度固定為 w-72
    return 'w-72'
  }
  // 模式二：根據 hover 狀態決定寬度
  if (sidebarHovered.value) {
    return 'w-72'
  }
  return 'w-16'
})

// 切換 SideBar 模式
const toggleSidebarMode = () => {
  if (sidebarMode.value === 'expanded') {
    sidebarMode.value = 'hover'
    sidebarCollapsed.value = true
  } else {
    sidebarMode.value = 'expanded'
    sidebarCollapsed.value = false
    sidebarHovered.value = false
  }
}

// 處理 SideBar mouseenter 事件（僅在 hover 模式下）
const handleSidebarMouseEnter = () => {
  if (sidebarMode.value === 'hover') {
    sidebarHovered.value = true
    sidebarCollapsed.value = false
  }
}

// 處理 SideBar mouseleave 事件（僅在 hover 模式下）
const handleSidebarMouseLeave = () => {
  if (sidebarMode.value === 'hover') {
    sidebarHovered.value = false
    sidebarCollapsed.value = true
  }
}
</script>
