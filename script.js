const CurrentTime = document.getElementById("currentTime");

function updateTime() {
    // Display current time in milliseconds (Date.now())
    CurrentTime.textContent = Date.now();
}

updateTime();

// Update every second
setInterval(updateTime, 1000);