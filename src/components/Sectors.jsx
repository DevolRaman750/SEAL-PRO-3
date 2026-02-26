import './Sectors.css'

const sectors = [
  { name: 'Airport', image: '/sectors/airport.png' },
  { name: 'Railway', image: '/sectors/railway.png' },
  { name: 'Government', image: '/sectors/public sectors.png' },
  { name: 'Real Estate', image: null },
]

export default function Sectors() {
  return (
    <section className="sectors" id="sectors">
      <div className="container">
        <p className="section-title">Sectors We Serve</p>
        <p className="section-subtitle">
          From airports to premium residences — SEAL PRO delivers across every major infrastructure vertical.
        </p>

        <div className="sectors__grid">
          {sectors.map((s, i) => (
            <div className="sectors__card" key={i}>
              <div className="sectors__circle">
                {s.image ? (
                  <img src={s.image} alt={s.name} />
                ) : (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                  </svg>
                )}
              </div>
              <h3 className="sectors__name">{s.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
