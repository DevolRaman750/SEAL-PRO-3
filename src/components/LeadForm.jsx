import { useState } from 'react'
import './LeadForm.css'

export default function LeadForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setForm({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <section className="lead" id="contact">
      <div className="container lead__inner">
        <p className="section-title">Get In Touch</p>
        <p className="section-subtitle">
          Have a project in mind? Reach out for pricing, samples, or technical support.
        </p>

        <form className="lead__form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            value={form.message}
            onChange={handleChange}
          />
          <button type="submit" className="btn-primary">
            {submitted ? 'Sent!' : 'Send Enquiry'}
          </button>
        </form>
      </div>
    </section>
  )
}
