import React, { useState, useEffect } from 'react'
import './ParkingManager.css'

function ParkingManager({ onBack }) {
  const [currentView, setCurrentView] = useState('menu') // 'menu', 'entry', 'exit', 'parking-grid'
  const [vehicleNumber, setVehicleNumber] = useState('')
  const [vehicleType, setVehicleType] = useState('')
  const [selectedSpot, setSelectedSpot] = useState(null)
  const [parkingSpots, setParkingSpots] = useState([])
  const [parkedVehicles, setParkedVehicles] = useState({})
  const [entryTime, setEntryTime] = useState(null)
  const [bill, setBill] = useState(null)

  // Initialize parking spots (150 total spots)
  useEffect(() => {
    const spots = []
    for (let i = 1; i <= 150; i++) {
      spots.push({
        id: i,
        type: i <= 100 ? '4-wheeler' : '2-wheeler', // First 100 for 4-wheelers, last 50 for 2-wheelers
        occupied: false,
        vehicleNumber: null,
        entryTime: null
      })
    }
    setParkingSpots(spots)
  }, [])

  const handleVehicleScan = () => {
    // Simulate vehicle scanning and type detection
    const mockVehicleNumber = `MH${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`
    const mockVehicleType = Math.random() > 0.6 ? '2-wheeler' : '4-wheeler'
    
    setVehicleNumber(mockVehicleNumber)
    setVehicleType(mockVehicleType)
    setCurrentView('parking-grid')
  }

  const handleSpotSelection = (spotId) => {
    const spot = parkingSpots.find(s => s.id === spotId)
    if (spot && !spot.occupied && spot.type === vehicleType) {
      setSelectedSpot(spotId)
    }
  }

  const confirmParking = () => {
    if (selectedSpot) {
      const now = new Date()
      const updatedSpots = parkingSpots.map(spot => 
        spot.id === selectedSpot 
          ? { ...spot, occupied: true, vehicleNumber, entryTime: now }
          : spot
      )
      
      setParkingSpots(updatedSpots)
      setParkedVehicles({
        ...parkedVehicles,
        [vehicleNumber]: {
          spotId: selectedSpot,
          type: vehicleType,
          entryTime: now
        }
      })
      
      alert(`Vehicle ${vehicleNumber} parked successfully at spot ${selectedSpot}!`)
      setCurrentView('menu')
      setVehicleNumber('')
      setVehicleType('')
      setSelectedSpot(null)
    }
  }

  const handleExitScan = () => {
    // Simulate exit scanning
    const mockVehicleNumber = `MH${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`
    setVehicleNumber(mockVehicleNumber)
    
    // Find the vehicle in parked vehicles
    const vehicle = parkedVehicles[mockVehicleNumber]
    if (vehicle) {
      const now = new Date()
      const entryTime = new Date(vehicle.entryTime)
      const hours = Math.max(1, Math.ceil((now - entryTime) / (1000 * 60 * 60))) // Minimum 1 hour
      
      const rate = vehicle.type === '2-wheeler' ? 20 : 40
      const totalAmount = hours * rate
      
      setBill({
        vehicleNumber: mockVehicleNumber,
        type: vehicle.type,
        spotId: vehicle.spotId,
        entryTime: entryTime.toLocaleString(),
        exitTime: now.toLocaleString(),
        hours,
        rate,
        totalAmount
      })
      
      // Free up the parking spot
      const updatedSpots = parkingSpots.map(spot => 
        spot.id === vehicle.spotId 
          ? { ...spot, occupied: false, vehicleNumber: null, entryTime: null }
          : spot
      )
      setParkingSpots(updatedSpots)
      
      // Remove from parked vehicles
      const updatedParkedVehicles = { ...parkedVehicles }
      delete updatedParkedVehicles[mockVehicleNumber]
      setParkedVehicles(updatedParkedVehicles)
      
      setCurrentView('bill')
    } else {
      alert('Vehicle not found in parking records!')
      setCurrentView('menu')
    }
  }

  const getSpotColor = (spot) => {
    if (spot.occupied) return '#ff4757' // Red for occupied
    if (selectedSpot === spot.id) return '#ffa502' // Orange for selected
    return '#2ed573' // Green for available
  }

  const getSpotIcon = (spot) => {
    if (spot.type === '2-wheeler') return '🏍️'
    return '🚗'
  }

  const renderMenu = () => (
    <div className="parking-menu">
      <h2>Parking Management System</h2>
      <div className="menu-options">
        <button className="menu-btn entry-btn" onClick={() => setCurrentView('entry')}>
          <span className="btn-icon">🚗</span>
          New Parking Entry
        </button>
        <button className="menu-btn exit-btn" onClick={() => setCurrentView('exit')}>
          <span className="btn-icon">🚪</span>
          Vehicle Exit
        </button>
        <button className="menu-btn grid-btn" onClick={() => setCurrentView('parking-grid')}>
          <span className="btn-icon">🗺️</span>
          View Parking Grid
        </button>
        <button className="menu-btn back-btn" onClick={onBack}>
          <span className="btn-icon">⬅️</span>
          Back to Dashboard
        </button>
      </div>
    </div>
  )

  const renderEntry = () => (
    <div className="entry-screen">
      <h2>Vehicle Entry</h2>
      <div className="scan-section">
        <div className="scanner-box">
          <div className="scanner-line"></div>
          <p>Position vehicle for scanning...</p>
        </div>
        <button className="scan-btn" onClick={handleVehicleScan}>
          Scan Vehicle
        </button>
      </div>
      <button className="back-btn" onClick={() => setCurrentView('menu')}>
        Back to Menu
      </button>
    </div>
  )

  const renderParkingGrid = () => (
    <div className="parking-grid-screen">
      <h2>Select Parking Spot</h2>
      <div className="vehicle-info">
        <p><strong>Vehicle Number:</strong> {vehicleNumber}</p>
        <p><strong>Vehicle Type:</strong> {vehicleType}</p>
        <p><strong>Rate:</strong> ₹{vehicleType === '2-wheeler' ? '20' : '40'} per hour</p>
      </div>
      
      <div className="parking-grid">
        {parkingSpots.map(spot => (
          <div
            key={spot.id}
            className={`parking-spot ${spot.occupied ? 'occupied' : 'available'} ${selectedSpot === spot.id ? 'selected' : ''}`}
            style={{ backgroundColor: getSpotColor(spot) }}
            onClick={() => handleSpotSelection(spot.id)}
          >
            <div className="spot-icon">{getSpotIcon(spot)}</div>
            <div className="spot-number">{spot.id}</div>
            <div className="spot-type">{spot.type}</div>
            {spot.occupied && <div className="occupied-indicator">OCCUPIED</div>}
          </div>
        ))}
      </div>
      
      <div className="grid-actions">
        <button 
          className="confirm-btn" 
          onClick={confirmParking}
          disabled={!selectedSpot}
        >
          Confirm Parking
        </button>
        <button className="back-btn" onClick={() => setCurrentView('menu')}>
          Back to Menu
        </button>
      </div>
    </div>
  )

  const renderExit = () => (
    <div className="exit-screen">
      <h2>Vehicle Exit</h2>
      <div className="scan-section">
        <div className="scanner-box">
          <div className="scanner-line"></div>
          <p>Position vehicle for scanning...</p>
        </div>
        <button className="scan-btn" onClick={handleExitScan}>
          Scan Vehicle
        </button>
      </div>
      <button className="back-btn" onClick={() => setCurrentView('menu')}>
        Back to Menu
      </button>
    </div>
  )

  const renderBill = () => (
    <div className="bill-screen">
      <h2>Parking Bill</h2>
      <div className="bill-details">
        <div className="bill-header">
          <h3>Smart Parking System</h3>
          <p>Bill Generated: {new Date().toLocaleString()}</p>
        </div>
        
        <div className="bill-content">
          <div className="bill-row">
            <span>Vehicle Number:</span>
            <span>{bill.vehicleNumber}</span>
          </div>
          <div className="bill-row">
            <span>Vehicle Type:</span>
            <span>{bill.type}</span>
          </div>
          <div className="bill-row">
            <span>Parking Spot:</span>
            <span>{bill.spotId}</span>
          </div>
          <div className="bill-row">
            <span>Entry Time:</span>
            <span>{bill.entryTime}</span>
          </div>
          <div className="bill-row">
            <span>Exit Time:</span>
            <span>{bill.exitTime}</span>
          </div>
          <div className="bill-row">
            <span>Duration:</span>
            <span>{bill.hours} hour(s)</span>
          </div>
          <div className="bill-row">
            <span>Rate:</span>
            <span>₹{bill.rate} per hour</span>
          </div>
          <div className="bill-row total">
            <span>Total Amount:</span>
            <span>₹{bill.totalAmount}</span>
          </div>
        </div>
        
        <div className="bill-actions">
          <button className="print-btn">Print Bill</button>
          <button className="back-btn" onClick={() => setCurrentView('menu')}>
            Back to Menu
          </button>
        </div>
      </div>
    </div>
  )

  const renderViewOnlyGrid = () => (
    <div className="parking-grid-screen">
      <h2>Parking Grid Overview</h2>
      <div className="legend">
        <div className="legend-item">
          <div className="legend-color green"></div>
          <span>Available</span>
        </div>
        <div className="legend-item">
          <div className="legend-color red"></div>
          <span>Occupied</span>
        </div>
      </div>
      
      <div className="parking-grid">
        {parkingSpots.map(spot => (
          <div
            key={spot.id}
            className={`parking-spot ${spot.occupied ? 'occupied' : 'available'}`}
            style={{ backgroundColor: getSpotColor(spot) }}
          >
            <div className="spot-icon">{getSpotIcon(spot)}</div>
            <div className="spot-number">{spot.id}</div>
            <div className="spot-type">{spot.type}</div>
            {spot.occupied && <div className="occupied-indicator">OCCUPIED</div>}
          </div>
        ))}
      </div>
      
      <button className="back-btn" onClick={() => setCurrentView('menu')}>
        Back to Menu
      </button>
    </div>
  )

  switch (currentView) {
    case 'entry':
      return renderEntry()
    case 'parking-grid':
      return vehicleNumber ? renderParkingGrid() : renderViewOnlyGrid()
    case 'exit':
      return renderExit()
    case 'bill':
      return renderBill()
    default:
      return renderMenu()
  }
}

export default ParkingManager

