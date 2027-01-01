import React from 'react'

function Alerts({rovers}) {

    const alerts = [];

    rovers.forEach(rover => {
        // Low battery alert
        if (rover.battery < 20) {
            alerts.push({
                            rover: rover.id,
                            type: "LOW BATTERY",
                            message: `Battery level is ${rover.battery.toFixed(2)}%`
                        });
        }

        // High temperature alert
        if (rover.temperature > 35) {
            alerts.push({                
                            rover: rover.id,
                            type: "HIGH TEMPERATURE",
                            message: `Temperature is ${rover.temperature.toFixed(2)}°C`                
                        });
        }        

    });

    return (

        <section className="panel" id='alerts'>

            <div className="panel-title">
                <div>
                    <h2>System Alerts</h2>
                    <p>Rover safety and monitoring notifications</p>
                </div>
                <span className="alert-count">{alerts.length} Alerts </span>
            </div>

            <div className="alert-list">
                {alerts.length === 0 ? ( 
                                            <p>No active alerts. All systems normal.</p>
                                        )
                                        : 
                                        (
                                            alerts.map(alert => (
                                                <div key={alert.id} className="alert">
                                                    <h4>{alert.type}</h4>
                                                    <p>{alert.rover} - {alert.message}</p>
                                                </div>                                               
                                            ))

                )}

            </div>

        </section>

    );

}

export default Alerts
