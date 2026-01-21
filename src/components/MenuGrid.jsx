import { foods } from '../data/foods'
import FoodCard from './FoodCard'
import './MenuGrid.css'

function MenuGrid({ activeCategory }) {
  const filteredFoods =
    activeCategory === 'all'
      ? foods
      : foods.filter((food) => food.category === activeCategory)

  return (
    <section className="menu" id="menu">
      <div className="container">
        <h2 className="section-title">Our Menu</h2>
        <div className="menu-grid">
          {filteredFoods.map((food, index) => (
            <div key={food.id} style={{ animationDelay: `${index * 0.1}s` }}>
              <FoodCard food={food} />
            </div>
          ))}
        </div>
        {filteredFoods.length === 0 && (
          <p className="no-items">No items found in this category</p>
        )}
      </div>
    </section>
  )
}

export default MenuGrid
