import './WhySealPro.css'

const features = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: 'Technology Leadership',
    desc: 'Advanced polymer formulations delivering industry-leading bonding performance.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    title: 'Sustainability',
    desc: 'Low-VOC, eco-conscious manufacturing with responsible sourcing practices.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    title: 'Transparency',
    desc: 'Clear documentation, lab-tested results, and honest product specifications.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    title: 'Proven Quality',
    desc: 'ISO 9001 certified production with rigorous quality control at every stage.',
  },
]

export default function WhySealPro() {
  return (
    <section className="why" id="why-sealpro">
      <div className="container">
        <p className="section-title">Why SealPro</p>
        <p className="section-subtitle">
          Built on innovation, driven by integrity — here's what sets us apart.
        </p>

        <div className="why__grid">
          {features.map((f, i) => (
            <div className="why__item" key={i}>
              <div className="why__icon">{f.icon}</div>
              <h3 className="why__item-title">{f.title}</h3>
              <p className="why__item-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
