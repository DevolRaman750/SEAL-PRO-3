import './TrustedBy.css'

const logos = [
  'Ambuja Cement',
  'L&T Construction',
  'Godrej Properties',
  'DLF Group',
  'Prestige Estates',
  'Oberoi Realty',
]

export default function TrustedBy() {
  return (
    <section className="trusted">
      <div className="container">
        <p className="section-title">Trusted By</p>
        <div className="trusted__strip">
          {logos.map((name, i) => (
            <div className="trusted__logo" key={i}>
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
