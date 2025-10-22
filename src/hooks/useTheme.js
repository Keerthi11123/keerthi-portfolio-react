import { useEffect, useState } from 'react'
export function useTheme(){
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('kp-theme')
    if (saved) return saved
    const prefers = window.matchMedia('(prefers-color-scheme: light)').matches
    return prefers ? 'light' : 'dark'
  })
  useEffect(()=>{
    document.documentElement.dataset.theme = theme
    localStorage.setItem('kp-theme', theme)
  },[theme])
  return { theme, setTheme }
}