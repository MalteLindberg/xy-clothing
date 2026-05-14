import { X } from 'lucide-react'
import './MenuPanel.css'

const PRIMARY_LINKS = [
  'SHOP ALL',
  'NEW ARRIVALS',
  'COLLECTIONS',
  'ESSENTIALS',
  'SALE',
]

const SECONDARY_LINKS = ['ABOUT', 'CONTACT', 'SIZE GUIDE', 'SHIPPING & RETURNS']

export default function MenuPanel({ open, onClose }) {
  return (
    <div className={`menu-panel${open ? ' menu-panel--open' : ''}`}>
      <img src="./XY-Logo-Black.svg" alt="" className="menu-bg-logo" aria-hidden="true" />

      <header className="menu-header">
        <a href="/" className="menu-wordmark" onClick={onClose}>XY CLOTHING</a>
        <button className="menu-close" onClick={onClose} aria-label="Close menu">
          <X size={20} strokeWidth={1.5} />
          <span>CLOSE</span>
        </button>
      </header>

      <nav className="menu-nav">
        <ul className="menu-primary-list">
          {PRIMARY_LINKS.map((label, i) => (
            <li key={label} style={{ '--delay': `${0.08 + i * 0.07}s` }}>
              <a href="#" className="menu-primary-link" onClick={onClose}>{label}</a>
            </li>
          ))}
        </ul>

        <div className="menu-secondary-col">
          <ul className="menu-secondary-list">
            {SECONDARY_LINKS.map((label, i) => (
              <li key={label} style={{ '--delay': `${0.42 + i * 0.06}s` }}>
                <a href="#" className="menu-secondary-link" onClick={onClose}>{label}</a>
              </li>
            ))}
          </ul>
          <div className="menu-socials">
            {['INSTAGRAM', 'TIKTOK', 'TWITTER'].map(s => (
              <a key={s} href="#" className="menu-social-link">{s}</a>
            ))}
          </div>
        </div>
      </nav>

      <footer className="menu-footer">
        <p className="menu-tagline">ESSENTIALS PERFECTED</p>
      </footer>
    </div>
  )
}
