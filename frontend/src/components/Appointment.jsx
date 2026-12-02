import { useState } from 'react'
import './Appointment.css'

function Appointment() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    message: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    alert('Thank you! Your appointment request form is ready for backend integration.')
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
          <form className="appointment-form" onSubmit={handleSubmit}>
            <div className="row g-4">
              <div className="col-md-6">
                <label htmlFor="appointment-name" className="form-label">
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
                  required
                />
              </div>

              <div className="col-md-6">
                <label htmlFor="appointment-phone" className="form-label">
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
                  required
                />
              </div>

              <div className="col-md-6">
                <label htmlFor="appointment-email" className="form-label">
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
                <label htmlFor="appointment-date" className="form-label">
                  Preferred Appointment Date
                </label>
                <input
                  type="date"
                  className="form-control"
                  id="appointment-date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="col-12">
                <label htmlFor="appointment-message" className="form-label">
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
                <button type="submit" className="btn appointment-submit-btn">
                  Submit Request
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
