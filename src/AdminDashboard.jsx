import React, { useState } from 'react'
import './AdminDashboard.css'
import ParkingManager from './ParkingManager'

function AdminDashboard({ onLogout }) {
  const [showParkingManager, setShowParkingManager] = useState(false)

  if (showParkingManager) {
    return <ParkingManager onBack={() => setShowParkingManager(false)} />
  }

  return (
    <div className="admin-dashboard">
      <nav className="admin-navbar">
        <div className="admin-logo">
          <img src='./images/logo.svg' alt="logo" />
          <h1>Smart Parking Admin</h1>
        </div>
        <div className="admin-actions">
          <span className="welcome-text">Welcome, Admin!</span>
          <button className="logout-btn" onClick={onLogout}>Logout</button>
        </div>
      </nav>

      <main className="dashboard-main">
        <div className="dashboard-header">
          <h2>Dashboard Overview</h2>
          <p>Manage your smart parking system efficiently</p>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon">🚗</div>
            <div className="stat-content">
              <h3>Total Parking Spots</h3>
              <p className="stat-number">150</p>
              <span className="stat-label">Available</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <h3>Occupied Spots</h3>
              <p className="stat-number">89</p>
              <span className="stat-label">Currently in use</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <h3>Today's Revenue</h3>
              <p className="stat-number">₹2,04,500</p>
              <span className="stat-label">Total earnings</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🅿️</div>
            <div className="stat-content">
              <h3>Available Spots</h3>
              <p className="stat-number">61</p>
              <span className="stat-label">Ready for parking</span>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          <div className="parking-management-section">
            <button className="parking-management-btn" onClick={() => setShowParkingManager(true)}>
              <div className="btn-content">
                <span className="btn-icon">🚗</span>
                <div className="btn-text">
                  <h3>Parking Management</h3>
                  <p>Manage vehicle entries, exits, and parking allocation</p>
                </div>
                <span className="btn-arrow">→</span>
              </div>
            </button>
          </div>

          <div className="content-section">
            <h3>Recent Activities</h3>
            <div className="activity-list">
              <div className="activity-item clickable" onClick={() => setShowParkingManager(true)}>
                <div className="activity-icon">🚗</div>
                <div className="activity-text">
                  <p>New parking reservation made</p>
                  <span>2 minutes ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon">💳</div>
                <div className="activity-text">
                  <p>Payment received - ₹1,250</p>
                  <span>5 minutes ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon">🚪</div>
                <div className="activity-text">
                  <p>Vehicle exited parking lot</p>
                  <span>8 minutes ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminDashboard
