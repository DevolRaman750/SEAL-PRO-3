import { useEffect, useRef, useState } from 'react'
import './HeroAnimation.css'

const TOTAL_FRAMES = 80
const PREFIX = '/HeroAnimation/Smooth_cinematic_transition_202602231629_fwir_'

export default function HeroAnimation() {
  const canvasRef = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const imagesRef = useRef([])

  useEffect(() => {
    const images = []
    let count = 0

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image()
      img.src = `${PREFIX}${String(i).padStart(3, '0')}.jpg`
      img.onload = () => {
        count++
        if (count === TOTAL_FRAMES) {
          imagesRef.current = images
          setLoaded(true)
        }
      }
      images.push(img)
    }
  }, [])

  useEffect(() => {
    if (!loaded) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const section = canvas.parentElement

    const resize = () => {
      canvas.width = section.offsetWidth
      canvas.height = section.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const handleScroll = () => {
      const rect = section.getBoundingClientRect()
      const sectionH = section.offsetHeight
      const viewH = window.innerHeight

      // progress 0-1 as section scrolls through viewport
      const raw = (viewH - rect.top) / (viewH + sectionH)
      const progress = Math.max(0, Math.min(1, raw))
      const index = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(progress * TOTAL_FRAMES)
      )

      const img = imagesRef.current[index]
      if (img) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        // Cover fit
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height)
        const w = img.width * scale
        const h = img.height * scale
        const x = (canvas.width - w) / 2
        const y = (canvas.height - h) / 2
        ctx.drawImage(img, x, y, w, h)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', resize)
    }
  }, [loaded])

  return (
    <section className="hero-anim">
      <canvas ref={canvasRef} className="hero-anim__canvas" />
      <div className="hero-anim__overlay" />
      <div className="container hero-anim__content">
        <h2 className="hero-anim__heading">Precision in Every Layer</h2>
        <p className="hero-anim__desc">
          Watch how SEAL PRO adhesive bonds tile to surface — seamlessly, permanently.
        </p>
      </div>
    </section>
  )
}
