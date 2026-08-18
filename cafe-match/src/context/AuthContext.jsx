/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react'
import { readStorage, writeStorage, storageKeys } from '../services/storageService'

const AuthContext = createContext(null)
const demoUsers = [
  { id: 'demo-user', name: 'Demo Explorer', email: 'demo@cafematch.com', password: 'password123', role: 'user' },
  { id: 'demo-admin', name: 'CafeMatch Admin', email: 'admin@cafematch.com', password: 'admin123', role: 'admin' },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStorage(storageKeys.user, null))
  const users = () => readStorage(storageKeys.users, demoUsers)
  function login(email, password) {
    const match = users().find((item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password)
    if (!match) throw new Error('Email or password is incorrect.')
    const safe = { id: match.id, name: match.name, email: match.email, role: match.role }
    setUser(safe); writeStorage(storageKeys.user, safe); return safe
  }
  function register(data) {
    const current = users()
    if (current.some((item) => item.email.toLowerCase() === data.email.toLowerCase())) throw new Error('An account already uses this email.')
    const next = { ...data, id: `user-${Date.now()}`, role: 'user' }
    writeStorage(storageKeys.users, [...current, next]); login(data.email, data.password)
  }
  function logout() { setUser(null); localStorage.removeItem(storageKeys.user) }
  function updateProfile(changes) {
    const next = { ...user, ...changes }; setUser(next); writeStorage(storageKeys.user, next)
    writeStorage(storageKeys.users, users().map((item) => item.id === user.id ? { ...item, ...changes } : item))
  }
  return <AuthContext.Provider value={{ user, login, register, logout, updateProfile }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
