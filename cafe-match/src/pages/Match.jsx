import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react'
import { useCafes } from '../context/CafeContext'
import { CafeCard } from '../components/CafeCard'
import { calculateMatch } from '../utils/matching'
import { writeStorage, storageKeys } from '../services/storageService'

const steps = [
  { key:'location', title:'Where should we look?', text:'Choose the city you want to explore.', options:['Kathmandu','Lalitpur','Bhaktapur','Pokhara'] },
  { key:'budget', title:'What feels comfortable?', text:'Set the maximum average spend per person.', options:[['300','Under NPR 300'],['500','Up to NPR 500'],['800','Up to NPR 800'],['1200','NPR 800+']] },
  { key:'purpose', title:'What are you doing?', text:'The reason for your visit changes the right recommendation.', options:['Studying','Working','Friends','Dates','Relaxing','Photography'] },
  { key:'atmosphere', title:'Choose the atmosphere.', text:'Pick the energy you want around you.', options:['Quiet','Cozy','Social','Minimal','Outdoor','Artistic'] },
  { key:'facilities', title:'What must be there?', text:'Select all the practical details that matter.', multi:true, options:['Wi-Fi','Power outlets','Outdoor seating','Parking','Pet friendly'] },
]

export default function Match() {
  const { cafes } = useCafes()
  const [step,setStep] = useState(0)
  const [done,setDone] = useState(false)
  const [preferences,setPreferences] = useState({location:'',budget:'',purpose:'',atmosphere:'',facilities:[]})
  const current=steps[step]
  function choose(value) {
    if(current.multi) setPreferences({...preferences,[current.key]:preferences[current.key].includes(value)?preferences[current.key].filter((item)=>item!==value):[...preferences[current.key],value]})
    else setPreferences({...preferences,[current.key]:value})
  }
  function next() {
    if(step===steps.length-1){writeStorage(storageKeys.preferences,preferences);setDone(true)} else setStep(step+1)
  }
  const matches = cafes.map((cafe)=>({cafe,match:calculateMatch(cafe,preferences)})).filter((item)=>item.cafe.city===preferences.location).sort((a,b)=>b.match.score-a.match.score).slice(0,6)
  if(done) return <div className="match-results page-width"><div className="match-result-header"><div><p className="eyebrow">Your recommendations</p><h1>Places that fit this day.</h1><p>Scores come from your choices, cafe attributes, and rating. They are deterministic, not AI-generated.</p></div><button className="button secondary" onClick={()=>{setDone(false);setStep(0)}}><RotateCcw size={16}/> Start again</button></div><div className="match-lead">{matches[0] && <><div className="big-score"><strong>{matches[0].match.score}</strong><span>% match</span></div><div><h2>{matches[0].cafe.name}</h2><ul>{matches[0].match.reasons.map((reason)=><li key={reason}><Check size={16}/>{reason}</li>)}</ul></div></>}</div><div className="cafe-grid three">{matches.map(({cafe,match})=><CafeCard key={cafe.id} cafe={cafe} match={match}/>)}</div></div>
  const selected=preferences[current.key]
  const allowed = current.multi || (Array.isArray(selected) ? selected.length : selected)
  return <div className="match-page"><div className="match-aside"><p className="eyebrow light">Find My Cafe</p><h1>A cafe chosen around your actual plans.</h1><p>Five quick choices. One considered shortlist.</p><ol>{steps.map((item,index)=><li className={index<=step?'active':''} key={item.key}><span>{index<step?<Check size={14}/>:index+1}</span>{item.title}</li>)}</ol></div><section className="match-step"><div className="step-progress"><span style={{width:`${((step+1)/steps.length)*100}%`}}></span></div><p className="step-count">Question {step+1} of {steps.length}</p><h2>{current.title}</h2><p>{current.text}</p><div className="option-grid">{current.options.map((option)=>{const value=Array.isArray(option)?option[0]:option; const label=Array.isArray(option)?option[1]:option; const active=current.multi?selected.includes(value):selected===value; return <button className={active?'selected':''} key={value} onClick={()=>choose(value)}><span>{label}</span>{active&&<Check size={18}/>}</button>})}</div><div className="step-actions">{step>0&&<button className="button ghost" onClick={()=>setStep(step-1)}><ArrowLeft size={17}/> Back</button>}<button className="button primary" disabled={!allowed} onClick={next}>{step===steps.length-1?'Show my matches':'Continue'} <ArrowRight size={17}/></button></div></section></div>
}
