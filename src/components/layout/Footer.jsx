import { services, contactInfo } from '../../data/data'

function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h3>ITsLancer</h3>
          <p>
            We build modern websites, mobile apps, brand identities, and
            professional resumes that help you grow and stand out.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <button type="button" onClick={() => navigate('home')}>
                Home
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('services')}>
                Services
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('portfolio')}>
                Portfolio
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('contact')}>
                Contact
              </button>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            {services.map((service) => (
              <li key={service.title}>
                <button type="button" onClick={() => navigate('services')}>
                  {service.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <p>Email: {contactInfo.email}</p>
          <p>Phone: ({contactInfo.phone.slice(0, 3)}) {contactInfo.phone.slice(4)}</p>
          <p>{contactInfo.location}</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 ITsLancer. All Rights Reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
