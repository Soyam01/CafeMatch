import { ExternalLink, MapPin } from 'lucide-react'

export function MapPanel({ cafes, selected, onSelect, single = false }) {
  const center = selected || cafes[0]
  const key = import.meta.env.VITE_GOOGLE_MAPS_API_KEY
  if (key && single && center) {
    return <iframe className="map-frame" title={`Map for ${center.name}`} loading="lazy" src={`https://www.google.com/maps/embed/v1/place?key=${key}&q=${center.latitude},${center.longitude}`} />
  }
  return <div className="map-fallback">
    <div className="map-grid" aria-hidden="true"></div>
    <div className="map-label"><span>Map preview</span><small>{key ? 'Interactive results' : 'Demo mode - map key not configured'}</small></div>
    {cafes.slice(0, single ? 1 : 12).map((cafe, index) => <button key={cafe.id} className={`map-marker marker-${index % 8} ${center?.id === cafe.id ? 'active' : ''}`} onClick={() => onSelect?.(cafe)} aria-label={`Select ${cafe.name}`}><MapPin size={center?.id === cafe.id ? 29 : 23} fill="currentColor"/><span>{index + 1}</span></button>)}
    {center && <div className="map-popover"><strong>{center.name}</strong><span>{center.neighborhood}</span><a href={`https://www.google.com/maps/search/?api=1&query=${center.latitude},${center.longitude}`} target="_blank" rel="noreferrer">Open map <ExternalLink size={13}/></a></div>}
  </div>
}
