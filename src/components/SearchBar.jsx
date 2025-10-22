export default function SearchBar({ value, onChange, placeholder='Search...' }){
  return (
    <input value={value} onChange={e=>onChange(e.target.value)}
      className="w-full md:w-80 bg-card border border-white/15 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-primary/40"
      placeholder={placeholder} aria-label="Search projects" />
  )
}