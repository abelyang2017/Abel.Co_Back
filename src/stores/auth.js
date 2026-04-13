import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { loadJson, saveJson } from '../utils/storage'

const STORAGE_KEY = 'mepb_admin_auth'

function getRolePermissions(role) {
  if (role === 'admin') return ['*']

  if (role === 'operator') {
    return [
      'users:read', 'users:write',
      'shops:read', 'shops:write',
      'products:read', 'products:write',
      'orders:read', 'orders:write',
      'coupons:read', 'coupons:write',
      'payments:read', 'payments:write',
      'recon:read', 'recon:write',
      'settings:read',
    ]
  }

  // viewer：只讀
  return [
    'users:read',
    'shops:read',
    'products:read',
    'orders:read',
    'coupons:read',
    'payments:read',
    'recon:read',
    'settings:read',
  ]
}

function normalizePermissionList(list) {
  return Array.isArray(list) ? list : []
}

export const useAuthStore = defineStore('auth', () => {
  const persisted = loadJson(STORAGE_KEY, null)

  const user = ref(persisted?.user ?? null) // { username, displayName, role }
  const permissions = ref(normalizePermissionList(persisted?.permissions ?? []))

  const isAuthed = computed(() => Boolean(user.value))
  const role = computed(() => user.value?.role ?? 'guest')

  function persist() {
    saveJson(STORAGE_KEY, {
      user: user.value,
      permissions: permissions.value,
    })
  }

  function login({ username, password }) {
    // demo：先用最小 mock 帳密；之後接後端登入再替換
    const u = String(username ?? '').trim()
    const p = String(password ?? '').trim()

    const ok =
      (u === 'admin' && p === 'admin') ||
      (u === 'operator' && p === 'operator') ||
      (u === 'viewer' && p === 'viewer')

    if (!ok) return false

    const r = u
    user.value = { username: u, displayName: u.toUpperCase(), role: r }
    permissions.value = getRolePermissions(r)
    persist()
    return true
  }

  function logout() {
    user.value = null
    permissions.value = []
    persist()
  }

  function hasPermission(permission) {
    if (!permission) return true
    if (!isAuthed.value) return false
    const list = permissions.value
    if (list.includes('*')) return true
    return list.includes(permission)
  }

  return {
    user,
    permissions,
    isAuthed,
    role,
    login,
    logout,
    hasPermission,
  }
})


