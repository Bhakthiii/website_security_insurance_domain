
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Dashboard.css'

const insurancePlans = [
  {
    id: 1,
    name: 'Secure Life',
    category: 'Life Insurance',
    icon: '❤️',
    price: '₹499',
    period: '/month',
    coverage: '₹25 Lakhs',
    description: 'Financial protection and security for your family.',
    features: [
      'Life coverage up to ₹25 Lakhs',
      'Flexible premium options',
      'Family financial protection'
    ]
  },
  {
    id: 2,
    name: 'Health Plus',
    category: 'Health Insurance',
    icon: '🏥',
    price: '₹799',
    period: '/month',
    coverage: '₹10 Lakhs',
    description: 'Healthcare coverage for medical emergencies.',
    features: [
      'Medical coverage up to ₹10 Lakhs',
      'Hospitalization coverage',
      'Emergency medical support'
    ]
  },
  {
    id: 3,
    name: 'Drive Safe',
    category: 'Vehicle Insurance',
    icon: '🚗',
    price: '₹599',
    period: '/month',
    coverage: '₹5 Lakhs',
    description: 'Protection for your vehicle and safer journeys.',
    features: [
      'Vehicle damage protection',
      'Accident coverage',
      'Roadside assistance'
    ]
  }
]

function Dashboard() {
  const navigate = useNavigate()

  const [customer, setCustomer] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [loggingOut, setLoggingOut] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState(null)

  // FETCH CUSTOMER PROFILE
  useEffect(() => {
    const fetchCustomerProfile = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/api/auth/me',
          {
            method: 'GET',
            credentials: 'include',
            headers: {
              'Content-Type': 'application/json'
            }
          }
        )

        const data = await response.json()

        if (!response.ok) {
          if (response.status === 401) {
            navigate('/login')
            return
          }

          throw new Error(data.message || 'Unable to fetch profile')
        }

        setCustomer(data.customer)

      } catch (err) {
        console.error('Profile Fetch Error:', err)
        setError(err.message || 'Something went wrong')

      } finally {
        setLoading(false)
      }
    }

    fetchCustomerProfile()
  }, [navigate])

  // LOGOUT
  const handleLogout = async () => {
    if (loggingOut) return

    setLoggingOut(true)

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/logout',
        {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json'
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Logout failed')
      }

      localStorage.removeItem('securesureUser')
      navigate('/login', { replace: true })

    } catch (err) {
      console.error('Logout Error:', err)
      alert(err.message || 'Unable to logout. Please try again.')

    } finally {
      setLoggingOut(false)
    }
  }

  // LOADING SCREEN
  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="empty-card">
          <h2>Loading Your Dashboard...</h2>
          <p>Please wait while we fetch your profile.</p>
        </div>
      </div>
    )
  }

  // ERROR SCREEN
  if (error) {
    return (
      <div className="dashboard-page">
        <div className="empty-card">
          <h2>Unable to Load Dashboard</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard-page">

      <aside className="dashboard-sidebar">

        <div className="sidebar-brand">
          <span>🛡️</span>
          <h2>Secure<span>Sure</span></h2>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          <a href="#overview" className="active">🏠 Dashboard</a>
          <a href="#plans">🛡️ Insurance Plans</a>
          <a href="#policies">📋 My Policies</a>
          <a href="#claims">📑 My Claims</a>
          <a href="#profile">👤 My Profile</a>
        </nav>

        <div className="sidebar-help">
          <span>💬</span>
          <h3>Need Help?</h3>
          <p>We are here to support you.</p>
        </div>

        <button
          onClick={handleLogout}
          className="logout-btn"
          disabled={loggingOut}
        >
          {loggingOut ? 'Logging out...' : '↪ Logout'}
        </button>

      </aside>

      <main className="dashboard-main">

        {/* HEADER */}
        <header className="dashboard-header">

          <div>
            <span className="dashboard-tag">CUSTOMER PORTAL</span>
            <h1>Dashboard Overview</h1>
            <p>Welcome to your personal insurance space.</p>
          </div>

          <div className="header-profile">
            <div className="profile-avatar">👤</div>
            <div>
              <strong>{customer?.fullName || 'Customer'}</strong>
              <small>Customer Account</small>
            </div>
          </div>

        </header>

        {/* WELCOME SECTION */}
        <section className="dashboard-welcome" id="overview">

          <div className="welcome-content">
            <span>YOUR SECURITY, OUR PRIORITY</span>

            <h2>
              Welcome back
              {customer?.fullName ? `, ${customer.fullName}` : ''}! 👋
            </h2>

            <p>
              Protect what matters most. Manage your policies
              and track your insurance journey with ease.
            </p>

            <button
              onClick={() => {
                document.getElementById('plans')?.scrollIntoView({
                  behavior: 'smooth'
                })
              }}
              className="welcome-btn"
            >
              Explore Insurance Plans →
            </button>
          </div>

          <div className="welcome-art">🛡️</div>

        </section>

        {/* DASHBOARD STATISTICS */}
        <section className="dashboard-stats">

          <div className="stat-card stat-purple">
            <div className="stat-icon">📋</div>
            <p>Total Policies</p>
            <h2>0</h2>
            <small>Your insurance portfolio</small>
          </div>

          <div className="stat-card stat-blue">
            <div className="stat-icon">🛡️</div>
            <p>Active Policies</p>
            <h2>0</h2>
            <small>Currently protected</small>
          </div>

          <div className="stat-card stat-orange">
            <div className="stat-icon">⏳</div>
            <p>Pending Claims</p>
            <h2>0</h2>
            <small>Awaiting approval</small>
          </div>

          <div className="stat-card stat-green">
            <div className="stat-icon">✅</div>
            <p>Approved Claims</p>
            <h2>0</h2>
            <small>Successfully processed</small>
          </div>

        </section>

        {/* INSURANCE PLANS */}
        <section className="dashboard-section" id="plans">

          <div className="section-heading">
            <div>
              <h2>Explore Insurance Plans</h2>
              <p>Choose protection that suits your needs.</p>
            </div>

            <span className="section-badge">3 Plans Available</span>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '20px',
            marginTop: '20px'
          }}>

            {insurancePlans.map((plan) => (

              <div
                key={plan.id}
                style={{
                  background: '#ffffff',
                  padding: '25px',
                  borderRadius: '18px',
                  boxShadow: '0 5px 20px rgba(40, 50, 100, 0.08)',
                  border: '1px solid #eeeeff'
                }}
              >

                <div style={{
                  fontSize: '35px',
                  marginBottom: '15px'
                }}>
                  {plan.icon}
                </div>

                <p style={{
                  color: '#6c63d9',
                  fontSize: '13px',
                  fontWeight: 'bold'
                }}>
                  {plan.category}
                </p>

                <h3 style={{
                  color: '#172554',
                  margin: '10px 0'
                }}>
                  {plan.name}
                </h3>

                <h2 style={{
                  color: '#5045cd',
                  margin: '15px 0'
                }}>
                  {plan.price}
                  <small style={{
                    fontSize: '13px',
                    color: '#777',
                    fontWeight: 'normal'
                  }}>
                    {plan.period}
                  </small>
                </h2>

                <p style={{
                  color: '#777',
                  fontSize: '14px',
                  minHeight: '45px',
                  lineHeight: '1.5'
                }}>
                  {plan.description}
                </p>

                <p style={{
                  margin: '15px 0',
                  color: '#172554',
                  fontWeight: 'bold'
                }}>
                  Coverage: {plan.coverage}
                </p>

                <button
                  onClick={() => setSelectedPlan(plan)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: 'none',
                    borderRadius: '9px',
                    background: 'linear-gradient(90deg, #5546d8, #399fe5)',
                    color: 'white',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  View Details →
                </button>

              </div>

            ))}

          </div>

        </section>

        {/* MY POLICIES */}
        <section className="dashboard-section" id="policies">

          <div className="section-heading">
            <div>
              <h2>My Insurance Policies</h2>
              <p>Your protection plans in one place.</p>
            </div>

            <span className="section-badge">0 Policies</span>
          </div>

          <div className="empty-card">
            <div className="empty-icon">📄</div>
            <h3>No Policies Yet</h3>
            <p>Your purchased insurance policies will appear here.</p>
          </div>

        </section>

        {/* MY CLAIMS */}
        <section className="dashboard-section" id="claims">

          <div className="section-heading">
            <div>
              <h2>My Claims</h2>
              <p>Track your insurance claim requests.</p>
            </div>

            <span className="section-badge">0 Claims</span>
          </div>

          <div className="empty-card">
            <div className="empty-icon">📑</div>
            <h3>No Claims Found</h3>
            <p>Your claim history and status will appear here.</p>
          </div>

        </section>

        {/* MY PROFILE */}
        <section className="dashboard-section" id="profile">

          <div className="section-heading">
            <div>
              <h2>My Profile</h2>
              <p>Your registered account information.</p>
            </div>
          </div>

          <div className="profile-card">

            <div className="profile-avatar large">👤</div>

            <div className="profile-details">
              <h3>{customer?.fullName || 'Customer'}</h3>
              <p>{customer?.email || 'Email not available'}</p>
              <p>Phone: {customer?.phone || 'Not available'}</p>
              <span>Verified Customer Account</span>
            </div>

          </div>

        </section>

        {/* FOOTER */}
        <footer className="dashboard-footer">
          <p>
            © 2026 SecureSure Insurance |
            Your Trust, Our Protection 🛡️
          </p>
        </footer>

      </main>

      {/* PLAN DETAILS MODAL */}
      {selectedPlan && (

        <div
          onClick={() => setSelectedPlan(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(10, 15, 40, 0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            zIndex: 9999
          }}
        >

          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              background: 'white',
              padding: '30px',
              borderRadius: '18px',
              width: '100%',
              maxWidth: '430px',
              boxShadow: '0 15px 50px rgba(0,0,0,0.2)'
            }}
          >

            <div style={{
              fontSize: '40px',
              marginBottom: '10px'
            }}>
              {selectedPlan.icon}
            </div>

            <h2 style={{ color: '#172554' }}>
              {selectedPlan.name}
            </h2>

            <p style={{
              color: '#6c63d9',
              margin: '8px 0 15px'
            }}>
              {selectedPlan.category}
            </p>

            <h2 style={{ color: '#5045cd' }}>
              {selectedPlan.price}
              <small style={{
                fontSize: '14px',
                color: '#777'
              }}>
                {selectedPlan.period}
              </small>
            </h2>

            <p style={{
              color: '#666',
              margin: '15px 0'
            }}>
              {selectedPlan.description}
            </p>

            <h4>Plan Features</h4>

            <ul style={{
              paddingLeft: '22px',
              margin: '12px 0',
              lineHeight: '2',
              color: '#444'
            }}>
              {selectedPlan.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>

            <p style={{
              fontWeight: 'bold',
              margin: '15px 0',
              color: '#172554'
            }}>
              Coverage: {selectedPlan.coverage}
            </p>

            <p style={{
              fontSize: '12px',
              color: '#888',
              marginBottom: '18px'
            }}>
              Demonstration plan only. Actual purchase functionality
              is not connected yet.
            </p>

            <button
              onClick={() => setSelectedPlan(null)}
              style={{
                width: '100%',
                padding: '12px',
                background: '#5546d8',
                color: 'white',
                border: 'none',
                borderRadius: '9px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>
  )
}

export default Dashboard
