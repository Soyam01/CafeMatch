export const storageKeys = {
  user: 'cafematch_user', users: 'cafematch_users', favorites: 'cafematch_favorites',
  reviews: 'cafematch_reviews', preferences: 'cafematch_preferences', admin: 'cafematch_admin_data',
}

export function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

export function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
  return value
}
