import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Lami nga Pagkaon
          <br />
          Direct sa Imong Balay
        </h1>
        <p>Order your favorite meals with just a few clicks</p>
        <a href="#menu" className="hero-btn">
          Order Now
        </a>
      </div>
    </section>
  )
}

export default Hero
