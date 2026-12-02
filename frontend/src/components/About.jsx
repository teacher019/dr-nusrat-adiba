import './About.css'

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="row align-items-center g-5">

          <div className="col-lg-5">
            <div className="about-image-wrapper">
              <div className="about-image-placeholder">
                <span>Doctor's Demo Photo</span>
                <small>Sample image — not the actual doctor</small>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="about-content">
              <p className="about-eyebrow">ABOUT THE DOCTOR</p>

              <h2>
                Meet Dr. Nusrat Adiba
              </h2>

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
