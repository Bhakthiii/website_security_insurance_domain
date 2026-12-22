
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Register.css'

function Register() {

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  // Update input values
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

    setError('')
    setSuccess('')
  }

  // Validate and submit registration
  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setSuccess('')

    const {
      fullName,
      email,
      phone,
      password,
      confirmPassword
    } = formData

    // 1. Empty field validation
    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError('Please fill in all fields.')
      return
    }

    // 2. Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    // 3. Phone validation
    const phonePattern = /^\d{10}$/

    if (!phonePattern.test(phone)) {
      setError('Phone number must contain exactly 10 digits.')
      return
    }

    // 4. Password length validation
    if (password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    // 5. Confirm password validation
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    // 6. Send registration data to backend
    try {
      setLoading(true)

      const response = await fetch(
        'http://localhost:5000/api/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            fullName: fullName.trim(),
            email: email.trim().toLowerCase(),
            phone: phone,
            password: password
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Registration failed.')
        return
      }

      // Registration successful
      setSuccess(data.message || 'Account created successfully!')

      setFormData({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
      })

    } catch (error) {
      console.error('Registration Error:', error)

      setError(
        'Unable to connect to the server. Please try again.'
      )

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="register-page">

      <div className="register-card">

        <div className="register-logo">
          🛡️ SecureSure
        </div>

        <h1>Create Account</h1>

        <p className="register-subtitle">
          Create your secure insurance account
        </p>

        <form
          className="register-form"
          onSubmit={handleSubmit}
          noValidate
        >

          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleChange}
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter 10 digit phone number"
            value={formData.phone}
            onChange={handleChange}
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
          />

          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          {success && (
            <p className="form-success" role="status">
              {success}
            </p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

        </form>

        <p className="register-login">
          Already have an account?{' '}
          <Link to="/login">Login</Link>
        </p>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>

      </div>

    </div>
  )
}

export default Register
