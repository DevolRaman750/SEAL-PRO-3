import './ProductIntro.css'

export default function ProductIntro() {
  return (
    <section className="product-intro">
      <div className="container product-intro__inner">
        <p className="section-title">Our Craft</p>
        <h2 className="product-intro__heading">
          Engineered for<br />
          Every Surface
        </h2>
        <p className="product-intro__text">
          SEAL PRO adhesives are formulated with advanced polymer technology to deliver
          superior bonding strength, water resistance, and long-lasting durability. From
          vitrified tiles to natural stone, our range covers every installation need —
          indoors and out.
        </p>
        <a href="#products" className="btn-primary">View All Products</a>
      </div>
    </section>
  )
}
