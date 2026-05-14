import './ProfilePanel.css'

const LINKS = [
  { label: 'Sign In', primary: true },
  { label: 'Create Account', primary: true },
  null,
  { label: 'My Orders', primary: false },
  { label: 'Wishlist', primary: false },
]

export default function ProfilePanel({ open }) {
  return (
    <div className={`profile-panel${open ? ' profile-panel--open' : ''}`}>
      {LINKS.map((link, i) =>
        link === null ? (
          <div key={i} className="profile-divider" />
        ) : (
          <a key={link.label} href="#" className={`profile-link${link.primary ? ' profile-link--primary' : ''}`}>
            {link.label}
          </a>
        )
      )}
    </div>
  )
}
