import './Products.css'

const products = [
  {
    name: 'SEAL PRO T1',
    desc: 'Standard tile adhesive for interior walls & floors.',
    tag: null,
    image: '/cards/Whisk_6bcb4216ec767e7932348b3e361aeaa9dr.png',
  },
  {
    name: 'SEAL PRO T2',
    desc: 'Heavy-duty adhesive for large-format vitrified tiles.',
    tag: 'Best Seller',
    image: '/cards/Whisk_c6318cb8f61651a87a14dd8f96edb5d3dr.png',
  },
  {
    name: 'SEAL PRO W1',
    desc: 'Waterproof adhesive for bathrooms & wet areas.',
    tag: null,
    image: null,
  },
  {
    name: 'SEAL PRO X3',
    desc: 'Exterior-grade adhesive for facades & swimming pools.',
    tag: 'New',
    image: null,
  },
  {
    name: 'SEAL PRO G1',
    desc: 'Premium grout for seamless tile joints.',
    tag: null,
    image: null,
  },
  {
    name: 'SEAL PRO S1',
    desc: 'Tile-on-tile adhesive — no chipping required.',
    tag: null,
    image: null,
  },
]

export default function Products() {
  return (
    <section className="products" id="products">
      <div className="container">
        <p className="section-title">Explore Our Products</p>
        <p className="section-subtitle">
          Professional-grade solutions for every tiling challenge — from interiors to industrial facades.
        </p>

        <div className="products__grid">
          {products.map((p, i) => (
            <div className="products__card" key={i}>
              {p.tag && (
                <span
                  className="products__ribbon"
                  style={{
                    background:
                      p.tag === 'Best Seller'
                        ? 'var(--accent-red)'
                        : 'var(--accent-gold)',
                  }}
                >
                  {p.tag}
                </span>
              )}
              <div className="products__img">
                {p.image ? (
                  <img src={p.image} alt={p.name} />
                ) : (
                  <div className="products__placeholder">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M3 16l5-5 4 4 4-6 5 7" />
                    </svg>
                  </div>
                )}
              </div>
              <h3 className="products__name">{p.name}</h3>
              <p className="products__desc">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
