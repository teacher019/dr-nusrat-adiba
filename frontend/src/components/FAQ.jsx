import { useState } from 'react'
import './FAQ.css'

function FAQ({ faqs = [] }) {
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
          {faqs.length > 0 ? (
            faqs.map((faq, index) => (
              <article className="faq-item" key={faq.id}>
                <button
                  className="faq-question"
                  type="button"
                  aria-expanded={openIndex === index}
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                >
                  <span>{faq.question_en || faq.question_bn}</span>
                  <span className="faq-icon">
                    {openIndex === index ? '−' : '+'}
                  </span>
                </button>

                {openIndex === index && (
                  <div className="faq-answer">
                    <p>{faq.answer_en || faq.answer_bn}</p>
                  </div>
                )}
              </article>
            ))
          ) : (
            <div className="text-center">
              <p>Frequently asked questions will be available soon.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default FAQ