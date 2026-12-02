import './Hero.css'

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 hero-content">
            <p className="hero-eyebrow">
              DERMATOLOGY CLINIC
            </p>

            <h1>
              Healthy Skin,
              <span> Confident You.</span>
            </h1>

            <p className="hero-description">
              Welcome to Dr. Nusrat Adiba Dermatology Clinic.
              Explore skin care information and request an appointment.
            </p>

            <a href="#appointment" className="btn hero-appointment-btn">
              Book an Appointment
            </a>
          </div>

          <div className="col-lg-6 hero-image-column">
            <div className="hero-image-placeholder">
              <span>Doctor's Photo</span>
              <small>Image placeholder</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

