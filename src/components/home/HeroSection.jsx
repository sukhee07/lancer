import heroBg from '../../assets/itslancer/hero-bg.jpg'

function HeroSection({ navigate }) {
  return (
    <section
      className="hero-section"
      style={{ '--hero-image': `url(${heroBg})` }}
    >
      <div className="content">
        <span className="eyebrow">Digital solutions for modern brands</span>
        <h1>ITsLancer</h1>
        <h2>Create. Innovate. Elevate.</h2>
        <h3>Turning ideas into powerful digital experiences</h3>
        <p>
          We design conversion-focused websites, scalable apps, and polished
          brand identities that help businesses look credible and grow with
          confidence.
        </p>
        <div className="margin hero-actions">
          <button
            className="green-btn"
            type="button"
            onClick={() => navigate('contact')}
          >
            Start Your Project
          </button>
          <button
            className="white-btn"
            type="button"
            onClick={() => navigate('home', 'services')}
          >
            Explore Services
          </button>
        </div>
        <div className="hero-highlights">
          <div className="highlight-card">
            <strong>Fast delivery</strong>
            <span>
              Clear timelines and steady communication from kickoff to
              launch.
            </span>
          </div>
          <div className="highlight-card">
            <strong>Business-first design</strong>
            <span>
              Every page is shaped around trust, usability, and measurable
              growth.
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
