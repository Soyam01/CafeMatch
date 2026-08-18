import { Coffee, SearchX } from 'lucide-react'
export function CafeSkeleton({ count = 3 }) { return <div className="skeleton-grid">{Array.from({length: count}).map((_,i) => <div className="skeleton-card" key={i}><span/><div><i/><i/><i/></div></div>)}</div> }
export function EmptyState({ type = 'search', title, text, action }) { const Icon = type === 'search' ? SearchX : Coffee; return <div className="empty-state"><Icon size={38}/><h2>{title}</h2><p>{text}</p>{action}</div> }
