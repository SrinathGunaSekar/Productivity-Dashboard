const greeting = document.getElementById("greeting");
const date = document.getElementById("date");
const clock = document.getElementById("clock");

const formatBtn = document.getElementById("formatBtn");
const themeBtn = document.getElementById("themeBtn");
const timezone = document.getElementById("timezone");

const stopwatch = document.getElementById("stopwatch");
const startStopwatch = document.getElementById("startStopwatch");
const pauseStopwatch = document.getElementById("pauseStopwatch");
const resetStopwatch = document.getElementById("resetStopwatch");

const timerInput = document.getElementById("timerInput");
const countdown = document.getElementById("countdown");
const startTimer = document.getElementById("startTimer");
const pauseTimer = document.getElementById("pauseTimer");
const resetTimer = document.getElementById("resetTimer");


let is24Hour = false;

function updateClock() {

    let now = new Date();

    date.innerHTML = now.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
    clock.innerHTML = now.toLocaleTimeString("en-US", {
        hour12: !is24Hour,
        timeZone: timezone.value
    });
    let hour = Number(
        now.toLocaleString("en-US", {
            hour: "numeric",
            hour12: false,
            timeZone: timezone.value
        })
    );
    if (hour >= 5 && hour < 12) {
        greeting.innerHTML = "Good Morning ☀️";
    }
    else if (hour >= 12 && hour < 17) {
        greeting.innerHTML = "Good Afternoon 🌤️";
    }
    else if (hour >= 17 && hour < 21) {
        greeting.innerHTML = "Good Evening 🌇";
    }
    else {
        greeting.innerHTML = "Good Night 🌙";
    }

}

updateClock();

setInterval(updateClock, 1000);

formatBtn.addEventListener("click", function () {
    is24Hour = !is24Hour;
    if (is24Hour) {
        formatBtn.innerHTML = "Switch to 12-Hour";
    }
    else {
        formatBtn.innerHTML = "Switch to 24-Hour";
    }
    updateClock();
});

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark-mode");
    themeBtn.innerHTML = "☀️ Light Mode";

}
themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeBtn.innerHTML = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");

    }
    else {

        themeBtn.innerHTML = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");

    }

});

timezone.addEventListener("change", updateClock);

//stopwatch
let swHours = 0;
let swMinutes = 0;
let swSeconds = 0;

let stopwatchInterval;

function displayStopwatch() {

    stopwatch.innerHTML =
        String(swHours).padStart(2, "0") + ":" +
        String(swMinutes).padStart(2, "0") + ":" +
        String(swSeconds).padStart(2, "0");

}

startStopwatch.addEventListener("click", function () {
    clearInterval(stopwatchInterval);
    stopwatchInterval = setInterval(function () {
        swSeconds++;
        if (swSeconds == 60) {
            swSeconds = 0;
            swMinutes++;
        }
        if (swMinutes == 60) {
            swMinutes = 0;
            swHours++;
        }
        displayStopwatch();
    }, 1000);

});

pauseStopwatch.addEventListener("click", function () {
    clearInterval(stopwatchInterval);

});

resetStopwatch.addEventListener("click", function () {
    clearInterval(stopwatchInterval);
    swHours = 0;
    swMinutes = 0;
    swSeconds = 0;

    displayStopwatch();

});

displayStopwatch();

//countdown
let timerInterval;
let remainingSeconds = 0;

function displayCountdown() {

    let hrs = Math.floor(remainingSeconds / 3600);
    let mins = Math.floor((remainingSeconds % 3600) / 60);
    let secs = remainingSeconds % 60;

    countdown.innerHTML =
        String(hrs).padStart(2, "0") + ":" +
        String(mins).padStart(2, "0") + ":" +
        String(secs).padStart(2, "0");

}

startTimer.addEventListener("click", function () {
    if (remainingSeconds == 0) {
        remainingSeconds = Number(timerInput.value);
        if (remainingSeconds <= 0) {

            alert("Please enter valid seconds.");
            return;
        }
    }
    clearInterval(timerInterval);

    timerInterval = setInterval(function () {
        if (remainingSeconds > 0) {
            remainingSeconds--;
            displayCountdown();

        }
        else {
            clearInterval(timerInterval);
            countdown.innerHTML = "Time's Up!";
        }
    }, 1000);
});
pauseTimer.addEventListener("click", function () {

    clearInterval(timerInterval);

});
resetTimer.addEventListener("click", function () {
    clearInterval(timerInterval);
    remainingSeconds = 0;
    timerInput.value = "";
    countdown.innerHTML = "00:00:00";

});
displayCountdown();
function updateWorldClock() {
    let now = new Date();
    document.getElementById("indiaClock").innerHTML =
    now.toLocaleTimeString("en-US",{
        timeZone:"Asia/Kolkata"
    });
    document.getElementById("londonClock").innerHTML =
    now.toLocaleTimeString("en-US",{
        timeZone:"Europe/London"
    });
    document.getElementById("newYorkClock").innerHTML =
    now.toLocaleTimeString("en-US",{
        timeZone:"America/New_York"
    });
    document.getElementById("tokyoClock").innerHTML =
    now.toLocaleTimeString("en-US",{
        timeZone:"Asia/Tokyo"
    });
    document.getElementById("sydneyClock").innerHTML =
    now.toLocaleTimeString("en-US",{
        timeZone:"Australia/Sydney"
    });
}
updateWorldClock();
setInterval(updateWorldClock,1000);