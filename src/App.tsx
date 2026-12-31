import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const paths = {
  logo:'M3 15l6-6 4 4 8-8M15 5h6v6M3 20h18', dashboard:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z', leads:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4m-3-12a4 4 0 0 1 0 8M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z', pipeline:'M3 4h18v16H3zM9 4v16M15 4v16M6 8v3m6-3v6m6-6v4', clients:'M4 21V5h12v16M16 10h4v11M2 21h20M8 9h.01M12 9h.01M8 13h.01M12 13h.01M8 17h.01M12 17h.01', tasks:'M9 4H5v17h14V4h-4M9 3h6v4H9zM8 14l3 3 5-6', analytics:'M3 3v18h18M8 16v-4m5 4V7m5 9v-7', settings:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM10 2h4l1 3 3 1 3 2-1 4 1 4-3 2-3 1-1 3h-4l-1-3-3-1-3-2 1-4-1-4 3-2 3-1z', help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9 9a3 3 0 0 1 6 0c0 2-3 2.5-3 5m0 3h.01', search:'m21 21-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z', bell:'M18 8a6 6 0 0 0-12 0c0 8-3 8-3 10h18c0-2-3-2-3-10m-8 13a2 2 0 0 0 4 0', chevron:'m6 9 6 6 6-6', plus:'M12 4v16M4 12h16', calendar:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18', arrow:'M4 12h16m-6-6 6 6-6 6', trend:'m3 17 7-7 4 4 7-8m-5 0h5v5', target:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-4 0a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-4 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z', clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2', dollar:'M12 2v20M17 6H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H6', menu:'M3 6h18M3 12h18M3 18h18', close:'m6 6 12 12M6 18 18 6', mail:'M3 5h18v14H3zM3 6l9 7 9-7', check:'m5 12 4 4L19 6', edit:'m4 16 12-12 4 4L8 20H4zM14 6l4 4', trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7', phone:'M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c0 2-2 2-3 2C10 20 4 14 3 6c0-1 0-3 2-3Z', note:'M4 3h16v13l-5 5H4zM15 21v-5h5M8 8h8m-8 4h8', bolt:'m13 2-9 12h7l-1 8 10-12h-8z',
}
type IconName = keyof typeof paths
function Icon({name,size=19}:{name:IconName;size?:number}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0"><path d={paths[name]}/></svg>
}
const stages = ['New','Contacted','Qualified','Proposal Sent','Converted','Lost'] as const
type Stage = typeof stages[number]
const sources = ['Website','LinkedIn','Referral','Advertisement']
const team = ['Alex Morgan','Sarah Chen','Marcus Lee','Emily Carter']
const engagement = ['Active','New','Inactive']
const priorities = ['High','Medium','Low']
const tones:Record<string,string> = {
  New:'bg-blue-50 text-blue-800', Contacted:'bg-violet-50 text-violet-800', Qualified:'bg-orange-50 text-orange-800', 'Proposal Sent':'bg-amber-50 text-amber-900', Converted:'bg-emerald-50 text-emerald-800', Lost:'bg-red-50 text-red-800', Active:'bg-emerald-50 text-emerald-800', Inactive:'bg-slate-100 text-slate-700', High:'bg-red-50 text-red-800', Medium:'bg-orange-50 text-orange-800', Low:'bg-emerald-50 text-emerald-800',
}
const stageColors = ['#377af4','#8055eb','#e98232','#e6ac25','#26a87a','#e75063']
const palette = ['bg-violet-100 text-violet-800','bg-blue-100 text-blue-800','bg-emerald-100 text-emerald-800','bg-orange-100 text-orange-800','bg-pink-100 text-pink-800']
const now = new Date()
const dateKey = (d:Date) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
const day = (offset:number) => dateKey(new Date(now.getFullYear(),now.getMonth(),now.getDate()+offset))
const today = day(0)
const fmt = (s:string) => s ? new Date(`${s}T12:00:00`).toLocaleDateString('en-US',{month:'short',day:'numeric'}) : 'Not set'
const money = (n:number) => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n)
const uid = () => crypto.randomUUID()
const initials = (s:string) => s.trim().split(/\s+/).slice(0,2).map(w=>w[0]?.toUpperCase()).join('')
type Lead = {id:string; name:string; company:string; email:string; phone:string; source:string; owner:string; status:Stage; date:string; value:number; contact:string; follow:string}
type Client = {id:string; company:string; name:string; email:string; phone:string; category:string; project:string; value:number; owner:string; status:string; progress:number; date:string}
type Task = {id:string; title:string; owner:string; related:string; date:string; priority:string; done:boolean; reminder:boolean}
type Activity = {id:string; title:string; detail:string; date:string; icon:IconName; client?:string}
const people = [
  ['Olivia Rhye','Layers Studio'],['Phoenix Baker','Catalog'],['Lana Steiner','Sisyphus Labs'],['Demi Wilkinson','Circooles'],['Candice Wu','Quotient'],['Natali Craig','Hourglass'],['Drew Cano','Command+R'],['Orlando Diggs','Northstar'],['Andi Lane','Capsule'],['Kate Morrison','Evergreen'],['Leo Park','Beacon Digital'],['Maya Patel','Feather Inc.'],
]
const contactInfo = (name:string,i:number) => ({email:`${name.toLowerCase().replace(/\s+/g,'.')}@example.com`,phone:`(415) 555-${String(100+i).padStart(4,'0')}`})
const makeLead = (name:string,company:string,i:number,date:string,status:Stage,value:number):Lead => ({id:`l${i}`,name,company,...contactInfo(name,i),source:sources[i%4],owner:team[i%4],status,date,value,contact:date,follow:day(i%7+1)})
const months = Array.from({length:6},(_,i)=>new Date(now.getFullYear(),now.getMonth()-5+i,1))
const leadSeed = [
  ...people.map(([name,company],i)=>makeLead(name,company,i,day(0),stages[[0,2,1,3,4,0,2,1,3,4,5,0][i]], [5200,12500,8400,18000,28600,4100,7200,9600,11200,19800,8400,6300][i])),
  ...[12,18,16,23,28,25].flatMap((count,m)=>Array.from({length:count},(_,i)=>{
    const date = dateKey(new Date(months[m].getFullYear(),months[m].getMonth(),m===5 ? 1 : 2+i%24))
    const n=m*30+i+20
    return makeLead(`${['Robin','Taylor','Avery','Jordan','Morgan','Reese','Cameron'][i%7]} ${['Hayes','Chen','Rivera','Patel','Brooks','Kim','Fox','Reed'][(i+m)%8]}`,`${['Atlas','Form','Signal','Mosaic','Studio','Field'][m]} ${['Works','Group','Creative','Partners','Digital'][i%5]} ${i+1}`,n,date,i<([3,4,4,5,6,1][m])?'Converted':stages[[0,1,2,3,5][i%5]],m===5?4800:3200+m*620+i*120)
  })),
]
const clientSeed:Client[] = people.slice(0,9).map(([name,company],i)=>({id:`c${i}`,name,company,...contactInfo(name,i),category:['Design & Creative','SaaS','Technology','Marketing'][i%4],project:['In progress','Onboarding','Completed'][i%3],value:24000-i*1450,owner:team[i%4],status:i===3?'New':i===6?'Inactive':'Active',progress:[72,28,100][i%3],date:i<3?today:dateKey(months[(i-3)%5])}))
const taskSeed:Task[] = [
  {id:'t0',title:'Follow up with Layers Studio',owner:team[0],related:'Layers Studio',date:today,priority:'High',done:false,reminder:true},
  {id:'t1',title:'Send proposal to Circooles',owner:team[1],related:'Circooles',date:day(1),priority:'Medium',done:false,reminder:true},
  {id:'t2',title:'Onboarding call with Quotient',owner:team[2],related:'Quotient',date:day(3),priority:'Low',done:false,reminder:true},
  {id:'t3',title:'Review discovery notes',owner:team[3],related:'Catalog',date:day(-2),priority:'Medium',done:false,reminder:true},
  {id:'t4',title:'Share campaign summary',owner:team[0],related:'Layers Studio',date:day(-3),priority:'Low',done:true,reminder:false},
]
const activitySeed:Activity[] = [
  {id:'a0',title:'New lead added',detail:'Olivia Rhye · Layers Studio',icon:'leads',date:today,client:'c0'},
  {id:'a1',title:'Deal marked as converted',detail:'Candice Wu · Quotient',icon:'target',date:today,client:'c4'},
  {id:'a2',title:'Proposal sent',detail:'Demi Wilkinson · Circooles',icon:'mail',date:day(-1),client:'c3'},
  {id:'a3',title:'Discovery meeting completed',detail:'Reviewed launch goals and creative direction.',icon:'calendar',date:day(-3),client:'c0'},
  {id:'a4',title:'Project brief shared',detail:'Sent the kickoff brief to Olivia for review.',icon:'mail',date:day(-5),client:'c0'},
  {id:'a5',title:'Project note',detail:'Client prefers a weekly progress update on Fridays.',icon:'note',date:day(-6),client:'c0'},
]
const nav = [['dashboard','Overview','dashboard'],['leads','Lead Management','leads'],['pipeline','Sales Pipeline','pipeline'],['clients','Clients','clients'],['tasks','Tasks & Follow-ups','tasks'],['analytics','Analytics','analytics']] as const
type Page = typeof nav[number][0] | 'profile'
type Popup = 'notifications'|'account'|'search'|null
type Modal = {kind:'lead'; item?:Lead; stage?:Stage}|{kind:'client'; item?:Client}|{kind:'task'; item?:Task; meeting?:Client}|{kind:'note'; client:Client}|{kind:'delete'; lead:Lead}|{kind:'settings'|'help'}
const card = 'rounded-[15px] border border-line bg-white shadow-[0_2px_4px_#25234b05]'
const control = 'min-h-11 rounded-lg border border-line bg-white px-3 text-sm text-ink'
const iconBtn = 'inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-violet-50 hover:text-brand'
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand px-4 font-semibold text-white shadow-[0_2px_3px_#6541dc32] hover:bg-[#5531c7]'
const secondary = `${control} inline-flex items-center justify-center gap-2 font-semibold hover:bg-canvas`
const link = 'inline-flex min-h-11 items-center gap-1.5 rounded-md font-semibold text-brand hover:underline'
function Avatar({name,index=0,large=false}:{name:string;index?:number;large?:boolean}) {
  return <span aria-hidden="true" className={`grid shrink-0 place-items-center font-bold ${large?'size-15 rounded-xl text-xl':'size-9 rounded-full text-xs'} ${palette[index%palette.length]}`}>{initials(name)}</span>
}
function Badge({value}:{value:string}) {
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${tones[value]??'bg-slate-100 text-slate-700'}`}><span className="size-1.5 rounded-full bg-current"/>{value}</span>
}
function Section({title,hint,action,children}:{title:string;hint?:string;action?:ReactNode;children:ReactNode}) {
  return <section className={`${card} min-w-0`}><div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1 px-5 pt-5 sm:px-6"><div><h2 className="text-[17px] font-bold tracking-[-.025em]">{title}</h2>{hint&&<p className="mt-1 text-muted">{hint}</p>}</div>{action}</div>{children}</section>
}
function Empty({children='No matching records.'}:{children?:ReactNode}) {
  return <p className="px-5 py-9 text-center text-muted">{children}</p>
}
function SearchBox({value,onChange,placeholder}:{value:string;onChange:(s:string)=>void;placeholder:string}) {
  return <label className={`${control} flex min-w-0 items-center gap-2 text-muted`}><Icon name="search" size={17}/><input aria-label={placeholder} placeholder={placeholder} value={value} onChange={e=>onChange(e.target.value)} className="w-full min-w-0 rounded-sm text-ink outline-none placeholder:text-muted focus-visible:outline-brand"/></label>
}
function Filter({label,value,onChange,options}:{label:string;value:string;onChange:(s:string)=>void;options:readonly string[]}) {
  return <select className={`${control} max-w-full`} aria-label={label} value={value} onChange={e=>onChange(e.target.value)}><option value="">{label}</option>{options.map(o=><option key={o}>{o}</option>)}</select>
}
const monthLabel = (d:Date) => d.toLocaleDateString('en-US',{month:'short'})
const inMonth = (date:string,d:Date) => date.startsWith(dateKey(d).slice(0,7))
const sum = (items:{value:number}[]) => items.reduce((total,i)=>total+i.value,0)
const pct = (n:number,total:number) => total ? Math.round(n/total*100) : 0
function Chart({values,labels,bar=false,currency=false}:{values:number[];labels:string[];bar?:boolean;currency?:boolean}) {
  const id = useRef(`chart-${uid()}`).current
  const [active,setActive] = useState<number|null>(null)
  const step = Math.max(currency?5000:5,Math.ceil(Math.max(...values,1)/4/(currency?5000:5))*(currency?5000:5))
  const h=128, max=step*4
  const points=values.map((v,i)=>[values.length===1?250:22+i*456/(values.length-1),h-v/max*h])
  const curve=points.map(([x,y],i)=>i?`C ${(x+points[i-1][0])/2} ${points[i-1][1]}, ${(x+points[i-1][0])/2} ${y}, ${x} ${y}`:`M ${x} ${y}`).join(' ')
  const format = (n:number) => currency&&n>=1000?`$${n/1000}k`:currency?`$${n}`:`${n}`
  const selected = active!==null&&active<values.length?active:null
  return <div className="px-5 pt-4 pb-5 sm:px-6">
    <div className="relative flex h-[150px] gap-2">
      <div className="flex w-9 shrink-0 flex-col justify-between text-right text-xs text-muted">{[4,3,2,1,0].map(n=><span key={n}>{format(n*step)}</span>)}</div>
      <div className="relative my-2 flex-1">
        <div className="absolute inset-0 flex flex-col justify-between" aria-hidden="true">{[0,1,2,3,4].map(i=><div key={i} className="border-t border-dashed border-[#e4e4ee]"/>)}</div>
        {bar?<div className="absolute inset-0 flex items-end justify-around" aria-hidden="true">{values.map((v,i)=><div key={i} className={`w-[8%] min-w-2 max-w-11 rounded-t-md ${i===values.length-1||i===selected?'bg-brand':'bg-[#c4b2fb]'}`} style={{height:`${v/max*100}%`}}/>)}</div>:<svg className="absolute inset-0 size-full overflow-visible" viewBox={`0 0 500 ${h}`} preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id={id} x2="0" y2="1" x1="0" y1="0" gradientUnits="objectBoundingBox"><stop stopColor="#8055ef" stopOpacity=".24"/><stop offset="1" stopColor="#8055ef" stopOpacity=".025"/></linearGradient></defs><path d={`${curve} L ${points.at(-1)?.[0]} ${h} H ${points[0][0]} Z`} fill={`url(#${id})`}/><path d={curve} stroke="#7950eb" fill="none" strokeWidth="3" vectorEffect="non-scaling-stroke"/>{points.map(([x,y],i)=><ellipse key={i} cx={x} cy={y} rx={i===selected?6:4} ry={i===selected?5:3.5} fill="white" stroke="#7950eb" strokeWidth="2" vectorEffect="non-scaling-stroke"/>)}</svg>}
        <div className="absolute inset-0 flex">{values.map((v,i)=><button key={i} type="button" className="min-w-0 flex-1 rounded-sm" aria-label={`${labels[i]}: ${currency?money(v):v}`} onMouseEnter={()=>setActive(i)} onMouseLeave={()=>setActive(null)} onFocus={()=>setActive(i)} onBlur={()=>setActive(null)} onClick={()=>setActive(selected===i?null:i)}/>)}</div>
        {selected!==null&&<div className="pointer-events-none absolute right-1 top-[-14px] rounded-md bg-navy px-2 py-1 text-xs font-semibold text-white">{labels[selected]}: {currency?money(values[selected]):values[selected]}</div>}
      </div>
    </div>
    <div className={`ml-11 mt-1 flex text-xs font-medium text-muted ${bar?'justify-around':'justify-between px-[3%]'}`}>{labels.map((l,i)=><span key={i}>{l}</span>)}</div>
  </div>
}
function Donut({values,labels,colors,center,caption}:{values:number[];labels:string[];colors:string[];center:string;caption:string}) {
  const total=values.reduce((a,b)=>a+b,0)
  let offset=0
  const gradient=values.map((v,i)=>{const start=offset;offset+=total?v/total*100:0;return `${colors[i]} ${start}% ${offset}%`}).join(',')
  return <div className="flex flex-wrap items-center justify-center gap-6 p-6"><div aria-hidden="true" className="grid size-37 shrink-0 place-items-center rounded-full" style={{background:total?`conic-gradient(${gradient})`:'#e8e9f2'}}><div className="grid size-28 content-center justify-items-center rounded-full bg-white"><strong className="text-2xl tracking-tight">{center}</strong><span className="text-xs text-muted">{caption}</span></div></div><ul className="min-w-35 flex-1 space-y-3">{labels.map((label,i)=><li key={label} className="flex items-center gap-2"><i className="size-2.5 shrink-0 rounded-full" style={{background:colors[i]}}/><span className="flex-1 text-muted">{label}</span><span className="font-semibold">{values[i]}</span></li>)}</ul></div>
}
function LeadTable({items,edit,remove,compact=false}:{items:Lead[];edit:(l:Lead)=>void;remove:(l:Lead)=>void;compact?:boolean}) {
  return <div className="mt-3 overflow-x-auto"><table className="w-full text-left"><thead className="border-y border-line bg-[#fafafe] text-muted"><tr>{(compact?['Lead name','Company','Source','Status','']:['Lead name','Contact information','Source','Assigned to','Status','Date added','Actions']).map((s,i)=><th scope="col" key={i} className="whitespace-nowrap px-4 py-3 font-medium first:pl-5">{s||<span className="sr-only">Actions</span>}</th>)}</tr></thead><tbody className="divide-y divide-line">{items.map((l,i)=><tr key={l.id} className="hover:bg-[#fbfaff]"><td className="whitespace-nowrap py-2.5 pl-5 pr-3"><button onClick={()=>edit(l)} className="flex min-h-11 items-center gap-3 rounded-md text-left"><Avatar name={l.name} index={i}/><span><span className="block font-semibold">{l.name}</span>{!compact&&<span className="block text-muted">{l.company}</span>}</span></button></td>{compact?<td className="whitespace-nowrap px-4 py-3 text-muted">{l.company}</td>:<td className="whitespace-nowrap px-4 py-3"><span className="block">{l.email}</span><span className="text-muted">{l.phone}</span></td>}<td className="whitespace-nowrap px-4 py-3 text-muted">{l.source}</td>{!compact&&<td className="whitespace-nowrap px-4 py-3">{l.owner}</td>}<td className="px-4 py-3"><Badge value={l.status}/></td>{!compact&&<td className="whitespace-nowrap px-4 py-3 text-muted">{fmt(l.date)}</td>}<td className="pr-3"><div className="flex justify-end"><button className={iconBtn} aria-label={`Edit ${l.name}`} onClick={()=>edit(l)}><Icon name={compact?'arrow':'edit'} size={16}/></button>{!compact&&<button className={iconBtn} aria-label={`Delete ${l.name}`} onClick={()=>remove(l)}><Icon name="trash" size={16}/></button>}</div></td></tr>)}</tbody></table>{!items.length&&<Empty/>}</div>
}
function ActivityList({items}:{items:Activity[]}) {
  return items.length?<ul className="divide-y divide-line px-5 sm:px-6">{items.map((a,i)=><li key={a.id} className="flex items-start gap-3 py-3.5"><span className={`grid size-9 shrink-0 place-items-center rounded-lg ${palette[i%palette.length]}`}><Icon name={a.icon} size={17}/></span><div className="min-w-0 flex-1"><p className="font-semibold">{a.title}</p><p className="mt-0.5 break-words text-muted">{a.detail}</p></div><span className="shrink-0 self-start pt-0.5 text-sm text-muted">{a.date===today?'Today':fmt(a.date)}</span></li>)}</ul>:<Empty>No activity yet.</Empty>
}
function TaskList({items,toggle,edit,compact=false}:{items:Task[];toggle:(t:Task)=>void;edit:(t:Task)=>void;compact?:boolean}) {
  return items.length?<ul className="divide-y divide-line px-5 sm:px-6">{items.map(t=><li key={t.id} className="flex flex-wrap items-center gap-x-2 gap-y-1 py-2.5 sm:gap-x-3"><button onClick={()=>toggle(t)} className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-violet-50" aria-label={t.done?`Reopen ${t.title}`:`Mark ${t.title} completed`} aria-pressed={t.done}><span className={`grid size-[19px] place-items-center rounded-[5px] border ${t.done?'border-brand bg-brand text-white':'border-[#acafc4]'}`}>{t.done&&<Icon name="check" size={13}/>}</span></button><button onClick={()=>edit(t)} className="min-h-11 min-w-30 flex-1 rounded-md text-left"><span className={`block font-semibold ${t.done?'line-through text-muted':''}`}>{t.title}</span><span className="mt-0.5 block text-muted">{t.date===today?'Today':fmt(t.date)}{compact?'':` · ${t.related} · ${t.owner} · ${t.done?'Completed':t.date<today?'Overdue':'Open'}${t.reminder?' · Reminder on':''}`}</span></button><Badge value={t.priority}/></li>)}</ul>:<Empty>No tasks here.</Empty>
}
function Calendar({tasks,edit}:{tasks:Task[];edit:(t:Task)=>void}) {
  const [offset,setOffset]=useState(0)
  const [picked,setPicked]=useState(today)
  const month=new Date(now.getFullYear(),now.getMonth()+offset,1)
  const last=new Date(month.getFullYear(),month.getMonth()+1,0).getDate()
  return <div className="p-4 sm:p-6"><div className="mb-3 flex items-center justify-between"><button className={iconBtn} aria-label="Previous month" onClick={()=>setOffset(offset-1)}><span className="rotate-180"><Icon name="arrow"/></span></button><strong>{month.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</strong><button className={iconBtn} aria-label="Next month" onClick={()=>setOffset(offset+1)}><Icon name="arrow"/></button></div><div className="grid grid-cols-7 gap-1 text-center sm:gap-2">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=><span key={d} className="py-1 text-muted">{d}</span>)}{Array.from({length:month.getDay()},(_,i)=><div key={`gap${i}`}/>)}{Array.from({length:last},(_,i)=>{
    const date=dateKey(new Date(month.getFullYear(),month.getMonth(),i+1))
    const count=tasks.filter(t=>t.date===date).length
    return <button key={date} aria-pressed={date===picked} aria-label={`${fmt(date)}: ${count} tasks`} onClick={()=>setPicked(date)} className={`flex min-h-11 flex-col items-center justify-center rounded-lg border sm:min-h-14 ${date===picked?'border-brand bg-violet-50 font-bold text-brand':'border-line hover:bg-canvas'}`}><span>{i+1}</span>{count>0&&<span className="mt-1 size-1.5 rounded-full bg-brand"/>}</button>
  })}</div><div className="mt-5 rounded-lg border border-line p-3"><strong>{fmt(picked)}</strong>{tasks.filter(t=>t.date===picked).map(t=><button key={t.id} className={`${link} flex`} onClick={()=>edit(t)}>{t.title}</button>)}{!tasks.some(t=>t.date===picked)&&<p className="mt-1 text-muted">No tasks scheduled.</p>}</div></div>
}
function Dialog({modal,close,submit,clients,leads,username,reminders}:{modal:Modal;close:()=>void;submit:(e:FormEvent<HTMLFormElement>)=>void;clients:Client[];leads:Lead[];username:string;reminders:boolean}) {
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{const el=ref.current;el?.showModal();return ()=>el?.close()},[])
  const title = modal.kind==='lead'?(modal.item?'Edit lead':'Add new lead'):modal.kind==='client'?(modal.item?'Edit client profile':'Add new client'):modal.kind==='task'?(modal.meeting?'Schedule meeting':modal.item?'Edit task':'Add new task'):modal.kind==='note'?'Add a note':modal.kind==='delete'?'Delete lead?':modal.kind==='settings'?'Workspace settings':'About this workspace'
  const field=(label:string,name:string,value:string|number='',type='text',required=true)=><label className="flex min-w-0 flex-col gap-1.5 font-medium">{label}<input type={type} name={name} defaultValue={value} required={required} min={type==='number'?0:undefined} className={control}/></label>
  const select=(label:string,name:string,options:readonly string[],value?:string)=><label className="flex min-w-0 flex-col gap-1.5 font-medium">{label}<select name={name} className={control} defaultValue={value}>{options.map(o=><option key={o}>{o}</option>)}</select></label>
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={e=>{e.preventDefault();close()}} className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-auto rounded-2xl border border-line bg-white p-0 text-ink shadow-xl backdrop:bg-navy/60">
    <div className="flex items-center justify-between border-b border-line px-5 py-3 sm:px-6"><h2 id="dialog-title" className="text-xl font-bold">{title}</h2><button className={iconBtn} aria-label="Close dialog" onClick={close}><Icon name="close"/></button></div>
    <form onSubmit={submit} className="space-y-5 p-5 sm:p-6">
      {modal.kind==='lead'&&<div className="grid gap-4 sm:grid-cols-2">{field('Lead name','name',modal.item?.name)}{field('Company','company',modal.item?.company)}{field('Email','email',modal.item?.email,'email')}{field('Phone','phone',modal.item?.phone,'tel',false)}{select('Source','source',sources,modal.item?.source)}{select('Assigned to','owner',team,modal.item?.owner)}{select('Status','status',stages,modal.item?.status??modal.stage)}{field('Expected deal value ($)','value',modal.item?.value??0,'number')}{field('Last contact','contact',modal.item?.contact??'','date',false)}{field('Follow-up date','follow',modal.item?.follow??'','date',false)}</div>}
      {modal.kind==='client'&&<div className="grid gap-4 sm:grid-cols-2">{field('Company','company',modal.item?.company)}{field('Contact person','name',modal.item?.name)}{field('Email','email',modal.item?.email,'email')}{field('Phone','phone',modal.item?.phone,'tel',false)}{field('Business category','category',modal.item?.category)}{select('Project status','project',['Onboarding','In progress','Completed','On hold'],modal.item?.project)}{field('Contract value ($)','value',modal.item?.value??0,'number')}{select('Account manager','owner',team,modal.item?.owner)}{select('Engagement','status',engagement,modal.item?.status??'New')}<label className="flex flex-col gap-1.5 font-medium">Project progress (%)<input className={control} type="number" name="progress" min="0" max="100" defaultValue={modal.item?.progress??0} required/></label></div>}
      {modal.kind==='task'&&<div className="grid gap-4 sm:grid-cols-2">{field('Title','title',modal.item?.title??(modal.meeting?`Meeting with ${modal.meeting.company}`:''))}{select('Assigned to','owner',team,modal.item?.owner??modal.meeting?.owner)}{select('Related client or lead','related',['None',...new Set([...clients.map(c=>c.company),...leads.map(l=>l.company),...(modal.item?[modal.item.related]:[])])],modal.item?.related??modal.meeting?.company)}{field('Due date','date',modal.item?.date??today,'date')}{select('Priority','priority',priorities,modal.item?.priority??'Medium')}{select('Task status','done',['Open','Completed'],modal.item?.done?'Completed':'Open')}<label className="flex min-h-11 items-center gap-2"><input className="size-4 accent-brand" name="reminder" type="checkbox" defaultChecked={modal.item?.reminder??true}/> Show in reminders</label></div>}
      {modal.kind==='note'&&<label className="flex flex-col gap-2 font-medium">Note for {modal.client.company}<textarea required rows={4} name="note" className={`${control} py-2`}/></label>}
      {modal.kind==='delete'&&<p className="text-muted">{modal.lead.name} from {modal.lead.company} will be removed from the lead list and pipeline.</p>}
      {modal.kind==='settings'&&<div className="space-y-4">{field('Display name','username',username)}<label className="flex min-h-11 items-center gap-2"><input type="checkbox" name="reminders" defaultChecked={reminders} className="size-4 accent-brand"/> Show task reminders in notifications</label><p className="text-muted">These settings apply to this preview session only.</p></div>}
      {modal.kind==='help'&&<p className="text-muted">ClientFlow is a demo workspace. Try adding a lead, moving it through the pipeline, opening a client profile, or completing a task. Changes stay in this preview until you reload. Reminder notifications appear inside the app only.</p>}
      <div className="flex flex-wrap justify-end gap-2"><button type="button" className={secondary} onClick={close}>{modal.kind==='help'?'Close':'Cancel'}</button>{modal.kind!=='help'&&<button type="submit" className={modal.kind==='delete'?'min-h-11 rounded-lg bg-red-700 px-4 font-semibold text-white hover:bg-red-800':primary}>{modal.kind==='delete'?'Delete lead':modal.kind==='task'&&modal.meeting?'Schedule meeting':'Save changes'}</button>}</div>
    </form>
  </dialog>
}
function route():{page:Page;id:string} {
  const [p,id]=window.location.hash.slice(1).split('/')
  return {page:p==='profile'||nav.some(n=>n[0]===p)?p as Page:'dashboard',id:id||'c0'}
}
export default function App() {
  const [location,setLocation]=useState(route)
  const {page,id}=location
  const [leads,setLeads]=useState(leadSeed)
  const [clients,setClients]=useState(clientSeed)
  const [tasks,setTasks]=useState(taskSeed)
  const [activities,setActivities]=useState(activitySeed)
  const [popup,setPopup]=useState<Popup>(null)
  const [modal,setModal]=useState<Modal|null>(null)
  const [sidebar,setSidebar]=useState(false)
  const [search,setSearch]=useState('')
  const [query,setQuery]=useState('')
  const [status,setStatus]=useState('')
  const [source,setSource]=useState('')
  const [owner,setOwner]=useState('')
  const [period,setPeriod]=useState('6')
  const [taskView,setTaskView]=useState('list')
  const [taskGroup,setTaskGroup]=useState('')
  const [profileTab,setProfileTab]=useState('Activity')
  const [username,setUsername]=useState('Alex Morgan')
  const [reminders,setReminders]=useState(true)
  const [readNotices,setReadNotices]=useState(false)
  const [toast,setToast]=useState('')
  const [pageLimit,setPageLimit]=useState(15)
  const [drag,setDrag]=useState<Stage|null>(null)
  const searchRef=useRef<HTMLInputElement>(null)
  const headerRef=useRef<HTMLDivElement>(null)
  const heading=useRef<HTMLHeadingElement>(null)
  const focusOnRoute=useRef(false)
  useEffect(()=>{
    const handle=()=>{setLocation(route());setPopup(null);setSidebar(false);setQuery('');setStatus('');setSource('');setOwner('');setPageLimit(15);setTaskGroup('');setProfileTab('Activity');window.scrollTo(0,0)}
    window.addEventListener('hashchange',handle)
    return ()=>window.removeEventListener('hashchange',handle)
  },[])
  useEffect(()=>{if(focusOnRoute.current){heading.current?.focus();focusOnRoute.current=false}},[page,id])
  useEffect(()=>{
    const keys=(e:KeyboardEvent)=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!modal){e.preventDefault();searchRef.current?.focus()}if(e.key==='Escape'){setPopup(null);setSidebar(false)}}
    const outside=(e:PointerEvent)=>{if(!headerRef.current?.contains(e.target as Node))setPopup(null)}
    window.addEventListener('keydown',keys)
    window.addEventListener('pointerdown',outside)
    return ()=>{window.removeEventListener('keydown',keys);window.removeEventListener('pointerdown',outside)}
  },[modal])
  useEffect(()=>{if(!toast)return;const timer=window.setTimeout(()=>setToast(''),3300);return ()=>window.clearTimeout(timer)},[toast])
  const go=(p:Page,client?:string)=>{
    const hash=`#${p}${client?`/${client}`:''}`
    setSearch('');setPopup(null);setSidebar(false)
    if(window.location.hash!==hash){focusOnRoute.current=true;window.location.hash=hash}
  }
  const log=(title:string,detail:string,icon:IconName,client?:string)=>setActivities(a=>[{id:uid(),title,detail,icon,date:today,client},...a])
  const notify=(s:string)=>setToast(s)
  const editLead=(item:Lead)=>setModal({kind:'lead',item})
  const removeLead=(lead:Lead)=>setModal({kind:'delete',lead})
  const editTask=(item:Task)=>setModal({kind:'task',item})
  const toggleTask=(t:Task)=>{
    setTasks(prev=>prev.map(x=>x.id===t.id?{...x,done:!x.done}:x))
    log(t.done?'Task reopened':'Task completed',t.title,'tasks',clients.find(c=>c.company===t.related)?.id)
    notify(t.done?'Task reopened.':'Task completed.')
  }
  const moveLead=(leadId:string,next:Stage)=>{
    const l=leads.find(x=>x.id===leadId)
    if(!l||l.status===next)return
    setLeads(prev=>prev.map(x=>x.id===leadId?{...x,status:next}:x))
    log(`Lead moved to ${next}`,`${l.name} · ${l.company}`,'pipeline',clients.find(c=>c.company===l.company)?.id)
    notify(`Moved to ${next}.`)
  }
  const submit=(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    if(!modal)return
    const f=new FormData(e.currentTarget)
    const s=(k:string)=>String(f.get(k)??'').trim()
    if(modal.kind==='lead'){
      const item:Lead={id:modal.item?.id??uid(),date:modal.item?.date??today,name:s('name'),company:s('company'),email:s('email'),phone:s('phone'),source:s('source'),owner:s('owner'),status:s('status') as Stage,value:Number(s('value')),contact:s('contact'),follow:s('follow')}
      setLeads(prev=>modal.item?prev.map(l=>l.id===item.id?item:l):[item,...prev])
      log(modal.item?'Lead updated':'New lead added',`${item.name} · ${item.company}`,'leads',clients.find(c=>c.company===item.company)?.id)
      notify(modal.item?'Lead updated.':'Lead added.')
    }else if(modal.kind==='client'){
      const item:Client={id:modal.item?.id??uid(),date:modal.item?.date??today,company:s('company'),name:s('name'),email:s('email'),phone:s('phone'),category:s('category'),project:s('project'),value:Number(s('value')),owner:s('owner'),status:s('status'),progress:Number(s('progress'))}
      setClients(prev=>modal.item?prev.map(c=>c.id===item.id?item:c):[item,...prev])
      if(modal.item&&modal.item.company!==item.company){const previousName=modal.item.company;setTasks(prev=>prev.map(t=>t.related===previousName?{...t,related:item.company}:t))}
      log(modal.item?'Client profile updated':'New client added',item.company,'clients',item.id)
      notify(modal.item?'Client profile updated.':'Client added.')
    }else if(modal.kind==='task'){
      const item:Task={id:modal.item?.id??uid(),title:s('title'),owner:s('owner'),related:s('related'),date:s('date'),priority:s('priority'),done:s('done')==='Completed',reminder:f.has('reminder')}
      setTasks(prev=>modal.item?prev.map(t=>t.id===item.id?item:t):[item,...prev])
      setReadNotices(false)
      log(modal.meeting?'Meeting scheduled':modal.item?'Task updated':'Task added',`${item.title} · ${fmt(item.date)}`,modal.meeting?'calendar':'tasks',clients.find(c=>c.company===item.related)?.id)
      notify(modal.meeting?'Meeting added to tasks.':'Task saved.')
    }else if(modal.kind==='note'){
      if(!s('note'))return
      log('Project note',s('note'),'note',modal.client.id);notify('Note added.')
    }else if(modal.kind==='delete'){
      setLeads(prev=>prev.filter(l=>l.id!==modal.lead.id));log('Lead deleted',modal.lead.name,'trash');notify('Lead deleted.')
    }else if(modal.kind==='settings'){
      if(!s('username'))return
      setUsername(s('username'));setReminders(f.has('reminders'));notify('Settings saved.')
    }
    setModal(null)
  }
  const month=months[5]
  const lastMonth=months[4]
  const series=months.slice(-Number(period))
  const monthLeads=leads.filter(l=>inMonth(l.date,month))
  const prevLeads=leads.filter(l=>inMonth(l.date,lastMonth))
  const converted=leads.filter(l=>l.status==='Converted')
  const activeCount=clients.filter(c=>c.status==='Active').length
  const conversion=pct(converted.length,leads.length)
  const openTasks=tasks.filter(t=>!t.done)
  const soon=openTasks.filter(t=>t.date>=today).sort((a,b)=>a.date.localeCompare(b.date))
  const notices=reminders?openTasks.filter(t=>t.reminder&&t.date<=day(3)).sort((a,b)=>a.date.localeCompare(b.date)):[]
  const revenueSeries=series.map(m=>sum(converted.filter(l=>inMonth(l.date,m))))
  const leadSeries=series.map(m=>leads.filter(l=>inMonth(l.date,m)).length)
  const labels=series.map(monthLabel)
  const revenue=sum(monthLeads.filter(l=>l.status==='Converted'))
  const previousRevenue=sum(prevLeads.filter(l=>l.status==='Converted'))
  const change=previousRevenue?Math.round((revenue-previousRevenue)/previousRevenue*100):0
  const revenueTrend=previousRevenue?`${change>=0?'+':''}${change}%`:'No prior revenue'
  const matching=(text:string,q:string)=>text.toLowerCase().includes(q.trim().toLowerCase())
  const filteredLeads=leads.filter(l=>matching(`${l.name} ${l.company} ${l.email} ${l.phone}`,query)&&(!status||l.status===status)&&(!source||l.source===source)&&(!owner||l.owner===owner))
  const filteredClients=clients.filter(c=>matching(`${c.company} ${c.name} ${c.email} ${c.category}`,query)&&(!status||c.status===status)&&(!owner||c.owner===owner))
  const client=clients.find(c=>c.id===id)
  const globalResults=search.trim()?[
    ...clients.filter(c=>matching(`${c.name} ${c.company} ${c.email}`,search)).slice(0,4).map(c=>({key:c.id,title:c.company,caption:`Client · ${c.name}`,run:()=>go('profile',c.id)})),
    ...leads.filter(l=>matching(`${l.name} ${l.company} ${l.email}`,search)).slice(0,4).map(l=>({key:l.id,title:l.name,caption:`Lead · ${l.company}`,run:()=>{setPopup(null);setSearch('');editLead(l)}})),
    ...tasks.filter(t=>matching(`${t.title} ${t.related}`,search)).slice(0,3).map(t=>({key:t.id,title:t.title,caption:`Task · ${fmt(t.date)}`,run:()=>{setPopup(null);setSearch('');editTask(t)}})),
  ]:[]
  const title:Record<Page,string>={dashboard:'Dashboard Overview',leads:'Lead Management',pipeline:'Sales Pipeline',clients:'Client Management',profile:client?.company??'Client profile',tasks:'Tasks & Follow-ups',analytics:'Analytics & Reports'}
  const subtitle:Record<Page,string>={dashboard:`Welcome back, ${username.trim().split(/\s+/)[0]}. Here’s what’s happening with your business today.`,leads:'Track, organize, and build relationships with your prospects.',pipeline:'Move opportunities through each stage of your sales workflow.',clients:'Manage your accounts and keep client relationships moving.',profile:'Client profile and relationship history.',tasks:'Stay on top of next steps, deadlines, and reminders.',analytics:'Understand lead acquisition, conversions, and revenue performance.'}
  const periodControl=<label className={`${secondary} relative`}><Icon name="calendar" size={16}/><select aria-label="Reporting period" value={period} onChange={e=>setPeriod(e.target.value)} className="min-h-10 appearance-none rounded-sm pr-6 font-medium"><option value="6">Last 6 months</option><option value="3">Last 3 months</option></select><span className="pointer-events-none absolute right-3"><Icon name="chevron" size={15}/></span></label>
  const add=(label:string,action:()=>void)=><button className={primary} onClick={action}><Icon name="plus" size={17}/>{label}</button>
  const view=(label:string,action:()=>void)=><button className={link} onClick={action}>{label}<Icon name="arrow" size={15}/></button>
  const allTaskGroups=[
    {name:"Today's Tasks",items:tasks.filter(t=>!t.done&&t.date===today)},
    {name:'Upcoming Tasks',items:soon.filter(t=>t.date>today)},
    {name:'Overdue Tasks',items:openTasks.filter(t=>t.date<today)},
    {name:'Completed Tasks',items:tasks.filter(t=>t.done)},
  ]
  const profileActivities=activities.filter(a=>a.client===client?.id)
  return <div className="min-h-screen">
    {sidebar&&<div className="fixed inset-0 z-30 bg-navy/55 lg:hidden" onClick={()=>setSidebar(false)}/>}
    <aside id="workspace-sidebar" className={`${sidebar?'flex':'hidden'} fixed inset-y-0 left-0 z-40 w-[236px] flex-col overflow-y-auto bg-navy text-[#c8c8dd] lg:flex`} aria-label="Workspace sidebar">
      <div className="flex min-h-[77px] shrink-0 items-center justify-between gap-2 border-b border-white/10 px-5"><button className="flex min-h-11 min-w-0 items-center gap-3 rounded-lg text-left text-white" onClick={()=>go('dashboard')}><span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-[#7952ee] shadow-[0_2px_10px_#7952ee55]"><Icon name="logo" size={21}/></span><span className="whitespace-nowrap text-[17px] font-bold tracking-[-.045em]">ClientFlow <span className="font-medium text-[#c6b7ff]">CRM</span></span></button><button className="grid size-11 shrink-0 place-items-center rounded-md lg:hidden" onClick={()=>setSidebar(false)} aria-label="Close navigation"><Icon name="close"/></button></div>
      <div className="flex flex-1 flex-col px-3.5 pt-7"><p className="mb-2 px-3 text-xs font-semibold tracking-[.13em] text-[#a6a7c3]">WORKSPACE</p><nav className="space-y-1.5" aria-label="Main navigation">{nav.map(([key,label,icon])=>{const current=page===key||(page==='profile'&&key==='clients');return <button key={key} aria-current={current?'page':undefined} className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left font-medium ${current?'bg-[#6945dd] font-semibold text-white':'hover:bg-white/10 hover:text-white'}`} onClick={()=>go(key)}><Icon name={icon} size={18}/>{label}</button>})}</nav>
      <p className="mb-2 mt-9 px-3 text-xs font-semibold tracking-[.13em] text-[#a6a7c3]">PREFERENCES</p>{([['settings','Settings'],['help','Help & Support']] as const).map(([key,label])=><button key={key} className="mb-1 flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left font-medium hover:bg-white/10 hover:text-white" onClick={()=>{setModal({kind:key});setSidebar(false)}}><Icon name={key} size={18}/>{label}</button>)}
      <div className="mt-auto pt-8 pb-5"><div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.045] p-3"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#37305e] text-[#d9ccff]"><Icon name="bolt" size={18}/></span><div><p className="font-semibold text-white">Agency workspace</p><p className="mt-0.5 text-xs font-medium text-[#b7b8d0]">Demo workspace</p></div></div></div></div>
    </aside>
    <div className="min-w-0 lg:ml-[236px]">
      <header className="sticky top-0 z-20 border-b border-line bg-white">
        <div ref={headerRef} className="relative flex min-h-[70px] items-center gap-2 px-3 sm:gap-4 sm:px-7">
          <button className={`${iconBtn} lg:hidden`} aria-label="Open navigation" aria-controls="workspace-sidebar" aria-expanded={sidebar} onClick={()=>setSidebar(!sidebar)}><Icon name="menu"/></button>
          <form className="relative min-w-0 flex-1 sm:max-w-[340px]" role="search" onSubmit={e=>{e.preventDefault();globalResults[0]?.run()}}>
            <label className="flex min-h-11 items-center gap-2 rounded-lg border border-line bg-[#f8f8fc] px-3 text-muted"><Icon name="search" size={18}/><input ref={searchRef} aria-label="Search CRM" aria-expanded={popup==='search'&&!!search.trim()} value={search} onChange={e=>{setSearch(e.target.value);setPopup('search')}} onFocus={()=>setPopup('search')} placeholder="Search anything..." className="w-full min-w-0 rounded-sm text-ink outline-none placeholder:text-muted focus-visible:outline-brand"/><kbd className="hidden whitespace-nowrap rounded border border-line bg-white px-1.5 py-0.5 text-xs font-medium sm:inline">Ctrl K</kbd></label>
            {popup==='search'&&search.trim()&&<div className={`${card} absolute top-full left-0 z-30 mt-2 max-h-[60vh] w-[min(350px,calc(100vw-5rem))] overflow-auto p-1.5`}>{globalResults.map(r=><button type="button" key={r.key} onClick={r.run} className="block min-h-11 w-full rounded-lg px-3 py-2 text-left hover:bg-violet-50"><strong className="block">{r.title}</strong><span className="text-muted">{r.caption}</span></button>)}{!globalResults.length&&<Empty>No search results.</Empty>}</div>}
          </form>
          <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-3">
            <button className={`${iconBtn} relative`} aria-label="Notifications" aria-expanded={popup==='notifications'} onClick={()=>{setPopup(popup==='notifications'?null:'notifications');setReadNotices(true)}}><Icon name="bell" size={21}/>{notices.length>0&&!readNotices&&<i className="absolute top-2.5 right-2.5 size-2 rounded-full border border-white bg-[#7952ee]"/>}</button>
            <span className="hidden h-8 w-px bg-line sm:block"/>
            <button onClick={()=>setPopup(popup==='account'?null:'account')} className="flex min-h-11 items-center gap-2 rounded-lg p-1 hover:bg-canvas sm:gap-2.5" aria-label="Profile and settings" aria-expanded={popup==='account'}><Avatar name={username}/><span className="hidden text-left sm:block"><span className="block font-semibold">{username}</span><span className="block text-xs font-medium text-muted">Workspace admin</span></span><span className="hidden text-muted sm:block"><Icon name="chevron" size={15}/></span></button>
          </div>
          {popup==='account'&&<div className={`${card} absolute top-[calc(100%-2px)] right-3 z-30 w-54 p-2 sm:right-7`}><div className="px-3 py-2"><strong>{username}</strong><p className="text-muted">Demo account</p></div><button className={`${secondary} w-full`} onClick={()=>{setPopup(null);setModal({kind:'settings'})}}><Icon name="settings" size={17}/> Workspace settings</button></div>}
          {popup==='notifications'&&<div className={`${card} absolute top-[calc(100%-2px)] right-3 z-30 w-[min(330px,calc(100vw-1.5rem))] p-3 sm:right-7`}><h2 className="px-2 pt-1 text-base font-bold">Task reminders</h2><p className="px-2 pb-2 text-muted">Due within the next three days or overdue.</p>{notices.map(t=><button key={t.id} className="block min-h-11 w-full rounded-lg px-2 py-1.5 text-left hover:bg-violet-50" onClick={()=>{setPopup(null);editTask(t)}}><strong className="block">{t.title}</strong><span className="text-muted">{t.date<today?'Overdue · ':''}{fmt(t.date)}</span></button>)}{!notices.length&&<Empty>No reminders to show.</Empty>}</div>}
        </div>
      </header>
      <main className="mx-auto max-w-[1650px] space-y-5 px-4 pt-6 pb-10 sm:px-7 sm:pt-7 xl:px-8">
        {page==='profile'&&<button className={link} onClick={()=>go('clients')}><span className="rotate-180"><Icon name="arrow" size={16}/></span> All clients</button>}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><div className="mb-1.5 flex items-center gap-2 text-xs font-bold tracking-[.14em] text-brand"><span className="size-1.5 rounded-full bg-[#8259ee]"/>{page==='dashboard'?'WORKSPACE OVERVIEW':page==='analytics'?'PERFORMANCE':page==='profile'?'CLIENT PROFILE':'AGENCY WORKSPACE'}</div><h1 ref={heading} tabIndex={-1} className="text-[27px] leading-tight font-bold tracking-[-.045em] outline-none sm:text-[32px]">{title[page]}</h1><p className="mt-1.5 text-muted">{subtitle[page]}</p></div>
          <div className="flex flex-wrap items-center gap-2">{(page==='dashboard'||page==='analytics')&&periodControl}{(page==='dashboard'||page==='leads'||page==='pipeline')&&add(page==='pipeline'?'Add Lead':'Add New Lead',()=>setModal({kind:'lead'}))}{page==='clients'&&add('Add New Client',()=>setModal({kind:'client'}))}{page==='tasks'&&add('Add New Task',()=>setModal({kind:'task'}))}{page==='profile'&&client&&<button className={secondary} onClick={()=>setModal({kind:'client',item:client})}><Icon name="edit" size={16}/> Edit Profile</button>}</div>
        </div>
        {page==='dashboard'&&<>
          <div className="grid grid-cols-1 gap-3 min-[390px]:grid-cols-2 xl:grid-cols-4 xl:gap-4">
            {([
              ['Total Leads',leads.length,'leads','bg-violet-50 text-brand',`${monthLeads.length} this month`,'Across all sources'],
              ['Active Clients',activeCount,'clients','bg-blue-50 text-blue-700',`${clients.filter(c=>c.status==='New').length} new`,'In your workspace'],
              ['Conversion Rate',`${conversion}%`,'target','bg-emerald-50 text-emerald-700',`${converted.length} won`,'Of all leads'],
              ['Pending Follow-ups',openTasks.length,'clock','bg-orange-50 text-orange-800',`${allTaskGroups[0].items.length} due today`,'Open tasks'],
            ] as const).map(([label,value,icon,tone,chip,detail],i)=><article key={label} className={`${card} p-4 sm:p-[18px]`}><div className="flex min-h-10 items-center gap-3"><span className={`grid size-10 shrink-0 place-items-center rounded-[10px] ${tone}`}><Icon name={icon} size={19}/></span><h2 className="font-semibold text-muted">{label}</h2></div><p className="mt-3 text-[29px] leading-none font-bold tracking-[-.05em]">{value}</p><div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1"><span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${i===3?'bg-orange-50 text-orange-800':'bg-emerald-50 text-emerald-800'}`}><Icon name={i===3?'clock':'trend'} size={12}/>{chip}</span><span className="text-sm text-muted">{detail}</span></div></article>)}
          </div>
          <div className="grid gap-4 xl:grid-cols-[1.22fr_1fr]">
            <Section title="Monthly Revenue" hint="Closed deal value over time" action={<span className="mt-1 flex items-center gap-1.5 rounded-full bg-violet-50 px-2.5 py-1 text-xs font-semibold text-brand"><i className="size-1.5 rounded-full bg-brand"/> Revenue</span>}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-5 pt-3 sm:px-6"><strong className="text-[27px] leading-tight font-bold tracking-[-.05em]">{money(revenue)}</strong><span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${change<0?'bg-red-50 text-red-800':'bg-emerald-50 text-emerald-800'}`}><Icon name="trend" size={12}/>{revenueTrend}</span><span className="text-muted">vs. last month</span></div>
              <Chart values={revenueSeries} labels={labels} currency/>
            </Section>
            <Section title="Lead Acquisition" hint="New leads added each month" action={<span className="mt-1 flex items-center gap-1.5 rounded-full bg-violet-50 px-2.5 py-1 text-xs font-semibold text-brand"><i className="size-1.5 rounded-full bg-brand"/> New leads</span>}>
              <div className="flex min-h-[44px] flex-wrap items-center gap-x-3 gap-y-1 px-5 pt-3 sm:px-6"><strong className="text-[27px] leading-tight font-bold tracking-[-.05em]">{leadSeries.reduce((a,b)=>a+b,0)}</strong><span className="text-muted">leads in this period</span></div>
              <Chart values={leadSeries} labels={labels} bar/>
            </Section>
          </div>
          <div className="grid items-start gap-4 xl:grid-cols-[1.5fr_1fr]">
            <Section title="Recent Leads" hint="The latest prospects added to your workspace." action={view('View all leads',()=>go('leads'))}><LeadTable compact items={[...leads].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5)} edit={editLead} remove={removeLead}/></Section>
            <div className="grid min-w-0 gap-4"><Section title="Upcoming Tasks" hint="Keep your next steps on track." action={view('View tasks',()=>go('tasks'))}><div className="mt-2"><TaskList compact items={soon.slice(0,3)} toggle={toggleTask} edit={editTask}/></div></Section><Section title="Recent Activity" hint="What’s changed in your workspace"><div className="mt-2"><ActivityList items={activities.slice(0,4)}/></div></Section></div>
          </div>
        </>}
        {page==='leads'&&<Section title="All leads" hint={`${filteredLeads.length} ${filteredLeads.length===1?'lead':'leads'}`}>
          <div className="flex flex-wrap gap-2 px-5 pt-4 sm:px-6"><SearchBox placeholder="Search leads..." value={query} onChange={q=>{setQuery(q);setPageLimit(15)}}/><Filter label="All statuses" value={status} onChange={setStatus} options={stages}/><Filter label="All sources" value={source} onChange={setSource} options={sources}/><Filter label="All team members" value={owner} onChange={setOwner} options={team}/></div>
          <LeadTable items={filteredLeads.slice(0,pageLimit)} edit={editLead} remove={removeLead}/><div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-5 py-2 text-muted"><span>Showing {Math.min(pageLimit,filteredLeads.length)} of {filteredLeads.length}</span>{pageLimit<filteredLeads.length&&view('Show more leads',()=>setPageLimit(n=>n+15))}</div>
        </Section>}
        {page==='pipeline'&&<>
          <div className={`${card} flex flex-wrap items-center justify-between gap-3 p-4`}><div className="flex flex-wrap gap-2"><SearchBox placeholder="Search pipeline..." value={query} onChange={setQuery}/><Filter label="All team members" options={team} value={owner} onChange={setOwner}/></div><p className="text-muted">Drag a card or use its stage selector to move it.</p></div>
          <div className="grid items-start gap-3 sm:grid-cols-2 xl:grid-cols-5">{stages.slice(0,5).map((stage,i)=>{
            const items=filteredLeads.filter(l=>l.status===stage)
            return <section key={stage} onDragOver={e=>{e.preventDefault();setDrag(stage)}} onDragLeave={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setDrag(null)}} onDrop={e=>{e.preventDefault();moveLead(e.dataTransfer.getData('text/plain'),stage);setDrag(null)}} className={`min-w-0 rounded-xl border border-t-[3px] p-2.5 ${drag===stage?'border-brand bg-violet-100':'border-line bg-[#f0f0f8]'}`} style={{borderTopColor:stageColors[i]}}><div className="mb-3 flex items-center justify-between gap-1 px-0.5"><div className="min-w-0"><h2 className="flex flex-wrap items-center gap-1 font-bold"><span>{i===0?'New Leads':stage}</span><span className="rounded-full bg-white px-1.5 py-0.5 text-xs text-muted">{items.length}</span></h2><p className="mt-1 text-muted">{money(sum(items))}</p></div><button className={iconBtn} onClick={()=>setModal({kind:'lead',stage})} aria-label={`Add lead to ${stage}`}><Icon name="plus" size={17}/></button></div>
              <div className="space-y-2 xl:max-h-[65vh] xl:overflow-y-auto xl:pr-0.5">{items.map(l=><article draggable key={l.id} onDragStart={e=>{e.dataTransfer.setData('text/plain',l.id);e.dataTransfer.effectAllowed='move'}} onDragEnd={()=>setDrag(null)} className={`${card} p-3`}><button className="min-h-11 rounded-md text-left font-bold break-words hover:text-brand" onClick={()=>editLead(l)}>{l.company}<span className="block font-normal text-muted">{l.name}</span></button><p className="mt-2 text-base font-bold">{money(l.value)}</p><p className="mt-1 text-muted">{l.owner}</p><p className="mt-2 text-muted">Last contact: {fmt(l.contact)}</p><p className="text-muted">Follow-up: {fmt(l.follow)}</p><select className={`${control} mt-2 w-full px-2`} aria-label={`Move ${l.company} to a stage`} value={l.status} onChange={e=>moveLead(l.id,e.target.value as Stage)}>{stages.map(s=><option key={s}>{s}</option>)}</select></article>)}{!items.length&&<Empty>No leads in this stage.</Empty>}</div>
            </section>
          })}</div>
        </>}
        {page==='clients'&&<>
          <div className={`${card} flex flex-wrap items-center gap-2 p-4`}><SearchBox placeholder="Search clients..." value={query} onChange={setQuery}/><Filter label="All client statuses" value={status} onChange={setStatus} options={engagement}/><Filter label="All account managers" value={owner} onChange={setOwner} options={team}/><span className="ml-auto text-muted">{filteredClients.length} clients</span></div>
          <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">{filteredClients.map((c,i)=><article key={c.id} className={`${card} min-w-0 p-5`}><div className="flex flex-wrap items-start gap-3"><Avatar name={c.company} large index={i}/><div className="min-w-0 flex-1"><h2 className="text-lg font-bold">{c.company}</h2><p className="text-muted">{c.category}</p></div><Badge value={c.status}/></div><div className="mt-4 grid gap-1 wrap-anywhere"><p className="font-semibold">{c.name}</p><p className="text-muted">{c.email} {c.phone&&`· ${c.phone}`}</p></div><div className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-4"><div><p className="text-muted">Contract value</p><strong>{money(c.value)}</strong></div><div><p className="text-muted">Project status</p><strong>{c.project}</strong></div><div><p className="text-muted">Account manager</p><strong>{c.owner}</strong></div><div className="self-end">{view('View profile',()=>go('profile',c.id))}</div></div></article>)}</div>{!filteredClients.length&&<div className={card}><Empty/></div>}
        </>}
        {page==='profile'&&(client?<div className="space-y-4">
          <div className={`${card} flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6`}><div className="flex items-center gap-4"><Avatar name={client.company} large/><div><div className="flex flex-wrap items-center gap-2"><h2 className="text-xl font-bold">{client.company}</h2><Badge value={client.status}/></div><p className="mt-1 text-muted">{client.category} · Client since {fmt(client.date)}</p></div></div><div className="flex flex-wrap gap-2"><a className={secondary} href={`mailto:${client.email}`}><Icon name="mail" size={17}/> Send Email</a><button className={secondary} onClick={()=>setModal({kind:'task',meeting:client})}><Icon name="calendar" size={17}/> Schedule Meeting</button>{add('Add Note',()=>setModal({kind:'note',client}))}</div></div>
          <div className="grid gap-4 xl:grid-cols-3"><Section title="Contact information"><dl className="space-y-3 p-5 sm:p-6"><div><dt className="text-muted">Primary contact</dt><dd className="font-semibold">{client.name}</dd></div><div><dt className="text-muted">Email</dt><dd className="wrap-anywhere font-semibold">{client.email}</dd></div><div><dt className="text-muted">Phone</dt><dd className="font-semibold">{client.phone||'Not added'}</dd></div></dl></Section><Section title="Account manager"><div className="flex items-center gap-3 p-5 sm:p-6"><Avatar name={client.owner} index={team.indexOf(client.owner)}/><div><p className="font-semibold">{client.owner}</p><p className="text-muted">Client services team</p></div></div></Section><Section title="Project progress"><div className="space-y-3 p-5 sm:p-6"><p className="text-2xl font-bold">{money(client.value)}</p><p className="text-muted">Total project value</p><progress aria-label="Project progress" className="h-2 w-full accent-brand" max="100" value={client.progress}/><p className="text-muted">{client.project} · {client.progress}% complete</p></div></Section></div>
          <Section title="Relationship history" hint="Communication, meetings, notes, and recent changes"><div className="flex flex-wrap gap-2 px-5 pt-3 sm:px-6">{['Activity','Communication','Meetings','Notes'].map(t=><button key={t} aria-pressed={profileTab===t} className={profileTab===t?primary:secondary} onClick={()=>setProfileTab(t)}>{t}</button>)}</div><div className="py-2"><ActivityList items={profileActivities.filter(a=>profileTab==='Activity'||a.icon===({Communication:'mail',Meetings:'calendar',Notes:'note'} as Record<string,string>)[profileTab])}/></div></Section>
        </div>:<div className={card}><Empty>Client not found.</Empty></div>)}
        {page==='tasks'&&<>
          <div className={`${card} flex flex-wrap items-center justify-between gap-3 p-4`}><div className="flex flex-wrap gap-2"><button className={taskView==='list'?primary:secondary} aria-pressed={taskView==='list'} onClick={()=>setTaskView('list')}><Icon name="tasks" size={17}/> List view</button><button className={taskView==='calendar'?primary:secondary} aria-pressed={taskView==='calendar'} onClick={()=>setTaskView('calendar')}><Icon name="calendar" size={17}/> Calendar view</button></div>{taskView==='list'&&<Filter label="All task groups" options={allTaskGroups.map(g=>g.name)} value={taskGroup} onChange={setTaskGroup}/>}</div>
          {taskView==='calendar'?<Section title="Task calendar" hint="Select a date to see its scheduled tasks."><Calendar tasks={tasks} edit={editTask}/></Section>:<div className="grid gap-4 xl:grid-cols-2">{allTaskGroups.filter(g=>!taskGroup||g.name===taskGroup).map(g=><Section key={g.name} title={g.name} hint={`${g.items.length} ${g.items.length===1?'task':'tasks'}`}><div className="mt-2"><TaskList items={g.items} toggle={toggleTask} edit={editTask}/></div></Section>)}</div>}
        </>}
        {page==='analytics'&&(()=>{
          const reportLeads=leads.filter(l=>series.some(m=>inMonth(l.date,m)))
          const won=reportLeads.filter(l=>l.status==='Converted').length
          return <div className="grid gap-4 xl:grid-cols-2">
            <Section title="Monthly Lead Generation" hint="Leads added by month"><Chart values={leadSeries} labels={labels} bar/></Section>
            <Section title="Lead Conversion Rate" hint="Won leads as a share of the selected cohort"><Donut values={[won,reportLeads.length-won]} labels={['Converted','Not converted']} colors={['#7950eb','#e8e2fb']} center={`${pct(won,reportLeads.length)}%`} caption="conversion"/></Section>
            <Section title="Revenue Growth" hint="Closed deal value by lead acquisition month"><Chart values={revenueSeries} labels={labels} currency/></Section>
            <Section title="Lead Source Distribution" hint="Acquisition mix for the selected period"><Donut values={sources.map(s=>reportLeads.filter(l=>l.source===s).length)} labels={sources} colors={['#7950eb','#5081f5','#28a783','#efa949']} center={`${reportLeads.length}`} caption="total leads"/></Section>
            <Section title="Sales Pipeline Performance" hint="Lead count by current stage"><div className="space-y-3 p-5 sm:p-6">{stages.map((s,i)=>{const n=reportLeads.filter(l=>l.status===s).length;return <div key={s} className="grid grid-cols-[minmax(95px,130px)_1fr_2rem] items-center gap-2"><span>{s}</span><div aria-hidden="true" className="h-2 rounded-full bg-canvas"><div className="h-full rounded-full" style={{background:stageColors[i],width:`${pct(n,reportLeads.length)}%`}}/></div><strong className="text-right">{n}</strong></div>})}</div></Section>
            <Section title="Monthly Client Acquisition" hint="Clients added by month"><Chart values={series.map(m=>clients.filter(c=>inMonth(c.date,m)).length)} labels={labels} bar/></Section>
          </div>
        })()}
      </main>
    </div>
    {toast&&<div role="status" className="fixed right-4 bottom-4 z-50 flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-lg bg-navy px-4 py-3 font-semibold text-white shadow-lg"><Icon name="check" size={18}/>{toast}</div>}
    {modal&&<Dialog modal={modal} close={()=>setModal(null)} submit={submit} leads={leads} clients={clients} username={username} reminders={reminders}/>}
  </div>
}
