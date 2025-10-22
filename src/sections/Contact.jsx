export default function Contact({ config }){
  return (
    <section id="contact" className="container py-12">
      <h2 className="text-2xl font-semibold mb-3">Contact</h2>
      <p className="text-muted">Interested in collaborating or hiring? I’m open to opportunities in data, backend, and AI/ML.</p>
      <div className="flex gap-2 mt-4">
        {config.email && <a className="btn btn-primary" href={`mailto:${config.email}`}>Email Me</a>}
        {config.social.github && <a className="btn" href={config.social.github} target="_blank" rel="noreferrer">GitHub</a>}
        {config.social.linkedin && <a className="btn" href={config.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
      </div>
      <p className="text-xs text-muted mt-2">No phone number listed by design.</p>
    </section>
  )
}