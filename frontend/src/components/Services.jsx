import './Services.css'

function Services({ services = [] }) {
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
          {services.length > 0 ? (
            services.map((service) => (
              <div className="col-md-6 col-lg-3" key={service.id}>
                <article className="service-card">
                  <div className="service-image">
                    {service.image && (
                      <img
                        src={service.image}
                        alt={service.name_en || service.name_bn || 'Service'}
                        loading="lazy"
                      />
                    )}
                  </div>

                  <div className="service-card-content">
                    <h3>{service.name_en || service.name_bn}</h3>
                    <p>
                      {service.description_en || service.description_bn}
                    </p>
                  </div>
                </article>
              </div>
            ))
          ) : (
            <div className="col-12 text-center">
              <p>Services will be available soon.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Services