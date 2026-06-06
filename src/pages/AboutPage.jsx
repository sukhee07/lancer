import PageHero from '../components/shared/PageHero'
import FeatureCard from '../components/shared/FeatureCard'
import CTABanner from '../components/shared/CTABanner'
import { aboutFeatures, aboutImages } from '../data/data'

function AboutPage({ navigate }) {
  return (
    <>
      <PageHero
        title="About ITsLancer"
        subtitle="Turning Ideas Into Powerful Digital Solutions"
      />

      <section className="about-section">
        <div className="about-container">
          <div className="about-text">
            <h2>Who We Are</h2>
            <p>
              ITsLancer is a digital solutions company focused on delivering
              modern websites, scalable mobile applications, creative brand
              identities, and professional resume solutions.
            </p>
            <p>
              We believe in clean design, strong functionality, and solutions
              that truly help businesses and individuals grow.
            </p>
          </div>

          <div className="about-image">
            <img src={aboutImages.aboutOne} alt="About ITsLancer" />
          </div>
        </div>
      </section>

      <section className="about-section dark-section">
        <div className="about-container reverse">
          <div className="about-text">
            <h2>Our Mission</h2>
            <p>
              Our mission is to empower businesses and individuals with digital
              tools that create impact, improve visibility, and drive long-term
              growth.
            </p>
            <p>
              We focus on quality, transparency, and long-term client
              relationships.
            </p>
          </div>

          <div className="about-image">
            <img src={aboutImages.aboutTwo} alt="Our mission" />
          </div>
        </div>
      </section>

      <section className="about-features">
        <h2>Why Choose ITsLancer?</h2>

        <div className="features-container">
          {aboutFeatures.map((feature) => (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </section>

      <CTABanner
        title="Let's Work Together"
        subtitle="Ready to bring your ideas to life? Let's build something amazing."
        buttonText="Contact Us"
        onButtonClick={() => navigate('contact')}
      />
    </>
  )
}

export default AboutPage
