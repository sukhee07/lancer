import HeroSection from '../components/home/HeroSection'
import ServiceCard from '../components/shared/ServiceCard'
import PortfolioCard from '../components/shared/PortfolioCard'
import ProcessStep from '../components/shared/ProcessStep'
import CTABanner from '../components/shared/CTABanner'
import { services, homePortfolio, processSteps } from '../data/data'

function HomePage({ navigate }) {
  return (
    <>
      <HeroSection navigate={navigate} />

      <section className="services" id="services">
        <h2>What We Can Build For You</h2>
        <p className="section-subtitle">
          Flexible digital services tailored for startups, growing
          businesses, and personal brands.
        </p>

        <div className="services-container">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </section>

      <section className="portfolio" id="portfolio">
        <h2>Our Recent Work</h2>
        <p className="portfolio-subtitle">
          A showcase of projects crafted with precision and creativity.
        </p>

        <div className="portfolio-container">
          {homePortfolio.map((project) => (
            <PortfolioCard
              key={project.title}
              image={project.image}
              title={project.title}
              description={project.description}
            />
          ))}
        </div>
      </section>

      <section className="process">
        <h2>How We Work</h2>
        <p className="process-subtitle">
          A simple and transparent process to bring your ideas to life.
        </p>

        <div className="process-container">
          {processSteps.map((step) => (
            <ProcessStep
              key={step.number}
              number={step.number}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </section>

      <CTABanner
        title="Let's Build Something Great Together"
        subtitle="Whether you need a website, mobile app, brand identity, or professional resume, ITsLancer is ready to bring your vision to life."
        buttonText="Get Your Free Quote"
        onButtonClick={() => navigate('contact')}
      />
    </>
  )
}

export default HomePage
