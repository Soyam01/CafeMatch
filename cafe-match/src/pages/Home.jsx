import { ArrowRight, Coffee, Compass, Laptop, Search, Sparkles, Trees } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { CafeCard } from '../components/CafeCard'
import { CafeSkeleton } from '../components/States'
import { useCafes } from '../context/CafeContext'

const categories = [
  ['Studying', 'Best for studying', Laptop], ['Quiet', 'Quiet corners', Coffee], ['Working', 'Work-friendly', Compass],
  ['Artistic', 'Art-led interiors', Sparkles], ['cheap', 'Under NPR 500', Coffee], ['Outdoor', 'Outdoor seating', Trees],
]

export default function Home() {
  const { cafes, loading } = useCafes()
  const navigate = useNavigate()
  function search(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    navigate(`/discover?q=${encodeURIComponent(form.get('q'))}&city=${form.get('city')}`)
  }
  const kathmandu = cafes.filter((cafe) => cafe.city !== 'Pokhara').slice(0, 4)
  const pokhara = cafes.filter((cafe) => cafe.city === 'Pokhara').slice(0, 3)
  return <>
    <section className="home-hero">
      <img className="hero-background" src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=2000&q=88" alt="Warm cafe interior with wooden tables" />
      <div className="hero-shade"></div>
      <div className="hero-content"><p className="eyebrow light">Kathmandu Valley · Pokhara</p><h1>Your next cafe should fit the day you have in mind.</h1><p>Discover Nepal's cafe culture by mood, budget, neighborhood and the details that matter.</p>
        <form className="hero-search" onSubmit={search}><Search size={20}/><input name="q" aria-label="Search cafes" placeholder="Try “quiet cafe in Jhamsikhel”"/><select name="city" aria-label="City"><option value="">All Nepal</option><option>Kathmandu</option><option>Pokhara</option></select><button>Find cafes</button></form>
        <Link className="text-link light-link" to="/match">Or find your personal match <ArrowRight size={16}/></Link>
      </div>
      <aside className="hero-note"><span>Editor's trail</span><strong>Workday coffee in Patan</strong><Link to="/discover?q=working%20patan">Explore the edit</Link></aside>
    </section>

    <section className="section discovery-categories"><div className="section-intro"><p className="eyebrow">Start with a feeling</p><h2>What does today call for?</h2></div><div className="category-list">{categories.map(([query,label,Icon]) => <Link key={label} to={`/discover?q=${query}`}><Icon size={21}/><span>{label}</span><ArrowRight size={16}/></Link>)}</div></section>

    <section className="section editorial-section"><div className="section-heading"><div><p className="eyebrow">City selection</p><h2>Trending around Kathmandu</h2></div><Link className="text-link" to="/city/kathmandu">See the Kathmandu guide <ArrowRight size={16}/></Link></div>{loading ? <CafeSkeleton count={4}/> : <div className="cafe-grid four">{kathmandu.map((cafe) => <CafeCard key={cafe.id} cafe={cafe}/>)}</div>}</section>

    <section className="pokhara-feature"><div className="feature-image"><img src="https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1600&q=85" alt="Pokhara mountains and lakeside landscape"/></div><div className="feature-copy"><p className="eyebrow light">The Pokhara edit</p><h2>Slow mornings, lake air, and a table with a view.</h2><p>From quiet corners around Damside to lively coffee rooms on Lakeside Road, find your pace in Pokhara.</p><Link className="button cream" to="/city/pokhara">Explore Pokhara <ArrowRight size={17}/></Link></div></section>

    <section className="section"><div className="section-heading"><div><p className="eyebrow">Lakeside shortlist</p><h2>Three places worth a stop</h2></div></div><div className="cafe-grid three">{pokhara.map((cafe) => <CafeCard key={cafe.id} cafe={cafe}/>)}</div></section>

    <section className="match-promo"><div><p className="eyebrow">CafeMatch recommendation</p><h2>Less scrolling. A closer match.</h2><p>Tell us where you are, what you are spending, and how the cafe needs to work for you. Our deterministic matching tool weighs every choice.</p><Link className="button primary" to="/match">Find my cafe <ArrowRight size={17}/></Link></div><div className="score-display"><span>92</span><small>% match</small><ul><li>Quiet atmosphere</li><li>Reliable Wi-Fi</li><li>Within your budget</li></ul></div></section>

    <section className="how-it-works"><p className="eyebrow">Designed for real cafe days</p><div><article><span>01</span><h3>Choose the occasion</h3><p>Study session, client call, slow breakfast, or a table for two.</p></article><article><span>02</span><h3>Compare what matters</h3><p>Prices in NPR, facilities, atmosphere, opening times, and location.</p></article><article><span>03</span><h3>Keep your shortlist</h3><p>Save favorite places and share what worked through local reviews.</p></article></div></section>
  </>
}
