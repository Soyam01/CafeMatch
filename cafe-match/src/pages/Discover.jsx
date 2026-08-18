import { useEffect, useState } from 'react'
import { Filter, List, Map, Search, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { useCafes } from '../context/CafeContext'
import { CafeCard } from '../components/CafeCard'
import { FilterPanel, defaultFilters } from '../components/FilterPanel'
import { MapPanel } from '../components/MapPanel'
import { CafeSkeleton, EmptyState } from '../components/States'
import { filterCafes, sortCafes } from '../utils/filtering'

export default function Discover() {
  const { cafes, loading, source } = useCafes()
  const [params] = useSearchParams()
  const [filters, setFilters] = useState(() => ({ ...defaultFilters, query: params.get('q') || '', locations: params.get('city') ? [params.get('city')] : [] }))
  const [sort, setSort] = useState('recommended')
  const [selected, setSelected] = useState(null)
  const [drawer, setDrawer] = useState(false)
  const [mobileView, setMobileView] = useState('list')
  useEffect(() => { document.body.style.overflow = drawer ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [drawer])
  const results = sortCafes(filterCafes(cafes, filters), sort)
  return <div className="discover-page">
    <div className="discover-top"><div><p className="eyebrow">Cafe finder</p><h1>Discover your corner of Nepal.</h1></div><form className="discover-search" onSubmit={(event) => event.preventDefault()}><Search size={19}/><input value={filters.query} onChange={(event) => setFilters({...filters, query:event.target.value})} placeholder="Cafe, neighborhood, mood, facility" aria-label="Search cafe results"/>{filters.query && <button type="button" onClick={() => setFilters({...filters,query:''})}><X size={17}/></button>}</form></div>
    <div className="result-toolbar"><span><strong>{results.length}</strong> places found <small>{source !== 'api' ? 'Curated demo mode' : 'Live places + curated profiles'}</small></span><div className="view-switch"><button className={mobileView==='list'?'active':''} onClick={()=>setMobileView('list')}><List size={17}/> List</button><button className={mobileView==='map'?'active':''} onClick={()=>setMobileView('map')}><Map size={17}/> Map</button></div><button className="filter-trigger" onClick={()=>setDrawer(true)}><Filter size={17}/> Filters</button><label className="sort-select">Sort <select value={sort} onChange={(event)=>setSort(event.target.value)}><option value="recommended">Recommended</option><option value="rating">Highest rated</option><option value="reviewed">Most reviewed</option><option value="low">Lowest price</option><option value="high">Highest price</option><option value="nearest">Nearest</option><option value="popular">Popular</option></select></label></div>
    <div className={`discover-layout mobile-${mobileView}`}><div className="desktop-filters"><FilterPanel filters={filters} setFilters={setFilters}/></div><section className="results-list">{loading ? <CafeSkeleton count={5}/> : results.length ? results.map((cafe) => <CafeCard key={cafe.id} cafe={cafe} compact/>) : <EmptyState title="No cafes match every filter" text="Try removing one preference or broadening your location." action={<button className="button primary" onClick={()=>setFilters(defaultFilters)}>Reset filters</button>}/>}</section><aside className="discover-map"><MapPanel cafes={results} selected={selected} onSelect={setSelected}/></aside></div>
    {drawer && <div className="filter-overlay" onMouseDown={(event)=>event.target===event.currentTarget&&setDrawer(false)}><div className="filter-drawer"><button className="drawer-close" onClick={()=>setDrawer(false)} aria-label="Close filters"><X/></button><FilterPanel filters={filters} setFilters={setFilters} close={()=>setDrawer(false)}/></div></div>}
  </div>
}
