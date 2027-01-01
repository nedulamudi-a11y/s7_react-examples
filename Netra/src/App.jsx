import { useState, useEffect } from 'react'
import Header from './components/Header'
import { initialRovers } from './data/rovers'
import Kpi from './components/Kpi'
import Dashboard from './components/Dashboard'
import Fleet from './components/Fleet'
import './App.css'
import Alerts from './components/Alerts'
import roverCRUD from './components/roverCRUD'
import Login from './components/Login'

function App() {
	const [rovers, setRovers] = useState(initialRovers);

	// Simulate rover telemetry
	useEffect(() => {
		const timer = setInterval(() => {
			setRovers(previousRovers => {
				return previousRovers.map(rover => ({
					...rover,
					battery: Math.max(0, rover.battery - Math.random() * 0.2),
					temperature: rover.temperature + (Math.random() - 0.5) * 0.5
				}));
			});
		}, 2000);
		return () => clearInterval(timer);
	}, []);

	
		const [currentUser, setCurrentUser] = useState(null);
		const handleLogin = (user) => {
			setCurrentUser(user);
		};
		const handleLogout = () => {
			setCurrentUser(null);
		}
		if (!currentUser) {
			return <Login onLogin={handleLogin} />;
		}
		return (
			<div className="app-container">
				<div className="user-info">
					<header></header>
				<div>
				Welcome, <strong>{currentUser}</strong>
				{" "}({currentUser.role.toUpperCase()})
			</div>
			<button onClick={handleLogout} className='logout'>
				Logout
			</button>
			</div>
		

	

			<Header></Header>
			<main className='page'>
				<Kpi rovers={rovers}></Kpi>
				<Dashboard></Dashboard>
				<Fleet rovers={rovers}></Fleet>
				<Alerts rovers={rovers}></Alerts>
				{currentUser.role === 'admin' &&  (
					<RoverCRUD rovers={rovers} setRovers={setRovers}></RoverCRUD>
				)}
			</main>
			<footer>
				&copy; 2026 NETRA All rights reserved by Dr. velmurugan A K
			</footer>
			</div>
	
	)
}

export default App