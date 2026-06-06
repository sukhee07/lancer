function PricingCard({ name, price, features, popular, onChoose }) {
  return (
    <article className={`pricing-card${popular ? ' popular' : ''}`}>
      <h3>{name}</h3>
      <h4>{price}</h4>
      <ul>
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <button className="price-btn" type="button" onClick={onChoose}>
        Choose Plan
      </button>
    </article>
  )
}

export default PricingCard
