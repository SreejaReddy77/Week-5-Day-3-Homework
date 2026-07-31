function currentTime() {
  // Get the user's current local date and time
  let date = new Date();

  // Get current local hour, minutes, and seconds
  let hour = date.getHours();
  let min = date.getMinutes();
  let sec = date.getSeconds();

  // Set AM as the default
  let midday = "AM";

  // Determine whether the current time is AM or PM
  if (hour >= 12) {
    midday = "PM";
  }

  // Convert 24-hour time to 12-hour time
  if (hour > 12) {
    hour = hour - 12;
  }

  // Convert midnight hour 0 to 12
  if (hour === 0) {
    hour = 12;
  }

  // Add a leading zero to single-digit minutes
  if (min < 10) {
    min = "0" + min;
  }

  // Add a leading zero to single-digit seconds
  if (sec < 10) {
    sec = "0" + sec;
  }

  // Assemble the final time
  let time =
    hour + ":" + min + ":" + sec + ' <span class="ampm">' + midday + "</span>";

  // Display the current time on the homepage
  let timeOfDay = document.getElementById("timeofday");

  if (timeOfDay) {
    timeOfDay.innerHTML = time;
  }
}

// Display the time immediately when the page loads
currentTime();

// Update the clock every 1 second
setInterval(currentTime, 1000);
