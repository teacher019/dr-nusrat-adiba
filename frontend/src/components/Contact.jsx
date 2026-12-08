import { useState } from 'react'
import apiClient from '../api/apiClient'
import './Contact.css'

function Contact({ clinicInfo = [] }) {
  const clinic = clinicInfo[0] || null

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone_number: '',
    message: '',
  })

  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState({
    type: '',
    message: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setSubmitting(true)
    setFeedback({ type: '', message: '' })

    try {
      await apiClient.post('contact/', formData)

      setFeedback({
        type: 'success',
        message: 'Your message has been sent successfully. Thank you for contacting us.',
      })

      setFormData({
        name: '',
        email: '',
        phone_number: '',
        message: '',
      })
    } catch (error) {
      const errors = error.response?.data
      let errorMessage = 'Unable to send your message. Please try again.'

      if (errors && typeof errors === 'object') {
        const firstError = Object.values(errors).flat()[0]

        if (firstError) {
          errorMessage = firstError
        }
      }

      setFeedback({
        type: 'error',
        message: errorMessage,
      })
    } finally {
      setSubmitting(false)
    }
  }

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

              {clinic?.clinic_name && (
                <div className="contact-info-item">
                  <h4>Clinic Name</h4>
                  <p>{clinic.clinic_name}</p>
                </div>
              )}

              <div className="contact-info-item">
                <h4>Chamber Address</h4>
                <p>
                  {clinic?.address || '[Chamber address will be added]'}
                </p>
              </div>

              <div className="contact-info-item">
                <h4>Visiting Hours</h4>
                <p>
                  {clinic?.visiting_hours || '[Visiting hours will be added]'}
                </p>
              </div>

              <div className="contact-info-item">
                <h4>Phone Number</h4>
                <p>
                  {clinic?.phone_number ? (
                    <a href={`tel:${clinic.phone_number}`}>
                      {clinic.phone_number}
                    </a>
                  ) : (
                    '[Phone number will be added]'
                  )}
                </p>
              </div>

              <div className="contact-info-item">
                <h4>Email Address</h4>
                <p>
                  {clinic?.email ? (
                    <a href={`mailto:${clinic.email}`}>
                      {clinic.email}
                    </a>
                  ) : (
                    '[Email address will be added]'
                  )}
                </p>
              </div>

              {clinic?.google_maps_url && (
                <div className="contact-info-item">
                  <h4>Location</h4>
                  <p>
                    <a
                      href={clinic.google_maps_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on Google Maps
                    </a>
                  </p>
                </div>
              )}

              {clinic?.additional_information && (
                <div className="contact-note">
                  <p>{clinic.additional_information}</p>
                </div>
              )}
            </div>
          </div>

          <div className="col-lg-6">
            <div className="contact-message-card">
              <h3>Send Us a Message</h3>

              <p>
                Have a general question? Send us a message using
                the form below.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="contact-form-group">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    maxLength={200}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="contact-form-group">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="contact-form-group">
                  <label htmlFor="contact-phone">
                    Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    id="contact-phone"
                    name="phone_number"
                    value={formData.phone_number}
                    onChange={handleChange}
                    maxLength={30}
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="contact-form-group">
                  <label htmlFor="contact-message">Your Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Write your message here"
                    required
                  />
                </div>

                {feedback.message && (
                  <div
                    className={`contact-feedback ${feedback.type}`}
                    role="status"
                    aria-live="polite"
                  >
                    {feedback.message}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn contact-appointment-btn"
                  disabled={submitting}
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>

              <div className="contact-note">
                <p>
                  For appointment requests, please use the
                  appointment form on this website. Sending a
                  message does not confirm an appointment.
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
