import { useState } from 'react'
import './Footer.css'

export default function Footer() {
  const [email, setEmail] = useState('')

  return (
    <footer className="footer">
      <div className="container footer__grid">
        {/* Brand column */}
        <div className="footer__col">
          <h3 className="footer__brand">
            SEAL<span>PRO</span>
          </h3>
          <p className="footer__tagline">
            Premium tile adhesives for professionals. Bonding surfaces, building trust since 2014.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer__col">
          <h4 className="footer__heading">Quick Links</h4>
          <ul>
            <li><a href="#products">Products</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#sectors">Sectors</a></li>
            <li><a href="#why-sealpro">About Us</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer__col">
          <h4 className="footer__heading">Contact</h4>
          <ul>
            <li>info@sealpro.in</li>
            <li>+91 98765 43210</li>
            <li>Mumbai, India</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer__col">
          <h4 className="footer__heading">Newsletter</h4>
          <p className="footer__newsletter-text">
            Stay updated with product launches and offers.
          </p>
          <form
            className="footer__newsletter"
            onSubmit={(e) => {
              e.preventDefault()
              setEmail('')
            }}
          >
            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">→</button>
          </form>
        </div>
      </div>

      <div className="footer__bottom container">
        <p>© {new Date().getFullYear()} SEAL PRO. All rights reserved.</p>
      </div>
    </footer>
  )
}
