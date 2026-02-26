import { useState } from 'react'
import './Navbar.css'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [companyOpen, setCompanyOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="container navbar__inner">
        <a href="#" className="navbar__logo">
          SEAL<span>PRO</span>
        </a>

        <button
          className={`navbar__hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>

        <ul className={`navbar__links ${menuOpen ? 'open' : ''}`}>
          <li><a href="#products">Products</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#sectors">Sectors</a></li>
          <li
            className="navbar__dropdown"
            onMouseEnter={() => setCompanyOpen(true)}
            onMouseLeave={() => setCompanyOpen(false)}
          >
            <button className="navbar__dropdown-trigger">
              Company
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {companyOpen && (
              <ul className="navbar__dropdown-menu">
                <li><a href="#why-sealpro">About Us</a></li>
                <li><a href="#stats">Our Impact</a></li>
                <li><a href="#reviews">Testimonials</a></li>
              </ul>
            )}
          </li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  )
}
