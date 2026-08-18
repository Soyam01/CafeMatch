import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { CafeSkeleton } from './components/States'
import { AuthProvider } from './context/AuthContext'
import { CafeProvider } from './context/CafeContext'
import { FavoritesProvider } from './context/FavoritesContext'
import './App.css'

const Home=lazy(()=>import('./pages/Home'))
const Discover=lazy(()=>import('./pages/Discover'))
const Match=lazy(()=>import('./pages/Match'))
const CafeDetails=lazy(()=>import('./pages/CafeDetails'))
const Favorites=lazy(()=>import('./pages/Favorites'))
const Profile=lazy(()=>import('./pages/Profile'))
const Admin=lazy(()=>import('./pages/Admin'))
const CityPage=lazy(()=>import('./pages/CityPage'))
const About=lazy(()=>import('./pages/About'))
const Login=lazy(()=>import('./pages/AuthPages').then((module)=>({default:module.Login})))
const Register=lazy(()=>import('./pages/AuthPages').then((module)=>({default:module.Register})))

function App(){return <BrowserRouter><AuthProvider><CafeProvider><FavoritesProvider><Layout><Suspense fallback={<div className="route-loader page-width"><CafeSkeleton count={3}/></div>}><Routes><Route path="/" element={<Home/>}/><Route path="/discover" element={<Discover/>}/><Route path="/match" element={<Match/>}/><Route path="/cafe/:id" element={<CafeDetails/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route path="/favorites" element={<ProtectedRoute><Favorites/></ProtectedRoute>}/><Route path="/profile" element={<ProtectedRoute><Profile/></ProtectedRoute>}/><Route path="/admin" element={<ProtectedRoute admin><Admin/></ProtectedRoute>}/><Route path="/city/kathmandu" element={<CityPage city="kathmandu"/>}/><Route path="/city/pokhara" element={<CityPage city="pokhara"/>}/><Route path="/about" element={<About/>}/><Route path="*" element={<div className="page-width empty-state"><h1>Page not found</h1><a className="button primary" href="/">Return home</a></div>}/></Routes></Suspense></Layout></FavoritesProvider></CafeProvider></AuthProvider></BrowserRouter>}
export default App
