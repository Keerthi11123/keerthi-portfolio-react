import exp from '../data/experience.json'
import { Card } from '../components/Card'
export default function Experience(){
  return (
    <section id="experience" className="container py-10">
      <h2 className="text-2xl font-semibold mb-4">Experience</h2>
      <div className="grid gap-3">
        {exp.map((e,idx)=>(
          <Card key={idx}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-semibold">{e.role} — {e.company}</div>
                <div className="text-xs text-muted">{e.location} • {e.period}</div>
              </div>
              <div className="text-xs text-muted">{e.stack}</div>
            </div>
            <ul className="list-disc ml-5 mt-2 text-sm">
              {e.bullets.map((b,i)=>(<li key={i}>{b}</li>))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  )
}