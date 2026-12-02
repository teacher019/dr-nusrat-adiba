import './WhyChooseUs.css'

const features = [
  {
    icon: '01',
    title: 'Patient Information',
    description: 'Find useful information to help you understand common skin health concerns.',
  },
  {
    icon: '02',
    title: 'Skin Health Education',
    description: 'Explore educational content about healthy skin and everyday skin care.',
  },
  {
    icon: '03',
    title: 'Easy Appointment Request',
    description: 'Use the website to submit an appointment request conveniently.',
  },
  {
    icon: '04',
    title: 'Helpful Resources',
    description: 'Discover articles and resources related to skin and hair care.',
  },
]

function WhyChooseUs() {
  return (
    <section className="why-choose-section">
      <div className="container">
        <div className="why-choose-heading">
          <p className="why-choose-eyebrow">WHY THIS WEBSITE</p>
          <h2>Information & Resources for Your Skin Health</h2>
          <p>
            Explore helpful resources and convenient website features.
          </p>
        </div>

        <div className="row g-4">
          {features.map((feature) => (
            <div className="col-md-6 col-lg-3" key={feature.title}>
              <article className="feature-card">
                <div className="feature-number">{feature.icon}</div>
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
