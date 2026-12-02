import './Contact.css'

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-heading">
          <p className="contact-eyebrow">CONTACT INFORMATION</p>
          <h2>Visit or Contact Us</h2>
          <p>
            Find chamber information and contact details below.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-lg-6">
            <div className="contact-info-card">
              <h3>Chamber Information</h3>

              <div className="contact-info-item">
                <h4>Chamber Address</h4>
                <p>[Chamber address will be added]</p>
              </div>

              <div className="contact-info-item">
                <h4>Visiting Hours</h4>
                <p>[Visiting hours will be added]</p>
              </div>

              <div className="contact-info-item">
                <h4>Phone Number</h4>
                <p>[Phone number will be added]</p>
              </div>

              <div className="contact-info-item">
                <h4>Email Address</h4>
                <p>[Email address will be added]</p>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="contact-message-card">
              <h3>Get in Touch</h3>

              <p>
                For appointment requests, please use the appointment
                form on this website.
              </p>

              <a href="#appointment" className="btn contact-appointment-btn">
                Request an Appointment
              </a>

              <div className="contact-note">
                <p>
                  Official clinic contact information will be added
                  after confirmation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
