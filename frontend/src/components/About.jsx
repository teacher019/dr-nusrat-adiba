import './About.css'
import aboutDoctorImage from '../assets/about-doctor-demo.png'

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="row align-items-center g-5">

          <div className="col-lg-5">
            <div className="about-image-wrapper">
              <img
                src={aboutDoctorImage}
                alt="Demo portrait of a dermatologist, not the actual doctor"
                className="about-doctor-image"
              />
              <small className="about-image-caption">
                Demo Image — Not the actual doctor
              </small>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="about-content">
              <p className="about-eyebrow">ABOUT THE DOCTOR</p>

              <h2>Meet Dr. Nusrat Adiba</h2>

              <h3>MBBS</h3>

              <p>
                Welcome to the dermatology clinic of Dr. Nusrat Adiba.
                This website is designed to share helpful skin health
                information and make appointment requests easier.
              </p>

              <p>
                Explore the website to learn more about skin care topics,
                useful health information and appointment requests.
              </p>

              <a href="#appointment" className="btn about-appointment-btn">
                Request an Appointment
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
