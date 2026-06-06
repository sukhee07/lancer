function ProcessStep({ number, title, description }) {
  return (
    <article className="process-step">
      <div className="step-number">{number}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

export default ProcessStep
