import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'
import AdminDashboard from './AdminDashboard'

function App() {
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showSignupModal, setShowSignupModal] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loginData, setLoginData] = useState({ employeeId: '', password: '' })
  const [signupData, setSignupData] = useState({ 
    name: '', 
    mobile: '',
    dob: '',
    address: '',
    email: '', 
    password: '', 
    confirmPassword: '',
    gender: ''
  })

  const defaultCredentials = {
    employeeId: 'EMP001',
    password: 'admin123'
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    if (loginData.employeeId === defaultCredentials.employeeId && loginData.password === defaultCredentials.password) {
      alert('Login successful!')
      setShowLoginModal(false)
      setIsLoggedIn(true)
      setLoginData({ employeeId: '', password: '' })
    } else {
      alert('Invalid credentials!')
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
  }

  const handleSignupSubmit = (e) => {
    e.preventDefault()
    if (signupData.password !== signupData.confirmPassword) {
      alert('Passwords do not match!')
      return
    }
    if (!signupData.gender) {
      alert('Please select a gender!')
      return
    }
    alert('Registration successful!')
    setShowSignupModal(false)
    setSignupData({ 
      name: '', 
      mobile: '',
      dob: '',
      address: '',
      email: '', 
      password: '', 
      confirmPassword: '',
      gender: ''
    })
  }


  // Show admin dashboard if logged in
  if (isLoggedIn) {
    return <AdminDashboard onLogout={handleLogout} />
  }

  return (
    <>
      <div>
        <nav className='navbar'>
          <div className='logo'>
            <img src='./images/logo.svg' alt="logo" />
          </div>
          
          <div className='user'>
            <button onClick={() => setShowLoginModal(true)}>Login</button>
            <button onClick={() => setShowSignupModal(true)}>signup</button>
          </div>
        </nav>
        
        <main className='home-body'>
          <div className='home-content'>
            <h1 className='home-title'>Smart Parking System</h1>
            <p className='home-subtitle'>Find and reserve parking spots with ease</p>
            <div className='home-buttons'>
              <button className='home-btn login-btn' onClick={() => setShowLoginModal(true)}>Login</button>
              <button className='home-btn signup-btn' onClick={() => setShowSignupModal(true)}>Sign Up</button>
            </div>
          </div>
        </main>

        {/* Login Modal */}
        {showLoginModal && (
          <div className='modal-overlay' onClick={() => setShowLoginModal(false)}>
            <div className='modal' onClick={(e) => e.stopPropagation()}>
              <div className='modal-header'>
                <h2>Login</h2>
                <button className='close-btn' onClick={() => setShowLoginModal(false)}>×</button>
              </div>
              <form onSubmit={handleLoginSubmit} className='modal-form'>
                <div className='form-group'>
                  <label>Employee ID:</label>
                  <input
                    type='text'
                    value={loginData.employeeId}
                    onChange={(e) => setLoginData({...loginData, employeeId: e.target.value})}
                    required
                  />
                </div>
                <div className='form-group'>
                  <label>Password:</label>
                  <input
                    type='password'
                    value={loginData.password}
                    onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                    required
                  />
                </div>
                <button type='submit' className='submit-btn'>Login</button>
              </form>
            </div>
          </div>
        )}

        {/* Signup Modal */}
        {showSignupModal && (
          <div className='modal-overlay' onClick={() => setShowSignupModal(false)}>
            <div className='modal signup-modal' onClick={(e) => e.stopPropagation()}>
              <div className='modal-header'>
                <h2>Sign Up</h2>
                <button className='close-btn' onClick={() => setShowSignupModal(false)}>×</button>
              </div>
              <form onSubmit={handleSignupSubmit} className='modal-form'>
                <div className='form-row'>
                  <div className='form-group'>
                    <label>Name:</label>
                    <input
                      type='text'
                      value={signupData.name}
                      onChange={(e) => setSignupData({...signupData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className='form-group'>
                    <label>Mobile:</label>
                    <input
                      type='tel'
                      value={signupData.mobile}
                      onChange={(e) => setSignupData({...signupData, mobile: e.target.value})}
                      required
                    />
                  </div>
                </div>
                
                <div className='form-row'>
                  <div className='form-group'>
                    <label>DOB:</label>
                    <input
                      type='date'
                      value={signupData.dob}
                      onChange={(e) => setSignupData({...signupData, dob: e.target.value})}
                      required
                    />
                  </div>
                  <div className='form-group'>
                    <label>Gender:</label>
                    <div className='radio-group'>
                      <label className='radio-label'>
                        <input
                          type='radio'
                          name='gender'
                          value='Male'
                          checked={signupData.gender === 'Male'}
                          onChange={(e) => setSignupData({...signupData, gender: e.target.value})}
                        />
                        <span>Male</span>
                      </label>
                      <label className='radio-label'>
                        <input
                          type='radio'
                          name='gender'
                          value='Female'
                          checked={signupData.gender === 'Female'}
                          onChange={(e) => setSignupData({...signupData, gender: e.target.value})}
                        />
                        <span>Female</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div className='form-group'>
                  <label>Residential Address:</label>
                  <textarea
                    value={signupData.address}
                    onChange={(e) => setSignupData({...signupData, address: e.target.value})}
                    required
                    rows={2}
                  />
                </div>

                <div className='form-group'>
                  <label>Personal Email:</label>
                  <input
                    type='email'
                    value={signupData.email}
                    onChange={(e) => setSignupData({...signupData, email: e.target.value})}
                    required
                  />
                </div>

                <div className='form-row'>
                  <div className='form-group'>
                    <label>Password:</label>
                    <input
                      type='password'
                      value={signupData.password}
                      onChange={(e) => setSignupData({...signupData, password: e.target.value})}
                      required
                    />
                  </div>
                  <div className='form-group'>
                    <label>Confirm Password:</label>
                    <input
                      type='password'
                      value={signupData.confirmPassword}
                      onChange={(e) => setSignupData({...signupData, confirmPassword: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <button type='submit' className='submit-btn'>Signup</button>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default App
