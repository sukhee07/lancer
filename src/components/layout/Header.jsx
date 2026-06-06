import { useState } from 'react'
import logo from '../../assets/itslancer/logo.jpg'
import { navItems } from '../../data/data'

function Header({ navigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNavigate = (page) => {
    setMenuOpen(false)
    navigate(page)
  }

  return (
    <header className="site-header">
      <nav className="navbar">
        <button className="logo" type="button" onClick={() => handleNavigate('home')}>
          <img src={logo} alt="ITsLancer logo" width="50" height="50" />
        </button>

        <button
          className={`hamburger${menuOpen ? ' open' : ''}`}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>

        <ul className={`menu-links${menuOpen ? ' menu-open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.key}>
              <button type="button" onClick={() => handleNavigate(item.key)}>
                {item.label}
              </button>
            </li>
          ))}
          <li className="join-btn">
            <button type="button" onClick={() => handleNavigate('contact')}>
              Get Quote
            </button>
          </li>
        </ul>
      </nav>

      {menuOpen && (
        <div
          className="menu-backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  )
}

export default Header
