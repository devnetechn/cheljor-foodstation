import { useState } from 'react'
import { useCart } from '../context/CartContext'
import './Cart.css'

function Cart() {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartTotal,
    isCartOpen,
    setIsCartOpen,
  } = useCart()
  const [showSuccess, setShowSuccess] = useState(false)

  const handleCheckout = () => {
    setShowSuccess(true)
    clearCart()
  }

  const closeSuccess = () => {
    setShowSuccess(false)
    setIsCartOpen(false)
  }

  return (
    <>
      <div
        className={`cart-overlay ${isCartOpen ? 'active' : ''}`}
        onClick={() => setIsCartOpen(false)}
      />
      <aside className={`cart-sidebar ${isCartOpen ? 'active' : ''}`}>
        <div className="cart-header">
          <h3>Your Cart</h3>
          <button className="close-cart" onClick={() => setIsCartOpen(false)}>
            &times;
          </button>
        </div>
        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <span className="cart-empty-icon">🛒</span>
              <p>Your cart is empty</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image">
                  <span>{item.icon}</span>
                </div>
                <div className="cart-item-info">
                  <h4 className="cart-item-name">{item.name}</h4>
                  <span className="cart-item-price">
                    ₱{(item.price * item.quantity).toFixed(2)}
                  </span>
                  <div className="cart-item-controls">
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="cart-footer">
          <div className="cart-total">
            <span>Total:</span>
            <span>₱{cartTotal.toFixed(2)}</span>
          </div>
          <button
            className="checkout-btn"
            disabled={cartItems.length === 0}
            onClick={handleCheckout}
          >
            Checkout
          </button>
        </div>
      </aside>

      {/* Success Modal */}
      <div className={`modal-overlay ${showSuccess ? 'active' : ''}`}>
        <div className="modal">
          <div className="modal-icon">✅</div>
          <h3>Order Placed!</h3>
          <p>Salamat sa imong order! Your food is being prepared.</p>
          <button className="modal-btn" onClick={closeSuccess}>
            Continue Shopping
          </button>
        </div>
      </div>
    </>
  )
}

export default Cart
