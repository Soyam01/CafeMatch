import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Coffee } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

function AuthShell({ type }) {
  const { user, login, register } = useAuth(); const navigate=useNavigate(); const location=useLocation(); const [error,setError]=useState('')
  if(user) return <Navigate to={user.role==='admin'?'/admin':'/profile'} replace/>
  function submit(event){event.preventDefault();setError('');const data=Object.fromEntries(new FormData(event.currentTarget));try{if(type==='login')login(data.email,data.password);else register(data);navigate(location.state?.from||'/profile')}catch(issue){setError(issue.message)}}
  const loginPage=type==='login'
  return <div className="auth-page"><div className="auth-image"><img src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=85" alt="Cafe table and window"/><div><Coffee/><p>Good places become part of your routine.</p></div></div><section className="auth-form-wrap"><Link className="brand" to="/"><span>Cafe</span>Match</Link><p className="eyebrow">{loginPage?'Welcome back':'Create your collection'}</p><h1>{loginPage?'Your saved cafes are waiting.':'Start finding places that fit.'}</h1><p>{loginPage?'Sign in to see favorites, reviews, and preferences.':'Your account stays on this browser in demo mode.'}</p><form className="auth-form" onSubmit={submit}>{!loginPage&&<label>Full name<input name="name" required placeholder="Your name"/></label>}<label>Email address<input type="email" name="email" required placeholder="you@example.com" defaultValue={loginPage?'demo@cafematch.com':''}/></label><label>Password<input type="password" name="password" minLength="8" required placeholder="At least 8 characters" defaultValue={loginPage?'password123':''}/></label>{error&&<p className="form-error">{error}</p>}<button className="button primary">{loginPage?'Sign in':'Create account'} <ArrowRight size={17}/></button></form><div className="demo-credentials"><strong>Demo access</strong><span>User: demo@cafematch.com / password123</span><span>Admin: admin@cafematch.com / admin123</span><small>Authentication is simulated in localStorage and is not production security.</small></div><p className="auth-switch">{loginPage?'New to CafeMatch?':'Already have an account?'} <Link to={loginPage?'/register':'/login'}>{loginPage?'Create an account':'Sign in'}</Link></p></section></div>
}
export const Login=()=> <AuthShell type="login"/>
export const Register=()=> <AuthShell type="register"/>
