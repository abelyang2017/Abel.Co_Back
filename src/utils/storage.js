// 簡單的 localStorage JSON 存取工具（後台 mock 狀態用）
// 注意：這裡只做最小封裝，避免各 store 重複寫 try/catch

export function loadJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function saveJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // 忽略：例如使用者關閉 storage 權限或 quota 超限
  }
}


