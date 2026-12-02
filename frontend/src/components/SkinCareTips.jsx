import './SkinCareTips.css'

const tips = [
  {
    title: 'Daily Skin Care',
    description: 'Learn about gentle cleansing, moisturizing and building a simple daily skin care routine.',
    image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageAlt: 'Demo image of a woman following a skin care routine',
  },
  {
    title: 'Sun Protection',
    description: 'Explore general information about sun protection and the importance of sunscreen.',
    image: 'https://images.pexels.com/photos/5938242/pexels-photo-5938242.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageAlt: 'Demo image of sunscreen products',
  },
  {
    title: 'Healthy Skin Habits',
    description: 'Discover everyday habits that can support general skin health and wellbeing.',
    image: 'https://images.pexels.com/photos/3764011/pexels-photo-3764011.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageAlt: 'Demo image related to healthy skin habits',
  },
]

function SkinCareTips() {
  return (
    <section className="skin-tips-section" id="skin-tips">
      <div className="container">
        <div className="skin-tips-heading">
          <p className="skin-tips-eyebrow">SKIN CARE GUIDE</p>
          <h2>Simple Tips for Healthier Skin</h2>
          <p>
            Explore general educational information about everyday skin care.
          </p>
        </div>

        <div className="row g-4">
          {tips.map((tip) => (
            <div className="col-md-6 col-lg-4" key={tip.title}>
              <article className="skin-tip-card">
                <div className="skin-tip-image">
                  <img
                    src={tip.image}
                    alt={tip.imageAlt}
                    loading="lazy"
                  />
                </div>

                <div className="skin-tip-content">
                  <h3>{tip.title}</h3>
                  <p>{tip.description}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SkinCareTips
