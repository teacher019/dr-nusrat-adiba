import './Hero.css'
import heroDoctorImage from '../assets/hero-doctor-demo.png'

function Hero({ content }) {
  const heading =
    content?.hero_heading_en || 'Healthy Skin, Confident You.'

  const headingParts = heading.split(/,\s*/, 2)

  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-lg-6 hero-content">
            <p className="hero-eyebrow">
              DERMATOLOGY CLINIC
            </p>

            <h1>
              {headingParts[0]}
              {headingParts[1] && (
                <span> {headingParts[1]}</span>
              )}
            </h1>

            <p className="hero-description">
              {content?.hero_subtitle_en ||
                'Welcome to Dr. Nusrat Adiba Dermatology Clinic. Explore skin care information and request an appointment.'}
            </p>

            <a
              href="#appointment"
              className="btn hero-appointment-btn"
            >
              {content?.hero_button_text_en || 'Book an Appointment'}
            </a>
          </div>

          <div className="col-lg-6 hero-image-column">
            <div className="hero-image-wrapper">
              <img
                src={heroDoctorImage}
                alt="Demo image — not the actual doctor"
                className="hero-image"
              />

              <small className="hero-image-caption">
                Demo Image — Not the actual doctor
              </small>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
