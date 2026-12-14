import { useState, useEffect } from 'react'
import './App.css'

function App() {

  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <>
      <header className="topbar">

        <div className="brand">
          <div className="brand-logo">N</div>
          <div>
            <h1>NETRA</h1>
            <p>ROBOT MISSION CONTROL</p>
          </div>
        </div>

        <nav>
          <a href="#dashboard">Dashboard</a>
          <a href="#fleet">Fleet</a>
          <a href="#telemetry">Telemetry</a>
          <a href="#alerts">Alerts</a>
        </nav>

        <div className="header-right">
          <span className="online-dot"></span>
          <span>SYSTEM ONLINE</span>
          <strong>{time.toLocaleTimeString()}</strong>
        </div>

        <button
          id="dispatch-open"
          type="button"
          onClick={() => alert('Dispatch Mission clicked!')}
        >
          + Dispatch Mission
        </button>

      </header>
    </>
  )
}

export default App