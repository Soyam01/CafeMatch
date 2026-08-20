/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'
import { getCafes } from '../services/cafeService'

const CafeContext = createContext(null)

export function CafeProvider({ children }) {
  const [cafes, setCafes] = useState([])
  const [loading, setLoading] = useState(true)
  const [source, setSource] = useState('demo')
  useEffect(() => { getCafes().then((data) => { setCafes(data.cafes); setSource(data.source); setLoading(false) }) }, [])

  return <CafeContext.Provider value={{ cafes, loading, source }}>{children}</CafeContext.Provider>
}

export const useCafes = () => useContext(CafeContext)
