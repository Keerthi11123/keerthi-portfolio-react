import { KBarProvider, KBarPortal, KBarPositioner, KBarAnimator, KBarSearch, useMatches, KBarResults } from 'kbar'
import { useMemo } from 'react'
function Results(){
  const { results } = useMatches()
  return <KBarResults items={results} onRender={({item, active}) => {
    if (typeof item === 'string') return <div className="px-3 py-2 text-xs opacity-60">{item}</div>
    return (<div className={`px-3 py-2 ${active?'bg-white/10':''}`}>{item.name}</div>)
  }}/>
}
export default function CommandPalette({ children }){
  const actions = useMemo(()=>[
    { id:'home', name:'Go: Home', shortcut:['g','h'], perform:()=>location.hash='#home' },
    { id:'about', name:'Go: About', shortcut:['g','a'], perform:()=>location.hash='#about' },
    { id:'skills', name:'Go: Skills', shortcut:['g','s'], perform:()=>location.hash='#skills' },
    { id:'experience', name:'Go: Experience', shortcut:['g','e'], perform:()=>location.hash='#experience' },
    { id:'projects', name:'Go: Projects', shortcut:['g','p'], perform:()=>location.hash='#projects' },
    { id:'contact', name:'Go: Contact', shortcut:['g','c'], perform:()=>location.hash='#contact' },
  ],[])
  return (
    <KBarProvider actions={actions}>
      <KBarPortal>
        <KBarPositioner className="backdrop-blur bg-black/40">
          <KBarAnimator className="card w-[600px] max-w-[92vw] overflow-hidden">
            <KBarSearch className="w-full px-3 py-2 bg-transparent outline-none border-b border-white/10" defaultPlaceholder="Type to navigate…" />
            <Results />
          </KBarAnimator>
        </KBarPositioner>
      </KBarPortal>
      {children}
    </KBarProvider>
  )
}