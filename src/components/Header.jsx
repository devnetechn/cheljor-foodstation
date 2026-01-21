import { useCart } from '../context/CartContext'
import './Header.css'

function Header() {
  const { cartCount, setIsCartOpen } = useCart()

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <img src="/images/cheljor.jpg" alt="Cheljor Foodstation" className="logo-img" />
          <span className="logo-text">Cheljor Foodstation</span>
        </div>
        <nav className="nav-links">
          <a href="#menu">Menu</a>
          <a href="#categories">Categories</a>
        </nav>
        <div className="header-actions">
          <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
            <span className="cart-icon">🛒</span>
            <span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
