import './LatestArticles.css'

const articles = [
  {
    title: 'Understanding Common Skin Concerns',
    description: 'An introduction to common skin concerns and why understanding your skin matters.',
    image: 'https://images.pexels.com/photos/5069609/pexels-photo-5069609.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageAlt: 'Demo image related to skin health',
  },
  {
    title: 'Building a Simple Skin Care Routine',
    description: 'Learn about the basic steps often included in a simple daily skin care routine.',
    image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageAlt: 'Demo image of a skin care routine',
  },
  {
    title: 'Why Sun Protection Matters',
    description: 'Explore general information about sun exposure and everyday sun protection.',
    image: 'https://images.pexels.com/photos/5938242/pexels-photo-5938242.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageAlt: 'Demo image of sunscreen products',
  },
]

function LatestArticles() {
  return (
    <section className="latest-articles-section" id="articles">
      <div className="container">
        <div className="latest-articles-heading">
          <p className="latest-articles-eyebrow">LATEST ARTICLES</p>
          <h2>Explore Our Skin Health Articles</h2>
          <p>
            Read helpful educational content about skin care and general skin health.
          </p>
        </div>

        <div className="row g-4">
          {articles.map((article) => (
            <div className="col-md-6 col-lg-4" key={article.title}>
              <article className="article-card">
                <div className="article-image">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    loading="lazy"
                  />
                </div>

                <div className="article-content">
                  <h3>{article.title}</h3>
                  <p>{article.description}</p>
                  <a href="#contact" className="article-read-more">
                    Read More
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LatestArticles
