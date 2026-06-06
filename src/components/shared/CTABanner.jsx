function CTABanner({ title, subtitle, buttonText, onButtonClick }) {
  return (
    <section className="cta">
      <div className="cta-container">
        <h2>{title}</h2>
        <p>{subtitle}</p>
        <button className="cta-btn" type="button" onClick={onButtonClick}>
          {buttonText}
        </button>
      </div>
    </section>
  )
}

export default CTABanner
