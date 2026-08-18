import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useFavorites } from '../context/FavoritesContext'
import { useCafes } from '../context/CafeContext'
import { CafeCard } from '../components/CafeCard'
import { EmptyState } from '../components/States'

export default function Favorites(){const {favorites}=useFavorites();const {cafes}=useCafes();const saved=cafes.filter((cafe)=>favorites.includes(cafe.id));return <div className="page-width standard-page"><div className="page-heading"><p className="eyebrow">Your collection</p><h1>Saved cafes</h1><p>Keep a considered shortlist for workdays, weekends, and future trips.</p></div>{saved.length?<div className="cafe-grid three">{saved.map((cafe)=><CafeCard key={cafe.id} cafe={cafe}/>)}</div>:<EmptyState type="favorites" title="Your shortlist is still open" text="Save places from Discover and they will stay here on this browser." action={<Link className="button primary" to="/discover">Discover cafes <ArrowRight size={17}/></Link>}/>}</div>}
