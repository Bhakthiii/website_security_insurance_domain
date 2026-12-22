
import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoute() {
  const [isAuthenticated, setIsAuthenticated] = useState(null)

  useEffect(() => {
    const verifyAuthentication = async () => {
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

        if (response.ok) {
          setIsAuthenticated(true)
        } else {
          setIsAuthenticated(false)
        }

      } catch (error) {
        console.error('Authentication Error:', error)
        setIsAuthenticated(false)
      }
    }

    verifyAuthentication()
  }, [])

  if (isAuthenticated === null) {
    return (
      <div className="dashboard-page">
        <div className="empty-card">
          <h2>Verifying Authentication...</h2>
          <p>Please wait.</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
