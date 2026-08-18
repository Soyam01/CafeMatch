/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'
import { readStorage, writeStorage, storageKeys } from '../services/storageService'

const FavoritesContext = createContext(null)
export function FavoritesProvider({ children }) {
  const { user } = useAuth()
  const [allFavorites, setAllFavorites] = useState(() => readStorage(storageKeys.favorites, {}))
  const favorites = user ? allFavorites[user.id] || [] : []
  useEffect(() => { writeStorage(storageKeys.favorites, allFavorites) }, [allFavorites])
  function toggleFavorite(id) {
    if (!user) return false
    setAllFavorites((current) => ({ ...current, [user.id]: (current[user.id] || []).includes(id) ? current[user.id].filter((item) => item !== id) : [...(current[user.id] || []), id] }))
    return true
  }
  return <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>{children}</FavoritesContext.Provider>
}
export const useFavorites = () => useContext(FavoritesContext)
