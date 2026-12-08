import './WhyChooseUs.css'

const features = [
  {
    icon: '01',
    title: 'Patient Information',
    description:
      'Find helpful information about common skin concerns and learn more about available dermatology resources.',
  },
  {
    icon: '02',
    title: 'Skin Health Education',
    description:
      'Explore educational content about healthy skin habits and everyday skin care practices.',
  },
  {
    icon: '03',
    title: 'Easy Appointment Request',
    description:
      'Submit an appointment request through a simple and convenient online form.',
  },
  {
    icon: '04',
    title: 'Helpful Resources',
    description:
      'Read articles, frequently asked questions and useful resources about skin and hair care.',
  },
]

function WhyChooseUs() {
  return (
    <section className="why-choose-section" id="why-choose-us">
      <div className="container">
        <div className="why-choose-heading">
          <span className="why-choose-eyebrow">
            WHY THIS WEBSITE
          </span>

          <h2>
            Your Guide to Skin Health Information
          </h2>

          <p>
            Access useful information, educational resources
            and convenient website features in one place.
          </p>
        </div>

        <div className="row g-4">
          {features.map((feature) => (
            <div className="col-sm-6 col-lg-3" key={feature.title}>
              <article className="feature-card">
                <div className="feature-card-top">
                  <span className="feature-number">
                    {feature.icon}
                  </span>
                  <span className="feature-line"></span>
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
