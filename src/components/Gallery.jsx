import { useRef } from 'react'
import './Gallery.css'

const images = [
  '/Carousal/Whisk_00e25dbddc853e9acaa4200d1c97e44edr.png',
  '/Carousal/Whisk_71e051a06e315819fa541d8002e5f992dr.png',
  '/Carousal/Whisk_7d70100f26a875781554b7dd3ba510d2dr.png',
  '/Carousal/Whisk_c6318cb8f61651a87a14dd8f96edb5d3dr.png',
]

export default function Gallery() {
  const scrollRef = useRef(null)

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir * 320,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <p className="section-title">Gallery</p>
        <p className="section-subtitle">
          Inspiration from real-world SEAL PRO installations across India.
        </p>

        <div className="gallery__wrapper">
          <button className="gallery__arrow gallery__arrow--left" onClick={() => scroll(-1)} aria-label="Scroll left">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="gallery__track" ref={scrollRef}>
            {images.map((src, i) => (
              <div className="gallery__card" key={i}>
                <img src={src} alt={`Installation ${i + 1}`} />
              </div>
            ))}
          </div>

          <button className="gallery__arrow gallery__arrow--right" onClick={() => scroll(1)} aria-label="Scroll right">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
