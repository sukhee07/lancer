import PageHero from '../components/shared/PageHero'
import PricingCard from '../components/shared/PricingCard'
import { servicePricing } from '../data/data'

function ServicesPage({ navigate }) {
  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="Professional digital solutions tailored for businesses and individuals."
      />

      {servicePricing.map((category) => (
        <section
          className={`service-detail${category.dark ? ' dark-section' : ''}`}
          key={category.title}
        >
          <h2>{category.title}</h2>
          <p>{category.description}</p>

          <div className="pricing-container">
            {category.plans.map((plan) => (
              <PricingCard
                key={plan.name}
                name={plan.name}
                price={plan.price}
                features={plan.features}
                popular={plan.popular}
                onChoose={() => navigate('contact')}
              />
            ))}
          </div>
        </section>
      ))}
    </>
  )
}

export default ServicesPage
