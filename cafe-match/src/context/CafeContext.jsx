/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'
import { getCafes } from '../services/cafeService'
import { writeStorage, storageKeys } from '../services/storageService'

const CafeContext = createContext(null)

export function CafeProvider({ children }) {
  const [cafes, setCafes] = useState([])
  const [loading, setLoading] = useState(true)
  const [source, setSource] = useState('demo')
  useEffect(() => { getCafes().then((data) => { setCafes(data.cafes); setSource(data.source); setLoading(false) }) }, [])

  function persist(next) { setCafes(next); writeStorage(storageKeys.admin, { cafes: next }) }
  const addCafe = (cafe) => persist([...cafes, { ...cafe, id: cafe.id || `custom-${Date.now()}`, images: cafe.images?.length ? cafe.images : [cafes[0]?.images[0]], facilities: cafe.facilities || ['Wi-Fi'], aesthetics: cafe.aesthetics || ['Modern'], suitableFor: cafe.suitableFor || ['Coffee'] }])
  const updateCafe = (id, changes) => persist(cafes.map((cafe) => cafe.id === id ? { ...cafe, ...changes } : cafe))
  const deleteCafe = (id) => persist(cafes.filter((cafe) => cafe.id !== id))
  return <CafeContext.Provider value={{ cafes, loading, source, addCafe, updateCafe, deleteCafe }}>{children}</CafeContext.Provider>
}

export const useCafes = () => useContext(CafeContext)
