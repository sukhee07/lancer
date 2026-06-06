function PortfolioItem({ image, title, description }) {
  return (
    <article className="portfolio-item">
      <img src={image} alt={title} />
      <div className="portfolio-overlay">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  )
}

export default PortfolioItem
