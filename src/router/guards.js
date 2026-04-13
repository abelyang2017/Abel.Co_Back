import { useAuthStore } from '../stores/auth'

/**
 * 設置路由守衛
 * @param {import('vue-router').Router} router - Vue Router 實例
 * 
 * 注意：目前暫時跳過所有認證檢查，允許所有路由直接訪問
 * 待登入功能完成後，可取消註釋下方的認證邏輯
 */
export function setupRouterGuards(router) {
  router.beforeEach((to, from, next) => {
    // ========== 暫時跳過認證檢查 ==========
    // 直接允許所有路由通過
    return next()
    // ====================================

    // TODO: 以下為完整的認證邏輯，待登入功能完成後啟用
    /*
    const auth = useAuthStore()

    // 訪客專用頁面：已登入則重定向到首頁
    if (to.meta?.guestOnly) {
      if (auth.isAuthed) {
        return next({ name: 'home-banners' })
      }
      return next()
    }

    // 需要認證的頁面：未登入則重定向到登入頁
    if (to.meta?.requiresAuth) {
      if (!auth.isAuthed) {
        return next({
          name: 'admin-login',
          query: { redirect: to.fullPath },
        })
      }

      // 檢查權限
      const requiredPermission = to.meta?.permission
      if (requiredPermission && !auth.hasPermission(requiredPermission)) {
        return next({ name: 'admin-unauthorized' })
      }
    }

    // 允許通過
    return next()
    */
  })
}


