function searchable(cafe) {
  return [cafe.name, cafe.city, cafe.neighborhood, cafe.address, cafe.description, ...cafe.facilities, ...cafe.aesthetics, ...cafe.suitableFor].join(' ').toLowerCase()
}

export function filterCafes(cafes, filters) {
  const queryWords = filters.query.toLowerCase().split(/\s+/).filter((word) => !['in', 'a', 'the', 'cafe', 'cafes', 'near'].includes(word))
  const now = new Date().getHours()
  return cafes.filter((cafe) => {
    if (queryWords.length && !queryWords.every((word) => searchable(cafe).includes(word) || (word === 'cheap' && cafe.minPrice < 300))) return false
    if (filters.locations.length && !filters.locations.includes(cafe.city)) return false
    if (filters.budget && !(cafe.minPrice <= Number(filters.budget))) return false
    if (filters.atmospheres.length && !filters.atmospheres.some((item) => cafe.aesthetics.includes(item))) return false
    if (filters.bestFor.length && !filters.bestFor.some((item) => cafe.suitableFor.includes(item))) return false
    if (filters.facilities.length && !filters.facilities.every((item) => cafe.facilities.includes(item))) return false
    if (filters.rating && cafe.rating < Number(filters.rating)) return false
    if (filters.time === 'now' && !(now >= cafe.openHour && now < cafe.closeHour)) return false
    if (filters.time === 'early' && cafe.openHour > 7) return false
    if (filters.time === 'late' && cafe.closeHour < 22) return false
    return true
  })
}

export function sortCafes(cafes, sort) {
  const items = [...cafes]
  const rules = {
    rating: (a, b) => b.rating - a.rating,
    reviewed: (a, b) => b.reviewCount - a.reviewCount,
    low: (a, b) => a.minPrice - b.minPrice,
    high: (a, b) => b.maxPrice - a.maxPrice,
    nearest: (a, b) => a.distance - b.distance,
    popular: (a, b) => (b.rating * Math.log(b.reviewCount + 1)) - (a.rating * Math.log(a.reviewCount + 1)),
    recommended: (a, b) => (b.featured - a.featured) || (b.rating - a.rating),
  }
  return items.sort(rules[sort] || rules.recommended)
}
