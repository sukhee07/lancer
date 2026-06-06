import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import PortfolioPage from './pages/PortfolioPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  useEffect(() => {
    document.title = 'ITsLancer'
  }, [])

  const navigate = (page, sectionId) => {
    setCurrentPage(page)

    requestAnimationFrame(() => {
      if (sectionId) {
        const section = document.getElementById(sectionId)
        section?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }

      window.scrollTo({ top: 0, behavior: 'smooth' })
    })
  }

  const pages = {
    home: <HomePage navigate={navigate} />,
    services: <ServicesPage navigate={navigate} />,
    portfolio: <PortfolioPage navigate={navigate} />,
    about: <AboutPage navigate={navigate} />,
    contact: <ContactPage navigate={navigate} />,
  }

  return (
    <div className="site-shell">
      <Header navigate={navigate} />
      <main>{pages[currentPage]}</main>
      <Footer navigate={navigate} />
    </div>
  )
}

export default App
