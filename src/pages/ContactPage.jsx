import { useState } from 'react'
import PageHero from '../components/shared/PageHero'
import CTABanner from '../components/shared/CTABanner'
import { contactInfo } from '../data/data'

function ContactPage({ navigate }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)
    setSubmitMessage('')

    // Build WhatsApp message from form data
    const whatsappNumber = '917051179166'
    const textMessage =
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Subject: ${formData.subject || 'N/A'}\n\n` +
      `Message: ${formData.message}`

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(textMessage)}`

    // Open WhatsApp directly
    window.open(whatsappUrl, '_blank')

    setSubmitMessage('✅ Redirecting to WhatsApp...')
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    })
    setSubmitting(false)
  }

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Let's discuss your project and bring your ideas to life."
      />

      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-form">
            <h2>Send Us a Message</h2>

            <form onSubmit={handleFormSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleFormChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleFormChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Your Phone"
                value={formData.phone}
                onChange={handleFormChange}
                required
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleFormChange}
              />
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleFormChange}
                required
              />
              <button
                type="submit"
                disabled={submitting}
                style={{ backgroundColor: '#25D366', color: '#fff', fontWeight: 'bold' }} // Optional WhatsApp Green accent color
              >
                {submitting ? 'Sending...' : 'Send Quote'}
              </button>
              {submitMessage && (
                <p
                  className="submit-message"
                  style={{
                    marginTop: '10px',
                    color: submitMessage.includes('❌') ? '#dc3545' : '#28a745',
                  }}
                >
                  {submitMessage}
                </p>
              )}
            </form>
          </div>

          <div className="contact-info">
            <h2>Get In Touch</h2>
            <p>
              <strong>Email:</strong> {contactInfo.email}
            </p>
            <p>
              <strong>Phone:</strong> {contactInfo.phone}
            </p>
            <p>
              <strong>Location:</strong> {contactInfo.location}
            </p>

            <div className="contact-extra">
              <p>{contactInfo.responseTime}</p>
              <p>Available {contactInfo.availability}</p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to Start Your Project?"
        subtitle="Let's build something impactful together."
        buttonText="View Services"
        onButtonClick={() => navigate('services')}
      />
    </>
  )
}

export default ContactPage