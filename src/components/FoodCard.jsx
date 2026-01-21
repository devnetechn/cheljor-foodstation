import { useCart } from '../context/CartContext'
import './FoodCard.css'

function FoodCard({ food }) {
  const { addToCart } = useCart()

  return (
    <div className="food-card">
      <div className="food-image">
        <span className="food-emoji">{food.icon}</span>
        {food.badge && <span className="food-badge">{food.badge}</span>}
      </div>
      <div className="food-info">
        <span className="food-category">{food.category}</span>
        <h3 className="food-name">{food.name}</h3>
        <p className="food-desc">{food.description}</p>
        <div className="food-footer">
          <span className="food-price">₱{food.price.toFixed(2)}</span>
          <button className="add-btn" onClick={() => addToCart(food)}>
            +
          </button>
        </div>
      </div>
    </div>
  )
}

export default FoodCard
