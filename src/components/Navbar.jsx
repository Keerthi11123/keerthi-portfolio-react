import { useTheme } from '../hooks/useTheme'
export default function Navbar({ onOpenCmd }){
  const { theme, setTheme } = useTheme()
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-background/60 border-b border-white/10">
      <div className="container flex items-center justify-between h-16">
        <a href="#home" className="font-semibold tracking-wide border border-white/15 rounded-xl px-3 py-1">KP</a>
        <nav className="hidden md:flex items-center gap-5 text-sm">
          <a href="#about" className="hover:underline">About</a>
          <a href="#skills" className="hover:underline">Skills</a>
          <a href="#experience" className="hover:underline">Experience</a>
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={onOpenCmd} className="btn" title="Command Palette (⌘K)">⌘K</button>
          <button onClick={()=>setTheme(theme==='dark'?'light':'dark')} className="btn" aria-label="Toggle theme" title="Toggle theme">{theme==='dark'?'🌙':'☀️'}</button>
        </div>
      </div>
    </header>
  )
}