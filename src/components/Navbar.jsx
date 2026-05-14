import { useState, useEffect } from 'react'
import { ShoppingBag, User, Search, Menu } from 'lucide-react'
import BagPanel from './panels/BagPanel'
import ProfilePanel from './panels/ProfilePanel'
import SearchPanel from './panels/SearchPanel'
import MenuPanel from './panels/MenuPanel'
import './Navbar.css'

export default function Navbar() {
  const [active, setActive] = useState(null)

  const toggle = (panel) => setActive(prev => prev === panel ? null : panel)
  const close = () => setActive(null)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <header className="navbar">
        <nav className="navbar-inner">
          <div className="navbar-left">
            <a href="#contact" className="nav-contact">
              <img src="./XY-Star-Icon.svg" alt="" className="nav-star-icon" />
              <span className="nav-contact-text">CONTACT US</span>
            </a>
            <a href="/" aria-label="XY Clothing home" className="nav-logo-mobile-link">
              <img src="./XY-Logo-Black.svg" alt="XY Clothing" className="nav-logo" />
            </a>
          </div>

          <div className="navbar-center">
            <a href="/" aria-label="XY Clothing home">
              <img src="./XY-Logo-Black.svg" alt="XY Clothing" className="nav-logo" />
            </a>
          </div>

          <div className="navbar-right">
            <button
              className={`nav-icon-btn${active === 'bag' ? ' nav-btn--active' : ''}`}
              aria-label="Cart"
              onClick={() => toggle('bag')}
            >
              <ShoppingBag size={22} strokeWidth={1.5} />
            </button>
            <button
              className={`nav-icon-btn${active === 'profile' ? ' nav-btn--active' : ''}`}
              aria-label="Account"
              onClick={() => toggle('profile')}
            >
              <User size={22} strokeWidth={1.5} />
            </button>
            <button
              className={`nav-icon-btn${active === 'search' ? ' nav-btn--active' : ''}`}
              aria-label="Search"
              onClick={() => toggle('search')}
            >
              <Search size={22} strokeWidth={1.5} />
            </button>
            <button
              className={`nav-menu-btn${active === 'menu' ? ' nav-btn--active' : ''}`}
              aria-label="Menu"
              onClick={() => toggle('menu')}
            >
              <Menu size={18} strokeWidth={1.5} />
              <span className="nav-menu-text">MENU</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Backdrop for side/dropdown panels */}
      <div
        className={`panel-backdrop${active && active !== 'menu' && active !== 'search' ? ' panel-backdrop--visible' : ''}`}
        onClick={close}
      />

      <BagPanel open={active === 'bag'} onClose={close} />
      <ProfilePanel open={active === 'profile'} onClose={close} />
      <SearchPanel open={active === 'search'} onClose={close} />
      <MenuPanel open={active === 'menu'} onClose={close} />
    </>
  )
}
