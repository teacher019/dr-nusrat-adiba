import { useState } from 'react'
import './Header.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <nav className="navbar navbar-expand-lg">
        <div className="container">
          <a className="navbar-brand" href="#home" onClick={closeMenu}>
            <span className="brand-name">Dr. Nusrat Adiba</span>
            <span className="brand-subtitle">Dermatology Clinic</span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
            <ul className="navbar-nav ms-auto align-items-lg-center">
              <li className="nav-item">
                <a className="nav-link" href="#home" onClick={closeMenu}>Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about" onClick={closeMenu}>About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#services" onClick={closeMenu}>Services</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#articles" onClick={closeMenu}>Articles</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact" onClick={closeMenu}>Contact</a>
              </li>
              <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                <a
                  className="btn appointment-nav-btn"
                  href="#appointment"
                  onClick={closeMenu}
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
