/* eslint-disable react-refresh/only-export-components */
const groups = {
  locations: ['Kathmandu', 'Lalitpur', 'Bhaktapur', 'Pokhara'],
  atmospheres: ['Quiet', 'Social', 'Cozy', 'Minimal', 'Rustic', 'Modern', 'Artistic', 'Outdoor'],
  bestFor: ['Studying', 'Working', 'Dates', 'Friends', 'Photography', 'Coffee', 'Food', 'Relaxing'],
  facilities: ['Wi-Fi', 'Power outlets', 'Outdoor seating', 'Parking', 'Pet friendly', 'Air conditioning'],
}

export const defaultFilters = { query: '', locations: [], budget: '', atmospheres: [], bestFor: [], facilities: [], time: '', rating: '' }

export function FilterPanel({ filters, setFilters, close }) {
  function toggle(group, value) { setFilters((current) => ({ ...current, [group]: current[group].includes(value) ? current[group].filter((item) => item !== value) : [...current[group], value] })) }
  return <aside className="filters">
    <div className="filter-title"><h2>Refine your search</h2><button onClick={() => setFilters({ ...defaultFilters, query: filters.query })}>Clear all</button></div>
    <FilterGroup title="Location" items={groups.locations} selected={filters.locations} onChange={(v) => toggle('locations', v)} />
    <div className="filter-group"><h3>Budget</h3><label className="radio-row"><input type="radio" name="budget" checked={filters.budget === ''} onChange={() => setFilters({...filters, budget: ''})}/> Any budget</label>{[[300,'Under NPR 300'],[500,'NPR 300-500'],[800,'NPR 500-800'],[1200,'NPR 800+']].map(([value,label]) => <label className="radio-row" key={value}><input type="radio" name="budget" checked={filters.budget === String(value)} onChange={() => setFilters({...filters, budget: String(value)})}/> {label}</label>)}</div>
    <FilterGroup title="Atmosphere" items={groups.atmospheres} selected={filters.atmospheres} onChange={(v) => toggle('atmospheres', v)} chips />
    <FilterGroup title="Best for" items={groups.bestFor} selected={filters.bestFor} onChange={(v) => toggle('bestFor', v)} />
    <FilterGroup title="Facilities" items={groups.facilities} selected={filters.facilities} onChange={(v) => toggle('facilities', v)} />
    <div className="filter-group"><h3>Time</h3>{[['now','Open now'],['early','Open early'],['late','Open late']].map(([value,label]) => <label className="radio-row" key={value}><input type="radio" name="time" checked={filters.time === value} onChange={() => setFilters({...filters,time:value})}/>{label}</label>)}</div>
    <div className="filter-group"><h3>Rating</h3>{['4','4.5'].map((value) => <label className="radio-row" key={value}><input type="radio" name="rating" checked={filters.rating === value} onChange={() => setFilters({...filters,rating:value})}/>{value}+ stars</label>)}</div>
    {close && <button className="button primary apply-filters" onClick={close}>Show results</button>}
  </aside>
}

function FilterGroup({ title, items, selected, onChange, chips }) {
  return <div className={`filter-group ${chips ? 'filter-chips' : ''}`}><h3>{title}</h3><div>{items.map((item) => <label key={item}><input type="checkbox" checked={selected.includes(item)} onChange={() => onChange(item)}/><span>{item}</span></label>)}</div></div>
}
