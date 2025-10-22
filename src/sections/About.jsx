import { Card } from '../components/Card'
export default function About({ config }){
  return (
    <section id="about" className="container py-10">
      <h2 className="text-2xl font-semibold mb-3">About</h2>
      <p className="text-muted">{config.summary}</p>
      <div className="grid md:grid-cols-3 gap-3 mt-4">
        <Card><strong>Focus</strong><p className="text-sm mt-1">Backend, Data, AI/ML</p></Card>
        <Card><strong>Location</strong><p className="text-sm mt-1">{config.location}</p></Card>
        <Card><strong>Open To</strong><p className="text-sm mt-1">Data/AI/Backend • Hybrid/Remote</p></Card>
      </div>
    </section>
  )
}