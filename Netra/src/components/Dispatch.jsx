import React from 'react'
import './Dispatch.css'

function Dispatch() {

    function backToHome()
    {
        window.location.replace("/");
    }

    function save()
    {
        alert("Mission Dispatched Success");
        backToHome();
    }

  return (
    
      <div id="dispatch-modal" class="modal">

        <div class="modal-box">
                <div class="panel-title">
                        <h2>Dispatch New Mission</h2>
                        <button
                            id="dispatch-close"
                            class="close-btn"
                            type="button"
                            onClick={backToHome}
                        > × </button>
                </div>

            <label for="dispatch-rover"> Select Rover </label>

            <select id="dispatch-rover">
                <option value="">Select Rover</option>
                <option value="">R-01</option>
                <option value="">R-02</option>
                <option value="">R-03</option>
                <option value="">R-04</option>
                <option value="">R-05</option>
                <option value="">R-06</option>

            </select>


            <label for="destination"> Destination </label>

            <select id="destination">
                <option value="">Choose destination</option>
                <option>Library</option>
                <option>Admin Block</option>
                <option>R&D Block</option>
                <option>Hostel Gate</option>
                <option>Food Court</option>
                <option>Sports Arena</option>
            </select>

            <label for="mission-description"> Mission Description </label>

            <input
                id="mission-description"
                type="text"
                placeholder="Example: Deliver a package"
            />

            <p id="mission-message"></p>

            <button id="mission-submit" type="button" onClick={save}> Confirm Mission </button>
            <button id="back" type="button" onClick={backToHome}> Back to Home </button>

        </div>

    </div>
  )
}

export default Dispatch