<template>
  <div class="flex h-full min-h-0 flex-col">
    <!-- Nav -->
    <nav :class="{ 'px-2': isCollapsed, 'px-3': !isCollapsed }" class="min-h-0 flex-1 overflow-y-auto py-4 transition-all duration-200">
      <div
        :class="{ 'opacity-0 h-0 overflow-hidden mt-0': isCollapsed }"
        class="mt-6 px-2 pb-2 text-[11px] font-black tracking-wide text-slate-400 transition-all duration-200"
      >
        管理
      </div>
      <ul class="space-y-1 text-sm font-bold">
        <li>
          <router-link
            class="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-orange-50"
            active-class="bg-orange-100 text-orange-600 hover:bg-orange-50"
            :to="{ name: 'home-banners' }"
          >
            <PhotoIcon :class="['h-5 w-5 shrink-0', isRouteActive('home-banners') ? 'text-orange-600' : '']" />
            <span
              :class="{ 'opacity-0 w-0 overflow-hidden': isCollapsed }"
              class="transition-all duration-200 whitespace-nowrap"
            >Banner（輪播管理）</span>
          </router-link>
        </li>

        <li>
          <router-link
            class="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-orange-50"
            active-class="bg-orange-100 text-orange-600 hover:bg-orange-50"
            :to="{ name: 'home-hot-themes' }"
          >
            <PaintBrushIcon :class="['h-5 w-5 shrink-0', isRouteActive('home-hot-themes') ? 'text-orange-600' : '']" />
            <span
              :class="{ 'opacity-0 w-0 overflow-hidden': isCollapsed }"
              class="transition-all duration-200 whitespace-nowrap"
            >Themes（主題管理）</span>
          </router-link>
        </li>

        <li>
          <router-link
            class="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-orange-50"
            active-class="bg-orange-100 text-orange-600 hover:bg-orange-50"
            :to="{ name: 'home-hot-brands' }"
          >
            <StarIcon :class="['h-5 w-5 shrink-0', isRouteActive('home-hot-brands') ? 'text-orange-600' : '']" />
            <span
              :class="{ 'opacity-0 w-0 overflow-hidden': isCollapsed }"
              class="transition-all duration-200 whitespace-nowrap"
            >Brands（品牌管理）</span>
          </router-link>
        </li>

        <li>
          <router-link
            class="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-orange-50"
            active-class="bg-orange-100 text-orange-600 hover:bg-orange-50"
            :to="{ name: 'home-hot-tickets' }"
          >
            <TicketIcon :class="['h-5 w-5 shrink-0', isRouteActive('home-hot-tickets') ? 'text-orange-600' : '']" />
            <span
              :class="{ 'opacity-0 w-0 overflow-hidden': isCollapsed }"
              class="transition-all duration-200 whitespace-nowrap"
            >Tickets（票券管理）</span>
          </router-link>
        </li>

        <li>
          <router-link
            class="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-orange-50"
            active-class="bg-orange-100 text-orange-600 hover:bg-orange-50"
            :to="{ name: 'home-hot-stores' }"
          >
            <BuildingStorefrontIcon :class="['h-5 w-5 shrink-0', isRouteActive('home-hot-stores') ? 'text-orange-600' : '']" />
            <span
              :class="{ 'opacity-0 w-0 overflow-hidden': isCollapsed }"
              class="transition-all duration-200 whitespace-nowrap"
            >Stores（店家管理）</span>
          </router-link>
        </li>

        <li>
          <router-link
            class="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-orange-50"
            active-class="bg-orange-100 text-orange-600 hover:bg-orange-50"
            :to="{ name: 'home-categories' }"
          >
            <Squares2X2Icon :class="['h-5 w-5 shrink-0', isRouteActive('home-categories') ? 'text-orange-600' : '']" />
            <span
              :class="{ 'opacity-0 w-0 overflow-hidden': isCollapsed }"
              class="transition-all duration-200 whitespace-nowrap"
            >Categories(分類管理)</span>
          </router-link>
        </li>

        <li>
          <router-link
            class="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-orange-50"
            active-class="bg-orange-100 text-orange-600 hover:bg-orange-50"
            :to="{ name: 'user-management' }"
          >
            <UserGroupIcon :class="['h-5 w-5 shrink-0', isRouteActive('user-management') ? 'text-orange-600' : '']" />
            <span
              :class="{ 'opacity-0 w-0 overflow-hidden': isCollapsed }"
              class="transition-all duration-200 whitespace-nowrap"
            >Users（會員管理）</span>
          </router-link>
        </li>
      </ul>

      <div
        :class="{ 'opacity-0 h-0 overflow-hidden mt-0': isCollapsed }"
        class="mt-6 px-2 pb-2 text-[11px] font-black tracking-wide text-slate-400 transition-all duration-200"
      >
        權限設定
      </div>
      <ul class="space-y-1 text-sm font-bold">
        <li>
          <router-link
            class="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-orange-50"
            active-class="bg-orange-100 text-orange-600 hover:bg-orange-50"
            :to="{ name: 'permission-management' }"
          >
            <ShieldCheckIcon :class="['h-5 w-5 shrink-0', isRouteActive('permission-management') ? 'text-orange-600' : '']" />
            <span
              :class="{ 'opacity-0 w-0 overflow-hidden': isCollapsed }"
              class="transition-all duration-200 whitespace-nowrap"
            >Permissions（權限管理）</span>
          </router-link>
        </li>
      </ul>

    </nav>

    <!-- Footer -->
    <div class="border-t border-slate-200 px-4 py-3">
      <div
        :class="{ 'opacity-0 h-0 overflow-hidden': isCollapsed }"
        class="text-xs font-bold text-slate-500 transition-all duration-200"
      >
        Collapsed View
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import {
  PhotoIcon,
  StarIcon,
  TicketIcon,
  PaintBrushIcon,
  BuildingStorefrontIcon,
  Squares2X2Icon,
  UserGroupIcon,
  ShieldCheckIcon,
} from '@heroicons/vue/24/outline'

const props = defineProps({
  collapsed: { type: Boolean, default: false },
  mode: { type: String, default: 'expanded', validator: (value) => ['expanded', 'hover'].includes(value) },
  hovered: { type: Boolean, default: false },
})

const route = useRoute()

// 計算是否應該收合
// 模式一（expanded）：永遠展開，collapsed 為 false
// 模式二（hover）：根據 hovered 狀態決定，未 hover 時收合
const isCollapsed = computed(() => {
  if (props.mode === 'expanded') {
    return false
  }
  // 模式二（hover）：未 hover 時收合
  return !props.hovered
})

// 檢查路由是否激活
const isRouteActive = (routeName) => {
  return route.name === routeName
}

defineOptions({
  name: 'SideBar',
})
</script>
