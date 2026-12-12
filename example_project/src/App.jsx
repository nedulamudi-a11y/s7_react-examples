
import './App.css'

function App() {
  

  return (
    <>
    
    
<title>NETRA Robot Monitoring System</title>
  <body> 
 <header class="topbar">
  <div class="brand">
    <div class="brand-logo">N</div>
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
   <div class="header-right">
    <span class="online-dot"></span>
    <span>SYSTEM ONLINE</span>
    <strong id="clock">--:--:--</strong>
  </div>
  <button id="dispatch-open" type="button">
    + Dispatch Mission</button>
</header>

</body>


</>
  )
}

export default App