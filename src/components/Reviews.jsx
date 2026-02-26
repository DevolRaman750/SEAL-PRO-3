import './Reviews.css'

const reviews = [
  {
    name: 'Rajesh Patel',
    role: 'Site Engineer, L&T',
    text: 'SEAL PRO T2 handled our large-format tiles flawlessly. Zero complaints in 18 months on-site.',
  },
  {
    name: 'Anita Sharma',
    role: 'Interior Designer',
    text: 'The finish is clean, the bonding is strong, and the product is consistent batch after batch.',
  },
  {
    name: 'Mohammed Irfan',
    role: 'Contractor, Hyderabad',
    text: 'Switched from imported brands to SEAL PRO — same performance, better price. Highly recommend.',
  },
]

export default function Reviews() {
  return (
    <section className="reviews" id="reviews">
      <div className="container">
        <p className="section-title">What Our Clients Say</p>
        <p className="section-subtitle">
          Real feedback from contractors, engineers, and designers who trust SEAL PRO.
        </p>

        <div className="reviews__grid">
          {reviews.map((r, i) => (
            <div className="reviews__card" key={i}>
              <p className="reviews__text">"{r.text}"</p>
              <div className="reviews__author">
                <div className="reviews__avatar">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <p className="reviews__name">{r.name}</p>
                  <p className="reviews__role">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
