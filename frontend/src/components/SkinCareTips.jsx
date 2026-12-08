import './SkinCareTips.css'

function SkinCareTips({ tips = [] }) {
  return (
    <section className="skin-tips-section" id="tips">
      <div className="container">
        <div className="skin-tips-heading">
          <span className="skin-tips-eyebrow">
            SKIN CARE GUIDE
          </span>

          <h2>Simple Tips for Healthier Skin</h2>

          <p>
            Explore general educational information and helpful
            resources about everyday skin care.
          </p>
        </div>

        <div className="row g-4">
          {tips.length > 0 ? (
            tips.map((tip) => (
              <div className="col-sm-6 col-lg-4" key={tip.id}>
                <article className="skin-tip-card">
                  <div className="skin-tip-image">
                    {tip.image ? (
                      <img
                        src={tip.image}
                        alt={tip.title_en || tip.title_bn || 'Skin care tip'}
                        loading="lazy"
                      />
                    ) : (
                      <div className="skin-tip-placeholder">
                        <span>SKIN CARE</span>
                        <strong>Helpful Guide</strong>
                      </div>
                    )}
                  </div>

                  <div className="skin-tip-content">
                    <span className="skin-tip-category">
                      SKIN CARE
                    </span>

                    <h3>
                      {tip.title_en || tip.title_bn || 'Skin Care Tip'}
                    </h3>

                    <p>
                      {tip.description_en ||
                        tip.description_bn ||
                        'More information will be available soon.'}
                    </p>
                  </div>
                </article>
              </div>
            ))
          ) : (
            <div className="col-12">
              <div className="skin-tips-empty">
                <h3>Coming Soon</h3>
                <p>
                  Skin care tips and educational resources
                  will be available here soon.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default SkinCareTips
