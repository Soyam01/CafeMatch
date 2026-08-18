import { Heart, MapPin, Star, Wifi, PlugZap, Trees } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'
import { useAuth } from '../context/AuthContext'

export function CafeCard({ cafe, match, compact = false }) {
  const { favorites, toggleFavorite } = useFavorites()
  const { user } = useAuth()
  const navigate = useNavigate()
  const saved = favorites.includes(cafe.id)
  function favorite(event) {
    event.preventDefault()
    if (!user) navigate('/login', { state: { from: `/cafe/${cafe.id}` } })
    else toggleFavorite(cafe.id)
  }
  return <article className={`cafe-card ${compact ? 'compact' : ''}`}>
    <Link to={`/cafe/${cafe.id}`} className="card-image-wrap">
      <img src={cafe.images[0]} alt={`${cafe.name} cafe interior`} loading="lazy" onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80' }} />
      {match && <span className="match-badge">{match.score}% match</span>}
      <button className={`favorite-button ${saved ? 'saved' : ''}`} onClick={favorite} aria-label={saved ? 'Remove from favorites' : 'Save to favorites'}><Heart size={19} fill={saved ? 'currentColor' : 'none'} /></button>
    </Link>
    <div className="card-body">
      <div className="card-heading"><div><Link to={`/cafe/${cafe.id}`}><h3>{cafe.name}</h3></Link><p><MapPin size={14}/>{cafe.neighborhood}, {cafe.city}</p></div><span className="rating"><Star size={14} fill="currentColor"/> {cafe.rating}</span></div>
      <p className="card-description">{cafe.description.split('. ')[0]}.</p>
      <div className="card-meta"><strong>{cafe.priceRange}</strong><span>{cafe.distance} km away</span></div>
      <div className="tag-row">{cafe.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div>
      <div className="facility-icons" aria-label="Facilities">{cafe.wifi && <Wifi size={17}/>} {cafe.powerOutlets && <PlugZap size={17}/>} {cafe.outdoorSeating && <Trees size={17}/>}</div>
    </div>
  </article>
}
