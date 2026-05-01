import './App.css'

function App() {
  return (
    <>
      <header>
        <div className="container">
          <h1 className="logo">BikeShare</h1>
          <nav>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <section id="hero">
        <div className="container">
          <h1>Rent Your Perfect Ride</h1>
          <p>Discover the freedom of two-wheel transport for work, leisure, and group adventures.</p>
          <button className="cta-button">Get Started</button>
        </div>
      </section>

      <section id="services">
        <div className="container">
          <h2>Our Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <h3>For Work</h3>
              <p>Reliable bikes for your daily commute. Eco-friendly and efficient transportation.</p>
            </div>
            <div className="service-card">
              <h3>For Riding</h3>
              <p>Explore the city or countryside with our comfortable and durable bikes.</p>
            </div>
            <div className="service-card">
              <h3>Group Excursions</h3>
              <p>Perfect for team building, family outings, or adventure groups.</p>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <p>&copy; 2026 BikeShare. All rights reserved.</p>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
