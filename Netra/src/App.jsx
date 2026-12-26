import { useEffect } from 'react'
import './App.css'
import { startApp } from './script.js'
//import React from 'react'

function App() {

	useEffect(() => {
		startApp()
	}, [])

	return (
		<>
			<header className="topbar">
				<div className="brand">
					<div className="brand-logo">N</div>
					<div>
						<h1>NETRA</h1>
						<p><p>ROBOT CONTROL SYSTEM</p></p>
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
					<strong id="clock">--:--:--</strong>
				</div>
				<button type="button">+ Dispatch Mission</button>
			</header>

			<main className="page">
				<section className="kpi-grid">
					<article className="kpi-card">
						<span>ROVERS ONLINE</span>
						<h2 id="rovers-online">--</h2>
						<p>Active rover units</p>
					</article>
					<article className="kpi-card">
						<span>AVERAGE BATTERY</span>
						<h2 id="average-battery">--</h2>
					</article>
					<article className="kpi-card">
						<span>TOTAL DISTANCE</span>
						<h2 id="distance">--</h2>
					</article>
				</section>

				<section id="dashboard" className="section-heading">
					<div>
						<h2>Fleet Overview</h2>
						<p>Monitor all campus rover activities.</p>
					</div>
					<span className="live-tag">● LIVE MONITORING</span>
				</section>

				<section className="panel" id="fleet">
					<div className="panel-title">
						<div>
							<h2>Fleet Management</h2>
							<p>Campus rover information</p>
						</div>
						<input type="search" id="rover-search" placeholder="Search rover or zone..." />
					</div>
					<div className="table-container">
						<table>
							<thead>
								<tr>
									<th>Rover ID</th>
									<th>Zone</th>
									<th>Status</th>
									<th>Battery</th>
									<th>Temperature</th>
									<th>Sonar Distance</th>
									<th>Speed</th>
								</tr>
							</thead>
							<tbody id="fleet-body"></tbody>
						</table>
					</div>
				</section>
			</main>
		</>
	)
}

export default App