import { categories } from '../data/foods'
import './Categories.css'

function Categories({ activeCategory, setActiveCategory }) {
  return (
    <section className="categories" id="categories">
      <div className="container">
        <h2 className="section-title">Categories</h2>
        <div className="category-tabs">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`category-tab ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              <span className="tab-icon">{category.icon}</span>
              <span className="tab-text">{category.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories
