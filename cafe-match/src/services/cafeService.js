import { fallbackCafes } from '../data/fallbackCafes'

const API_KEY = import.meta.env.VITE_FOURSQUARE_API_KEY
const API_URL = 'https://places-api.foursquare.com/places/search'

function normalizePlace(item, fallback, city) {
  return {
    ...fallback,
    id: `api-${item.fsq_id}`,
    name: item.name || fallback.name,
    city,
    address: item.location?.formatted_address || fallback.address,
    neighborhood: item.location?.locality || item.location?.neighborhood?.[0] || fallback.neighborhood,
    latitude: item.geocodes?.main?.latitude || fallback.latitude,
    longitude: item.geocodes?.main?.longitude || fallback.longitude,
    rating: item.rating ? Number((item.rating / 2).toFixed(1)) : fallback.rating,
    website: item.website || fallback.website,
    categories: item.categories?.map((category) => category.name) || [],
  }
}

async function fetchCity(city, near) {
  const params = new URLSearchParams({ query: 'cafe coffee', near, limit: '20', fields: 'fsq_id,name,location,geocodes,rating,website,categories' })
  const response = await fetch(`${API_URL}?${params}`, {
    headers: {
      Authorization: API_KEY,
      Accept: 'application/json',
      'X-Places-Api-Version': '2025-06-17',
    },
  })
  if (!response.ok) throw new Error(`${city} Places API request failed`)
  const payload = await response.json()
  if (!payload.results?.length) throw new Error(`No ${city} cafe results`)
  const cityFallbacks = fallbackCafes.filter((cafe) => cafe.city === city || (city === 'Kathmandu' && cafe.city === 'Lalitpur'))
  return payload.results.map((item, index) => normalizePlace(item, cityFallbacks[index % cityFallbacks.length] || fallbackCafes[index % fallbackCafes.length], city))
}

export async function getCafes() {
  if (!API_KEY) return { cafes: fallbackCafes, source: 'demo' }

  try {
    const [kathmandu, pokhara] = await Promise.all([fetchCity('Kathmandu', 'Kathmandu, Nepal'), fetchCity('Pokhara', 'Pokhara, Nepal')])
    return { cafes: [...kathmandu, ...pokhara], source: 'api' }
  } catch {
    return { cafes: fallbackCafes, source: 'fallback' }
  }
}
