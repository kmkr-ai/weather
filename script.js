const apiKey = "b24de53f9b603e6f24739651dddcf072";

const weatherIconDiv = document.getElementById("weather-icon");

function setAnimatedIcon(weather) {
    weatherIconDiv.innerHTML = "";

    if (weather.includes("clear")) {
        weatherIconDiv.innerHTML = '<div class="sun"></div>';
    } 
    else if (weather.includes("cloud")) {
        weatherIconDiv.innerHTML = '<div class="cloud"></div>';
    } 
    else if (weather.includes("rain")) {
        weatherIconDiv.innerHTML = '<div class="cloud rain"></div>';
    } 
    else {
        weatherIconDiv.innerHTML = '<div class="cloud"></div>';
    }
}

function getWeather() {
    const city = document.getElementById("cityInput").value;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
    .then(res => res.json())
    .then(data => {

        if (data.cod !== 200) {
            alert("City not found or API error");
            return;
        }

        document.getElementById("city").innerText = data.name;
        document.getElementById("temp").innerText = data.main.temp + "°C";
        document.getElementById("desc").innerText = data.weather[0].description;
        document.getElementById("humidity").innerText = data.main.humidity + "%";
        document.getElementById("wind").innerText = data.wind.speed + " m/s";
        document.getElementById("pressure").innerText = data.main.pressure + " hPa";

        const weatherMain = data.weather[0].main.toLowerCase();
        setAnimatedIcon(weatherMain);

    })
    .catch(() => {
        alert("Something went wrong!");
    });
}