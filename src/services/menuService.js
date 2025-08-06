const STORAGE_KEY = 'menuItems'

export function loadMenuItems() {
  const json = localStorage.getItem(STORAGE_KEY)
  if (!json) return []
  try {
    return JSON.parse(json)
  } catch {
    return []
  }
}

export function saveMenuItems(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}