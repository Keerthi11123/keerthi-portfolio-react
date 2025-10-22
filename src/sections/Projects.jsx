import { useMemo, useState } from 'react'
import list from '../data/projects.json'
import ProjectCard from '../components/ProjectCard'
import SearchBar from '../components/SearchBar'
export default function Projects(){
  const [query, setQuery] = useState('')
  const [active, setActive] = useState('All')
  const tags = useMemo(()=>['All', ...Array.from(new Set(list.flatMap(p=>p.tags))).sort()],[])
  const filtered = useMemo(()=>{
    return list.filter(p=>{
      const matchesQuery = (p.title+p.summary+p.tags.join(' ')).toLowerCase().includes(query.toLowerCase())
      const matchesTag = active==='All' || p.tags.includes(active)
      return matchesQuery && matchesTag
    })
  },[query, active])
  return (
    <section id="projects" className="container py-10">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h2 className="text-2xl font-semibold">Projects</h2>
        <SearchBar value={query} onChange={setQuery} placeholder="Search projects, tags..." />
      </div>
      <div className="flex gap-2 mt-3 flex-wrap">
        {tags.map(t=>(
          <button key={t} onClick={()=>setActive(t)} className={`tag ${active===t ? 'bg-gradient-to-r from-primary to-secondary text-white border-transparent' : ''}`}>{t}</button>
        ))}
      </div>
      <div className="grid md:grid-cols-3 gap-3 mt-4">
        {filtered.map((p,i)=>(<ProjectCard key={i} p={p} />))}
      </div>
    </section>
  )
}