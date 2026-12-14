function updateClock() {

    const clock = document.getElementById("clock");

    if (clock) {

        clock.textContent = new Date().toLocaleTimeString(
            "en-US",
            {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            }
        );

    }

}


// 7. INITIALIZE DASHBOARD

document.addEventListener("DOMContentLoaded", function () {

    console.log("NETRA Dashboard Started");

    setupSearch();

    updateDashboard();

    updateClock();

    setInterval(updateClock, 1000);

});