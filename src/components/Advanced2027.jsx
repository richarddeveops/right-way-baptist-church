import {useMemo,useState} from 'react'
import {CalendarPlus,CheckCircle2,Music,Play} from 'lucide-react'
import {mediaLinks} from '../data/churchData.js'

const timeZone='Africa/Lagos'
const habits=[{id:'word',name:'Daily Word & Prayer',cadence:'Daily'},{id:'school',name:'Sunday School',cadence:'Weekly'},{id:'midweek',name:'Mid-Week Service',cadence:'Weekly'},{id:'mercy',name:'Hour of Mercy',cadence:'Weekly'}]

function lagosDateKey(date=new Date()){
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date)
  return parts.find(part=>part.type==='year').value+'-'+parts.find(part=>part.type==='month').value+'-'+parts.find(part=>part.type==='day').value
}
function weekStart(key){
  const [year,month,day]=key.split('-').map(Number)
  const date=new Date(Date.UTC(year,month-1,day))
  date.setUTCDate(date.getUTCDate()-(date.getUTCDay()+6)%7)
  return date.toISOString().slice(0,10)
}
function readGrowth(){
  try{return JSON.parse(localStorage.getItem('rightway-growth-tracker')||'{}')}catch{return {}}
}
function downloadReminder(){
  const now=new Date(),parts=new Intl.DateTimeFormat('en-CA',{timeZone,year:'numeric',month:'2-digit'}).formatToParts(now),year=parts.find(part=>part.type==='year').value,month=parts.find(part=>part.type==='month').value
  const stamp=now.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')
  const escape=value=>String(value).replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;')
  let calendar='BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Right Way Baptist Church//Hour of Blessing//EN\r\nCALSCALE:GREGORIAN\r\n'
  for(let day=1;day<=3;day++){
    const date=year+month+String(day).padStart(2,'0')
    calendar+='BEGIN:VEVENT\r\nUID:hour-of-blessing-'+date+'@rightwaybaptistchurch\r\nDTSTAMP:'+stamp+'\r\nSUMMARY:'+escape('Monthly 1st–3rd Day Hour of Blessing')+'\r\nDTSTART:'+date+'T050000Z\r\nDTEND:'+date+'T060000Z\r\nRRULE:FREQ=MONTHLY;BYMONTHDAY='+day+'\r\nLOCATION:'+escape('Right Way Baptist Church, Papa Pakoyi Area, Idi-oro, Ogbomoso')+'\r\nDESCRIPTION:'+escape('Hour of Blessing · 6:00am–7:00am West Africa Time (Africa/Lagos).')+'\r\nEND:VEVENT\r\n'
  }
  calendar+='END:VCALENDAR'
  const url=URL.createObjectURL(new Blob([calendar],{type:'text/calendar;charset=utf-8'}))
  const anchor=document.createElement('a');anchor.href=url;anchor.download='right-way-hour-of-blessing.ics';anchor.click();URL.revokeObjectURL(url)
}

export function HourOfBlessingBanner(){
  const day=Number(lagosDateKey().slice(-2))
  if(day<1||day>3)return null
  return <aside className="hour-banner" aria-labelledby="hour-banner-title">
    <div><span className="hour-banner-kicker">MONTHLY PRAYER GATHERING</span><h2 id="hour-banner-title">1st–3rd Day Hour of Blessing</h2><p>Join us each month for focused prayer, worship and a fresh encounter with God.</p><strong>6:00am – 7:00am · Africa/Lagos</strong></div>
    <button type="button" className="hour-calendar" onClick={downloadReminder}><CalendarPlus size={15}/> Add monthly reminder</button>
  </aside>
}

export function GrowthTracker(){
  const today=lagosDateKey(),week=weekStart(today)
  const [store,setStore]=useState(readGrowth)
  const [open,setOpen]=useState(false)
  const current=store[today]||{}
  const weeklyDone=habits.slice(1).filter(habit=>Object.keys(store).some(key=>key>=week&&key<=today&&store[key]?.[habit.id])).length
  const done=(current.word?1:0)+weeklyDone
  const streak=useMemo(()=>{let count=0;const cursor=new Date(today+'T00:00:00Z');while(count<366){const key=cursor.toISOString().slice(0,10);if(!store[key]?.word)break;count++;cursor.setUTCDate(cursor.getUTCDate()-1)}return count},[store,today])
  const update=(habit,checked)=>{
    const next={...store}
    if(habit==='word'){next[today]={...(next[today]||{}),word:checked}}
    else if(checked){next[today]={...(next[today]||{}),[habit]:true}}
    else Object.keys(next).forEach(key=>{if(key>=week&&key<=today&&next[key]){const day={...next[key]};delete day[habit];next[key]=day}})
    setStore(next);localStorage.setItem('rightway-growth-tracker',JSON.stringify(next))
  }
  return <section className="section growth-section" aria-labelledby="growth-title">
    <div className="growth-heading"><div><p className="eyebrow">2 PETER 3:18 · GROW IN GRACE</p><h2 id="growth-title">2027 Growth Tracker</h2><p>Build a steady rhythm of growing in the grace and knowledge of our Lord.</p></div><button className="growth-toggle" type="button" aria-expanded={open} onClick={()=>setOpen(value=>!value)}>{open?'Close tracker':'Open tracker'} <span aria-hidden="true">{open?'−':'＋'}</span></button></div>
    {open&&<div className="growth-panel"><div className="growth-progress"><div><strong>{done} of 4 habits</strong><span className="growth-streak">{streak}-day Word & Prayer streak</span></div><div className="growth-track" role="progressbar" aria-valuenow={done} aria-valuemin="0" aria-valuemax="4" aria-label="Weekly growth habits"><span style={{width:(done/4*100)+'%'}}/></div></div><div className="growth-habits">{habits.map((habit,index)=>{
      const checked=index===0?Boolean(current.word):Object.keys(store).some(key=>key>=week&&key<=today&&store[key]?.[habit.id])
      return <label className={'growth-habit'+(checked?' is-done':'')} key={habit.id}><input type="checkbox" checked={checked} onChange={event=>update(habit.id,event.target.checked)}/><span><strong>{habit.name}</strong><small>{habit.cadence} · {index===0?'Check in today':'Complete once this week'}</small></span></label>
    })}</div><p className="growth-footnote">Your check-ins are stored only in this browser on this device.</p></div>}
  </section>
}

export function RecentMedia(){
  return <section className="section media-section" id="messages" aria-labelledby="media-title">
    <div className="section-intro"><div><p className="eyebrow">WORD · WORSHIP · WITNESS</p><h2 id="media-title">Recent Messages & Choir</h2></div><p>Listen again to the Word and celebrate the gift of worship. New recordings will appear here as they are published.</p></div>
    <div className="media-grid">{mediaLinks.map(item=><article className="media-card" key={item.id}><div className="media-art"><span className="media-play" aria-hidden="true"><Play size={20}/></span><small>{item.kind}</small></div><div className="media-copy"><small>{item.dateLabel}</small><h3>{item.title}</h3><p>{item.description}</p><div className="media-actions">{item.url?<a href={item.url} target="_blank" rel="noopener noreferrer"><Play size={14}/> Listen</a>:<button type="button" disabled title="Audio will be available when a recording is supplied"><Music size={14}/> Audio coming soon</button>}<button type="button" className="media-share" onClick={()=>window.open('https://wa.me/?text='+encodeURIComponent(item.title+' · '+item.description+' — Right Way Baptist Church (Mercy Land), Ogbomoso.'),'_blank','noopener,noreferrer')}>Share</button></div></div></article>)}</div>
  </section>
}
