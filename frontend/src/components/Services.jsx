import './Services.css'

const services = [
  {
    title: 'General Skin Care',
    description: 'Explore general information about skin health and daily skin care.',
    image: 'https://images.pexels.com/photos/6925487/pexels-photo-6925487.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageAlt: 'Demo image of a woman applying face cream',
  },
  {
    title: 'Acne & Acne Scars',
    description: 'Learn about acne, common concerns and skin care information.',
    image: 'https://images.pexels.com/photos/5587981/pexels-photo-5587981.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageAlt: 'Demo image showing acne-prone skin',
  },
  {
    title: 'Hair & Scalp Care',
    description: 'Explore general information about hair and scalp health.',
    image: 'https://images.pexels.com/photos/33756898/pexels-photo-33756898.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageAlt: 'Demo image of hair care products',
  },
  {
    title: 'Skin Health Consultation',
    description: 'Find helpful information about discussing your skin concerns.',
    image: 'https://images.pexels.com/photos/5214997/pexels-photo-5214997.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageAlt: 'Demo image of a doctor consulting a patient',
  },
]

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="services-heading">
          <p className="services-eyebrow">WHAT WE OFFER</p>
          <h2>Explore Skin Care Topics</h2>
          <p>
            Discover helpful information about skin, hair and general skin health.
          </p>
        </div>

        <div className="row g-4">
          {services.map((service) => (
            <div className="col-md-6 col-lg-3" key={service.title}>
              <article className="service-card">
                <div className="service-image">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                  />
                </div>

                <div className="service-card-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
