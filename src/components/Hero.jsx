import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg">
        <img
          src="/HeroSection/Whisk_33c5adf3d5a28268dd64117f15bcf11adr.png"
          alt="SEAL PRO tile adhesive application"
        />
        <div className="hero__overlay" />
      </div>

      <div className="container hero__content">
        <p className="hero__tag">Premium Tile Adhesive</p>
        <h1 className="hero__heading">
          Bonding Surfaces.<br />
          Building Trust.
        </h1>
        <p className="hero__desc">
          Professional-grade adhesives engineered for lasting performance across every surface and climate.
        </p>
        <div className="hero__actions">
          <a href="#products" className="btn-primary">Explore Products</a>
          <a href="#contact" className="btn-outline" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }}>
            Get a Quote
          </a>
        </div>
      </div>
    </section>
  )
}
