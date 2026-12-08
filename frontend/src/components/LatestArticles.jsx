import './LatestArticles.css'

function LatestArticles({ articles = [] }) {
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
          {articles.length > 0 ? (
            articles.map((article) => (
              <div className="col-md-6 col-lg-4" key={article.id}>
                <article className="article-card">
                  <div className="article-image">
                    {article.cover_image && (
                      <img
                        src={article.cover_image}
                        alt={article.title_en || article.title_bn || 'Article'}
                        loading="lazy"
                      />
                    )}
                  </div>

                  <div className="article-content">
                    <h3>{article.title_en || article.title_bn}</h3>
                    <p>
                      {article.summary_en || article.summary_bn}
                    </p>
                    <a href="#contact" className="article-read-more">
                      Read More
                    </a>
                  </div>
                </article>
              </div>
            ))
          ) : (
            <div className="col-12 text-center">
              <p>Articles will be available soon.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default LatestArticles