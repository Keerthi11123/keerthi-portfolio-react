export default function Hero({ config }){
  return (
    <section id="home" className="container py-16 md:py-20 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h1 className="text-4xl md:text-5xl font-semibold leading-tight">Building secure systems and intelligent data products.</h1>
        <p className="text-muted mt-3">I’m <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-semibold">Keerthi Peddireddy</span> — a developer who ships backend services, AI/ML workflows, and automation at scale.</p>
        <div className="flex gap-2 mt-5">
          <a href="#projects" className="btn btn-primary">Explore Projects</a>
          <a href="#contact" className="btn">Get in Touch</a>
        </div>
        <div className="flex gap-3 mt-4 flex-wrap text-sm">
          {config.social.github && <a className="link" href={config.social.github} target="_blank" rel="noreferrer">GitHub</a>}
          {config.social.linkedin && <a className="link" href={config.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          {config.email && <a className="link" href={`mailto:${config.email}`}>{config.email}</a>}
        </div>
      </div>
      <div aria-hidden className="h-64 md:h-72 flex items-center justify-center">
        <div className="w-56 h-56 md:w-64 md:h-64 rounded-full shadow-soft" style={{background:'radial-gradient(circle at 30% 30%, #9d8cff55, transparent 60%), radial-gradient(circle at 70% 70%, #7cafff66, transparent 60%)'}}/>
      </div>
    </section>
  )
}