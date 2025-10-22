import skills from '../data/skills.json'
import { Card } from '../components/Card'
export default function Skills(){
  return (
    <section id="skills" className="container py-10">
      <h2 className="text-2xl font-semibold mb-4">Skills</h2>
      <div className="grid md:grid-cols-2 gap-3">
        {skills.map((s,i)=>(
          <Card key={i}>
            <div className="font-semibold">{s.category}</div>
            <div className="text-sm text-muted">{s.items.join(', ')}</div>
          </Card>
        ))}
      </div>
    </section>
  )
}