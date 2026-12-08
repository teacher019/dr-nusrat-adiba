
import { useState } from 'react'
import apiClient from '../api/apiClient'
import './Appointment.css'

function getLocalDate() {
  const today = new Date()

  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function Appointment() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    message: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const [feedback, setFeedback] = useState({
    type: '',
    message: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))

    setFeedback({
      type: '',
      message: '',
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setIsSubmitting(true)

    setFeedback({
      type: '',
      message: '',
    })

    const payload = {
      patient_name: formData.name.trim(),
      phone_number: formData.phone.trim(),
      email: formData.email.trim(),
      preferred_date: formData.date,
      message: formData.message.trim(),
    }

    try {
      await apiClient.post('appointments/', payload)

      setFeedback({
        type: 'success',
        message:
          'Your appointment request has been submitted. Please wait for confirmation from the clinic.',
      })

      setFormData({
        name: '',
        phone: '',
        email: '',
        date: '',
        message: '',
      })
    } catch (error) {
      console.error('Appointment Submission Error:', error)

      const responseData = error.response?.data

      let errorMessage =
        'Unable to submit your request. Please try again later.'

      if (responseData?.detail) {
        errorMessage = responseData.detail
      } else if (responseData && typeof responseData === 'object') {
        errorMessage = Object.values(responseData)
          .flat()
          .join(' ')
      }

      setFeedback({
        type: 'error',
        message: errorMessage,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="appointment-section" id="appointment">
      <div className="container">
        <div className="appointment-heading">
          <p className="appointment-eyebrow">BOOK AN APPOINTMENT</p>

          <h2>Request an Appointment</h2>

          <p>
            Complete the form below to submit your appointment request.
          </p>
        </div>

        <div className="appointment-form-wrapper">
          <form
            className="appointment-form"
            onSubmit={handleSubmit}
          >
            {feedback.message && (
              <div
                className={`alert ${
                  feedback.type === 'success'
                    ? 'alert-success'
                    : 'alert-danger'
                }`}
                role="alert"
              >
                {feedback.message}
              </div>
            )}

            <div className="row g-4">
              <div className="col-md-6">
                <label
                  htmlFor="appointment-name"
                  className="form-label"
                >
                  Patient Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  id="appointment-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  maxLength="200"
                  required
                />
              </div>

              <div className="col-md-6">
                <label
                  htmlFor="appointment-phone"
                  className="form-label"
                >
                  Phone Number
                </label>

                <input
                  type="tel"
                  className="form-control"
                  id="appointment-phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  maxLength="30"
                  required
                />
              </div>

              <div className="col-md-6">
                <label
                  htmlFor="appointment-email"
                  className="form-label"
                >
                  Email Address (Optional)
                </label>

                <input
                  type="email"
                  className="form-control"
                  id="appointment-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                />
              </div>

              <div className="col-md-6">
                <label
                  htmlFor="appointment-date"
                  className="form-label"
                >
                  Preferred Appointment Date
                </label>

                <input
                  type="date"
                  className="form-control"
                  id="appointment-date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={getLocalDate()}
                  required
                />
              </div>

              <div className="col-12">
                <label
                  htmlFor="appointment-message"
                  className="form-label"
                >
                  Message (Optional)
                </label>

                <textarea
                  className="form-control"
                  id="appointment-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Write a short message if needed"
                />
              </div>

              <div className="col-12 text-center">
                <button
                  type="submit"
                  className="btn appointment-submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? 'Submitting...'
                    : 'Submit Request'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Appointment
