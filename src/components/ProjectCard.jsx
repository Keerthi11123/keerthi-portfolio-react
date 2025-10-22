export default function ProjectCard({ p }){
  return (
    <article className="card overflow-hidden flex flex-col">
      <div className="h-36 bg-gradient-to-br from-primary/30 to-secondary/30" />
      <div className="p-4 flex-1 flex flex-direction gap-2">
        <h3 className="text-lg font-semibold">{p.title}</h3>
        <p className="text-sm text-muted">{p.summary}</p>
        <div className="flex flex-wrap gap-2 py-1">{p.tags.map(t=>(<span key={t} className="tag">{t}</span>))}</div>
        <div className="mt-auto flex gap-3 text-sm">
          {p.links.repo && <a className="link" href={p.links.repo} target="_blank" rel="noreferrer">Repo ↗</a>}
          {p.links.demo && <a className="link" href={p.links.demo} target="_blank" rel="noreferrer">Live ↗</a>}
          {p.links.docs && <a className="link" href={p.links.docs} target="_blank" rel="noreferrer">Docs ↗</a>}
        </div>
      </div>
    </article>
  )
}