import { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { Heart, Menu, Search, User, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export function Layout({ children }) {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  function submitSearch(event) {
    event.preventDefault()
    const query = new FormData(event.currentTarget).get('search')
    navigate(`/discover?q=${encodeURIComponent(query)}`); setOpen(false)
  }
  const links = <>
    <NavLink to="/discover">Discover</NavLink><NavLink to="/match">Find My Cafe</NavLink>
    <NavLink to="/city/kathmandu">Kathmandu</NavLink><NavLink to="/city/pokhara">Pokhara</NavLink>
  </>
  return <div className="app-shell">
    <header className="site-header">
      <Link className="brand" to="/" aria-label="CafeMatch home"><span>Cafe</span>Match<small>Nepal</small></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{links}</nav>
      <div className="header-actions">
        <Link className="icon-link" to="/favorites" aria-label="Favorites"><Heart size={20} /></Link>
        <Link className="profile-link" to={user ? '/profile' : '/login'}><User size={18} /><span>{user ? user.name.split(' ')[0] : 'Sign in'}</span></Link>
        {user?.role === 'admin' && <Link className="admin-link" to="/admin">Admin</Link>}
        <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
    </header>
    {open && <div className="mobile-menu">
      <form className="mobile-search" onSubmit={submitSearch}><Search size={18}/><input name="search" placeholder="Search cafes or places" /></form>
      <nav onClick={() => setOpen(false)}>{links}<NavLink to="/favorites">Favorites</NavLink>{user && <button onClick={logout}>Sign out</button>}</nav>
    </div>}
    <main>{children}</main>
    <footer className="site-footer">
      <div><Link className="brand footer-brand" to="/"><span>Cafe</span>Match</Link><p>Find your cafe in Nepal.</p></div>
      <nav><Link to="/discover">Discover</Link><Link to="/match">Find My Cafe</Link><Link to="/city/kathmandu">Kathmandu</Link><Link to="/city/pokhara">Pokhara</Link><Link to="/favorites">Favorites</Link><Link to="/about">About</Link></nav>
      <p className="copyright">© 2026 CafeMatch. Demo cafe profiles are locally authored.</p>
    </footer>
  </div>
}
