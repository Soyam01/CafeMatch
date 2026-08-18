import { fallbackCafes } from '../data/fallbackCafes'
import { readStorage, storageKeys } from './storageService'

const API_KEY = import.meta.env.VITE_FOURSQUARE_API_KEY

export async function getCafes() {
  const adminData = readStorage(storageKeys.admin, null)
  if (adminData?.cafes?.length) return { cafes: adminData.cafes, source: 'local' }
  if (!API_KEY) return { cafes: fallbackCafes, source: 'demo' }

  try {
    const response = await fetch('https://api.foursquare.com/v3/places/search?query=cafe&near=Kathmandu,Nepal&limit=40', {
      headers: { Authorization: API_KEY, Accept: 'application/json' },
    })
    if (!response.ok) throw new Error('Places API unavailable')
    const payload = await response.json()
    if (!payload.results?.length) throw new Error('No API results')
    // API records are supplemented by the curated model so every product feature remains available.
    const normalized = payload.results.slice(0, 12).map((item, index) => ({
      ...fallbackCafes[index], id: `fs-${item.fsq_id}`, name: item.name,
      address: item.location?.formatted_address || fallbackCafes[index].address,
      latitude: item.geocodes?.main?.latitude || fallbackCafes[index].latitude,
      longitude: item.geocodes?.main?.longitude || fallbackCafes[index].longitude,
    }))
    return { cafes: [...normalized, ...fallbackCafes], source: 'api' }
  } catch {
    return { cafes: fallbackCafes, source: 'fallback' }
  }
}
