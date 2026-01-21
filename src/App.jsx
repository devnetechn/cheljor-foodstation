import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Categories from './components/Categories'
import MenuGrid from './components/MenuGrid'
import Cart from './components/Cart'
import './App.css'

function App() {
  const [activeCategory, setActiveCategory] = useState('all')

  return (
    <div className="app">
      <Header />
      <Hero />
      <Categories
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />
      <MenuGrid activeCategory={activeCategory} />
      <Cart />
      <footer className="footer">
        <p>&copy; 2024 Cheljor Foodstation. Lami kaayo!</p>
      </footer>
    </div>
  )
}

export default App
