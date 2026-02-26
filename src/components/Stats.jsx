import { useEffect, useRef, useState } from 'react'
import './Stats.css'

const stats = [
  { value: 500, suffix: '+', label: 'Projects Delivered' },
  { value: 12, suffix: '+', label: 'Years of Experience' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 30, suffix: '+', label: 'Cities Covered' },
]

function AnimatedNumber({ target, suffix, trigger }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!trigger) return
    let start = 0
    const duration = 1800
    const step = Math.ceil(target / (duration / 16))
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, 16)
    return () => clearInterval(timer)
  }, [trigger, target])

  return (
    <span className="stats__number">
      {count}
      {suffix}
    </span>
  )
}

export default function Stats() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section className="stats" id="stats" ref={ref}>
      <div className="container stats__grid">
        {stats.map((s, i) => (
          <div className="stats__item" key={i}>
            <AnimatedNumber target={s.value} suffix={s.suffix} trigger={visible} />
            <span className="stats__label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
