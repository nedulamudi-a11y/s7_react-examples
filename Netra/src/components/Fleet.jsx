import { useState } from 'react'

function Fleet({ rovers }) {
	const [searchText, setSearchText] = useState("");

	const filteredRovers = rovers.filter((rover) => {
		return rover.id.toLowerCase().includes(searchText.toLowerCase());
	});

	return (
		<section className="panel" id="fleet">
			<div className="panel-title">
				<div>
					<h2>Fleet Management</h2>
					<p>Campus rover information</p>
				</div>
				<input
					type="search"
					id="rover-search"
					placeholder="Search rover..."
					value={searchText}
					onChange={(event) => setSearchText(event.target.value)}
				/>
			</div>
			<div className="table-container">
				<table>
					<thead>
						<tr>
							<th>Rover ID</th>
							<th>Zone</th>
							<th>Status</th>
							<th>Battery</th>
						</tr>
					</thead>
					<tbody>
						{filteredRovers.map((rover) => (
							<tr key={rover.id}>
								<td>{rover.id}</td>
								<td>{rover.zone}</td>
								<td>{rover.status}</td>
								<td>{rover.battery.toFixed(2)}%</td>
							</tr>
						))}
						{filteredRovers.length === 0 && (
							<tr>
								<td colSpan="4">No matching rover found.</td>
							</tr>
						)}
					</tbody>
				</table>
			</div>
		</section>
	);
}

export default Fleet