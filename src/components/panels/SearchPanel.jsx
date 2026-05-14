import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import './SearchPanel.css'

const TRENDING = ['T-SHIRTS', 'KNITWEAR', 'JACKETS', 'TROUSERS', 'ACCESSORIES']

export default function SearchPanel({ open, onClose }) {
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 50)
      return () => clearTimeout(t)
    }
  }, [open])

  return (
    <div className={`search-panel${open ? ' search-panel--open' : ''}`}>
      <button className="search-close" onClick={onClose} aria-label="Close search">
        <X size={22} strokeWidth={1.5} />
      </button>

      <div className="search-inner">
        <label className="search-label">SEARCH</label>
        <div className="search-field">
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="What are you looking for?"
          />
        </div>
        <div className="search-trending">
          <span className="search-trending-label">TRENDING</span>
          {TRENDING.map(tag => (
            <a key={tag} href="#" className="search-tag">{tag}</a>
          ))}
        </div>
      </div>
    </div>
  )
}
