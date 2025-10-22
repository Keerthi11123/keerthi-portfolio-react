import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import CommandPalette from './components/CommandPalette'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import configData from './data/config.json'
export default function App(){
  const [open, setOpen] = useState(false)
  useEffect(()=>{
    const onKey = (e)=>{
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase()==='k'){
        e.preventDefault(); setOpen(true)
        document.querySelector('[placeholder="Type to navigate…"]')?.focus()
      }
    }; window.addEventListener('keydown', onKey)
    return ()=>window.removeEventListener('keydown', onKey)
  },[])
  return (
    <CommandPalette>
      <div>
        <Navbar onOpenCmd={()=>setOpen(true)} />
        <Hero config={configData} />
        <About config={configData} />
        <Skills />
        <Experience />
        <Projects />
        <Contact config={configData} />
        <footer className="container py-8 text-sm text-muted">© {new Date().getFullYear()} Keerthi Peddireddy</footer>
      </div>
    </CommandPalette>
  )
}