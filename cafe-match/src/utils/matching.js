export function calculateMatch(cafe, preferences) {
  let score = 0
  const reasons = []
  const locationMatch = cafe.city === preferences.location
  if (locationMatch) { score += 20; reasons.push(`Located in ${preferences.location}`) }
  if (cafe.minPrice <= Number(preferences.budget)) { score += 25; reasons.push('Matches your budget') }
  if (cafe.suitableFor.includes(preferences.purpose)) { score += 25; reasons.push(`Well suited to ${preferences.purpose.toLowerCase()}`) }
  if (cafe.aesthetics.includes(preferences.atmosphere)) { score += 20; reasons.push(`${preferences.atmosphere} atmosphere`) }
  const facilities = preferences.facilities || []
  if (facilities.length) {
    const matching = facilities.filter((item) => cafe.facilities.includes(item))
    score += (matching.length / facilities.length) * 10
    matching.forEach((item) => reasons.push(`Has ${item.toLowerCase()}`))
  } else score += (cafe.rating / 5) * 10
  return { score: Math.min(100, Math.round(score)), reasons: reasons.slice(0, 5) }
}
