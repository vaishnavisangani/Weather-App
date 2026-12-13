
const API_KEY = "89bd109ebfb058969364e628f0581c87";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const error = document.getElementById("error");
const weatherInfo = document.getElementById("weatherInfo");

async function getWeather(city) {
    if (!city.trim()) {
        error.textContent = "Please enter a city name.";
        return;
    }

    error.textContent = "";
    searchBtn.disabled = true;
    searchBtn.textContent = "Loading...";

    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(
                response.status === 404
                    ? "City not found. Please try again."
                    : "Unable to fetch weather. Check your API key."
            );
        }

        const data = await response.json();

        document.getElementById("cityName").textContent =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("temperature").textContent =
            `${Math.round(data.main.temp)}°C`;

        document.getElementById("condition").textContent =
            data.weather[0].description;

        document.getElementById("humidity").textContent =
            `${data.main.humidity}%`;

        document.getElementById("wind").textContent =
            `${(data.wind.speed * 3.6).toFixed(1)} km/h`;

        document.getElementById("feels").textContent =
            `${Math.round(data.main.feels_like)}°C`;

        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        document.getElementById("date").textContent =
            new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            });

        weatherInfo.style.display = "block";

    } catch (err) {
        error.textContent = err.message;
        weatherInfo.style.display = "none";
    } finally {
        searchBtn.disabled = false;
        searchBtn.textContent = "Search";
    }
}

searchBtn.addEventListener("click", () => {
    getWeather(cityInput.value);
});

cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        getWeather(cityInput.value);
    }
});

weatherInfo.style.display = "none";
