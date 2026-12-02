import { useState } from 'react'
import './FAQ.css'

const faqs = [
  {
    question: 'How can I request an appointment?',
    answer: 'You can use the appointment request section on this website to submit your request.',
  },
  {
    question: 'Where can I find skin care information?',
    answer: 'You can explore the Skin Care Tips and Latest Articles sections for general educational information.',
  },
  {
    question: 'Can I contact the clinic through this website?',
    answer: 'The website will provide contact information when the clinic details are added.',
  },
  {
    question: 'What information should I provide when requesting an appointment?',
    answer: 'You may be asked to provide your name and preferred contact details. Please avoid sharing unnecessary sensitive medical information.',
  },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <div className="faq-heading">
          <p className="faq-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
          <h2>How Can We Help You?</h2>
          <p>Find answers to some common questions about this website.</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <article className="faq-item" key={faq.question}>
              <button
                className="faq-question"
                type="button"
                aria-expanded={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span>{faq.question}</span>
                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              </button>

              {openIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
