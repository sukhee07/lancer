import { useState } from 'react'
import PageHero from '../components/shared/PageHero'
import PortfolioItem from '../components/shared/PortfolioItem'
import CTABanner from '../components/shared/CTABanner'
import { portfolioProjects, filters } from '../data/data'

function PortfolioPage({ navigate }) {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProjects =
    activeFilter === 'All'
      ? portfolioProjects
      : portfolioProjects.filter((project) => project.category === activeFilter)

  return (
    <>
      <PageHero
        title="Our Portfolio"
        subtitle="Explore our recent projects across web, app, and branding."
      />

      <section className="portfolio-filter">
        <div className="filter-buttons">
          {filters.map((filter) => (
            <button
              className={filter === activeFilter ? 'active' : ''}
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      <section className="portfolio-page">
        <div className="portfolio-grid">
          {filteredProjects.map((project) => (
            <PortfolioItem
              key={project.title}
              image={project.image}
              title={project.title}
              description={project.description}
            />
          ))}
        </div>
      </section>

      <CTABanner
        title="Have a Project in Mind?"
        subtitle="Let's turn your vision into reality."
        buttonText="Start Your Project"
        onButtonClick={() => navigate('contact')}
      />
    </>
  )
}

export default PortfolioPage
