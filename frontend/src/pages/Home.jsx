
import '../App.css'
import { Link } from 'react-router-dom'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="brand">
          <span className="brand-icon">🛡️</span>
          <span>Secure<span className="brand-highlight">Sure</span></span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#security">Security</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <Link to="/login" className="login-btn">
          Login
          </Link>
          <Link to="/register" className="signup-btn">
          Get Started
          </Link>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">🛡️ TRUST • SECURITY • PROTECTION</span>

            <h1>
              Your Insurance.
              <br />
              <span>Your Security.</span>
              <br />
              Our Priority.
            </h1>

            <p>
              Manage your insurance policies, track claims and
              protect your personal information through one
              secure and simple digital platform.
            </p>

            <div className="hero-actions">
              <button className="primary-btn">Explore Services →</button>
              <button className="secondary-btn">Learn More</button>
            </div>

            <div className="trust-info">
              <span>✓ Secure Access</span>
              <span>✓ Easy Management</span>
              <span>✓ Customer First</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="security-card">
              <div className="shield">🛡️</div>
              <h2>Security Center</h2>
              <p>Your information deserves strong protection.</p>

              <div className="security-status">
                <span className="status-dot"></span>
                Security features enabled
              </div>

              <div className="security-feature">
                <span>🔐</span>
                <div>
                  <strong>Secure Authentication</strong>
                  <small>Protected account access</small>
                </div>
              </div>

              <div className="security-feature">
                <span>🔒</span>
                <div>
                  <strong>Data Protection</strong>
                  <small>Responsible data handling</small>
                </div>
              </div>

              <div className="security-feature">
                <span>🛡️</span>
                <div>
                  <strong>Web Security</strong>
                  <small>Built with security in mind</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="services" id="services">
          <div className="section-heading">
            <span>OUR PLATFORM</span>
            <h2>Everything you need in one place</h2>
            <p>Simple insurance management with security at its core.</p>
          </div>

          <div className="service-grid">
            <div className="service-card">
              <div className="service-icon">📋</div>
              <h3>Policy Management</h3>
              <p>View and manage your insurance policy information.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">📁</div>
              <h3>Claims Tracking</h3>
              <p>Submit claims and follow their progress easily.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">👤</div>
              <h3>Customer Portal</h3>
              <p>Manage your profile and account information.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">🔐</div>
              <h3>Security Protection</h3>
              <p>Apply secure authentication and web protection practices.</p>
            </div>
          </div>
        </section>

        <section className="security-section" id="security">
          <div>
            <span className="eyebrow">SECURITY FIRST</span>
            <h2>Protection is not an option. It's a priority.</h2>
            <p>
              Our project focuses on safer web application
              development through authentication, input validation,
              secure session handling and security headers.
            </p>
          </div>
          <div className="security-points">
            <p>✓ Password hashing</p>
            <p>✓ XSS prevention</p>
            <p>✓ Secure cookie configuration</p>
            <p>✓ HTTP security headers</p>
          </div>
        </section>
      </main>

      <footer id="about">
        <div className="brand">
          🛡️ Secure<span className="brand-highlight">Sure</span>
        </div>
        <p>Website Security in the Insurance Domain</p>
        <small>Academic internship demonstration project © 2026</small>
      </footer>
    </div>
  )
}

export default App
