import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4 footer-main">
          <div className="col-lg-4 col-md-6">
            <a href="#home" className="footer-brand">
              <span>Dr. Nusrat Adiba</span>
              <small>Dermatology Clinic</small>
            </a>

            <p className="footer-description">
              Explore helpful educational information about skin health
              and request an appointment through this website.
            </p>
          </div>

          <div className="col-lg-2 col-md-6">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#articles">Articles</a></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h3>Explore</h3>
            <ul className="footer-links">
              <li><a href="#skin-tips">Skin Care Tips</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#appointment">Appointment</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h3>Contact Information</h3>
            <ul className="footer-links footer-contact">
              <li>Address: [To be added]</li>
              <li>Phone: [To be added]</li>
              <li>Email: [To be added]</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Dr. Nusrat Adiba – Dermatology Clinic.
            All rights reserved.
          </p>

          <div className="footer-legal-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
