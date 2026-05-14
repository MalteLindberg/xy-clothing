import { X, ShoppingBag } from 'lucide-react'
import './BagPanel.css'

export default function BagPanel({ open, onClose }) {
  return (
    <aside className={`bag-panel${open ? ' bag-panel--open' : ''}`} aria-label="Shopping bag">
      <div className="bag-header">
        <span className="bag-title">YOUR BAG</span>
        <button className="bag-close" onClick={onClose} aria-label="Close bag">
          <X size={20} strokeWidth={1.5} />
        </button>
      </div>

      <div className="bag-body">
        <div className="bag-empty">
          <ShoppingBag size={40} strokeWidth={1} className="bag-empty-icon" />
          <p className="bag-empty-text">Your bag is empty</p>
          <p className="bag-empty-sub">Add items to get started</p>
          <a href="#" className="bag-shop-link" onClick={onClose}>
            SHOP ALL
          </a>
        </div>
      </div>

      <div className="bag-footer">
        <div className="bag-subtotal">
          <span>SUBTOTAL</span>
          <span>$0.00</span>
        </div>
        <button className="bag-checkout-btn" disabled>
          PROCEED TO CHECKOUT
        </button>
      </div>
    </aside>
  )
}
