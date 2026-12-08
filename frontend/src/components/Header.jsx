import { useState } from 'react'
import './Header.css'

function Header({ language, setLanguage }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const text = {
    en: {
      home: 'Home',
      about: 'About Doctor',
      services: 'Services',
      tips: 'Skin Care Tips',
      articles: 'Articles',
      faq: 'FAQ',
      contact: 'Contact',
      login: 'Login',
      appointment: 'Book Appointment',
    },
    bn: {
      home: 'হোম',
      about: 'চিকিৎসক পরিচিতি',
      services: 'সেবাসমূহ',
      tips: 'ত্বকের যত্ন',
      articles: 'প্রবন্ধ',
      faq: 'সাধারণ প্রশ্ন',
      contact: 'যোগাযোগ',
      login: 'লগইন',
      appointment: 'অ্যাপয়েন্টমেন্ট নিন',
    },
  }

  const labels = text[language]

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
                <a className="nav-link" href="#home" onClick={closeMenu}>
                  {labels.home}
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#about" onClick={closeMenu}>
                  {labels.about}
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#services" onClick={closeMenu}>
                  {labels.services}
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#tips" onClick={closeMenu}>
                  {labels.tips}
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#articles" onClick={closeMenu}>
                  {labels.articles}
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#faq" onClick={closeMenu}>
                  {labels.faq}
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#contact" onClick={closeMenu}>
                  {labels.contact}
                </a>
              </li>

              {/* Language Switcher */}
              <li className="nav-item language-switcher">
                <button
                  type="button"
                  className={language === 'bn' ? 'language-active' : ''}
                  onClick={() => {
                    setLanguage('bn')
                    closeMenu()
                  }}
                >
                  বাংলা
                </button>

                <span>|</span>

                <button
                  type="button"
                  className={language === 'en' ? 'language-active' : ''}
                  onClick={() => {
                    setLanguage('en')
                    closeMenu()
                  }}
                >
                  English
                </button>
              </li>

              <li className="nav-item ms-lg-2">
                <a
                  className="nav-link login-nav-link"
                  href="http://127.0.0.1:8000/admin/login/"
                  onClick={closeMenu}
                  target="_blank"
                  rel="noreferrer"
                >
                  {labels.login}
                </a>
              </li>

              <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                <a
                  className="btn appointment-nav-btn"
                  href="#appointment"
                  onClick={closeMenu}
                >
                  {labels.appointment}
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
