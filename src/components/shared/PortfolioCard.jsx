function PortfolioCard({ image, title, description }) {
  return (
    <article className="portfolio-card">
      <img src={image} alt={title} />
      <div className="portfolio-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  )
}

export default PortfolioCard
