import './About.css'
import aboutDoctorImage from '../assets/about-doctor-demo.png'

function About({ content, doctor }) {
  const doctorImage = doctor?.profile_image || aboutDoctorImage

  const doctorBio =
    doctor?.short_bio ||
    doctor?.full_bio ||
    content?.about_description_en ||
    'Welcome to the dermatology clinic of Dr. Nusrat Adiba.'

  const qualifications = doctor?.qualifications || []
  const trainings = doctor?.trainings || []
  const achievements = doctor?.achievements || []

  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="row align-items-center g-5">

          {/* Doctor Profile Image */}
          <div className="col-lg-5">
            <div className="about-image-wrapper">
              <div className="about-image-frame">
                <img
                  src={doctorImage}
                  alt="Demo portrait — not the actual doctor"
                  className="about-doctor-image"
                />
              </div>

              <small className="about-image-caption">
                Demo Image — Not the actual doctor
              </small>

              <div className="about-image-label">
                <span className="about-label-dot"></span>
                Dermatology Clinic
              </div>
            </div>
          </div>

          {/* Doctor Information */}
          <div className="col-lg-7">
            <div className="about-content">

              <p className="about-eyebrow">
                ABOUT THE DOCTOR
              </p>

              <h2>
                {doctor?.name ||
                  content?.about_heading_en ||
                  'Meet Dr. Nusrat Adiba'}
              </h2>

              {doctor?.professional_title && (
                <p className="about-professional-title">
                  {doctor.professional_title}
                </p>
              )}

              <p className="about-bio">
                {doctorBio}
              </p>

              {/* Qualifications */}
              {qualifications.length > 0 && (
                <div className="doctor-details-group">
                  <h4>
                    <span className="details-icon">01</span>
                    Qualifications
                  </h4>

                  <div className="doctor-details-list">
                    {qualifications.map((item) => (
                      <div className="doctor-detail-card" key={item.id}>
                        <strong>{item.degree_name}</strong>

                        {item.institution && (
                          <p>{item.institution}</p>
                        )}

                        {item.passing_year && (
                          <span className="detail-year">
                            Passing Year: {item.passing_year}
                          </span>
                        )}

                        {item.description && (
                          <p className="detail-description">
                            {item.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Professional Training */}
              {trainings.length > 0 && (
                <div className="doctor-details-group">
                  <h4>
                    <span className="details-icon">02</span>
                    Professional Training
                  </h4>

                  <div className="doctor-details-list">
                    {trainings.map((item) => (
                      <div className="doctor-detail-card" key={item.id}>
                        <strong>{item.training_name}</strong>

                        {item.institution && (
                          <p>{item.institution}</p>
                        )}

                        {(item.start_date || item.end_date) && (
                          <span className="detail-year">
                            {item.start_date || 'Start date not specified'}
                            {' — '}
                            {item.end_date || 'Present'}
                          </span>
                        )}

                        {item.description && (
                          <p className="detail-description">
                            {item.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Achievements */}
              {achievements.length > 0 && (
                <div className="doctor-details-group">
                  <h4>
                    <span className="details-icon">03</span>
                    Achievements
                  </h4>

                  <div className="doctor-details-list">
                    {achievements.map((item) => (
                      <div className="doctor-detail-card" key={item.id}>
                        <strong>{item.achievement_title}</strong>

                        {item.awarding_organization && (
                          <p>{item.awarding_organization}</p>
                        )}

                        {item.achievement_date && (
                          <span className="detail-year">
                            {item.achievement_date}
                          </span>
                        )}

                        {item.description && (
                          <p className="detail-description">
                            {item.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <a
                href="#appointment"
                className="btn about-appointment-btn"
              >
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
