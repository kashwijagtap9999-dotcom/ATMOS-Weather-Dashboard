
// ============================================
// ATMOS - ADVANCED WEATHER DASHBOARD
// Complete JavaScript
// ============================================


// 1. SELECT HTML ELEMENTS

const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");
const locationButton = document.getElementById("location-button");
const unitToggle = document.getElementById("unit-toggle");

const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const description = document.getElementById("weather-description");

const feelsLike = document.getElementById("feels-like");
const feelsDetail = document.getElementById("feels-detail");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const precipitation = document.getElementById("precipitation");

const temperatureRange = document.getElementById("temperature-range");
const weatherTime = document.getElementById("weather-time");
const currentDate = document.getElementById("current-date");

const weatherScene = document.getElementById("weather-scene");
const particlesContainer = document.getElementById("weather-particles");

const hourlyGrid = document.getElementById("hourly-grid");
const forecastGrid = document.getElementById("forecast-grid");
const message = document.getElementById("message");
const uvIndex = document.getElementById("uv-index");
const sunTimes = document.getElementById("sun-times");
const temperatureChart = document.getElementById("temperature-chart");
const visibility = document.getElementById("visibility");
const pressure = document.getElementById("pressure");
const cloudCover = document.getElementById("cloud-cover");
const humidityCard = document.getElementById("humidity-card");
const windCard = document.getElementById("wind-card");
const weatherSymbol = document.getElementById("weather-symbol");
const sceneSelect = document.getElementById("scene-select");
const sceneTime = document.getElementById("scene-time");
const previewSceneButton = document.getElementById("preview-scene");
const liveSceneButton = document.getElementById("live-scene");
const sceneModeNote = document.getElementById("scene-mode-note");
let scenePreviewActive = false;


// 2. APPLICATION STATE

let isCelsius = true;
let latestWeatherData = null;
let latestCityData = null;


// 3. DISPLAY TODAY'S DATE

function showDate() {

    currentDate.textContent = new Date().toLocaleDateString(
        "en-IN",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

}

showDate();


// 4. TEMPERATURE CONVERSION

function convertTemperature(value) {

    if (value === null || value === undefined || Number.isNaN(Number(value))) {
        return "--";
    }

    if (isCelsius) {
        return Math.round(value);
    }

    return Math.round((value * 9 / 5) + 32);

}

function temperatureText(value) {

    return `${convertTemperature(value)}°${isCelsius ? "C" : "F"}`;

}


// 5. WEATHER INFORMATION

function getWeatherInfo(code) {
    // WMO weather interpretation codes used by Open-Meteo.
    if (code === 0) return { text: "Clear sky", icon: "☀️", type: "sunny" };
    if (code === 1) return { text: "Mainly clear", icon: "🌤️", type: "sunny" };
    if (code === 2) return { text: "Partly cloudy", icon: "⛅", type: "cloudy" };
    if (code === 3) return { text: "Overcast", icon: "☁️", type: "cloudy" };
    if ([45, 48].includes(code)) return { text: "Fog", icon: "🌫️", type: "foggy" };
    if ([51, 53, 55].includes(code)) return { text: "Drizzle", icon: "🌦️", type: "rainy" };
    if ([56, 57].includes(code)) return { text: "Freezing drizzle", icon: "🌧️", type: "freezing" };
    if ([61, 63, 65].includes(code)) return { text: "Rain", icon: "🌧️", type: "rainy" };
    if ([66, 67].includes(code)) return { text: "Freezing rain", icon: "🌧️", type: "freezing" };
    if ([71, 73, 75, 77].includes(code)) return { text: code === 77 ? "Snow grains" : "Snowfall", icon: "❄️", type: "snowy" };
    if ([80, 81, 82].includes(code)) return { text: "Rain showers", icon: "🌦️", type: "rainy" };
    if ([85, 86].includes(code)) return { text: "Snow showers", icon: "🌨️", type: "snowy" };
    if (code === 95) return { text: "Thunderstorm", icon: "⛈️", type: "stormy" };
    if ([96, 99].includes(code)) return { text: "Thunderstorm with hail", icon: "⛈️", type: "stormy" };
    return { text: "Weather conditions unavailable", icon: "🌡️", type: "cloudy" };
}


// 6. CREATE WEATHER PARTICLES

function createWeatherParticles(type) {

    particlesContainer.innerHTML = "";

    if (!["rainy", "snowy", "stormy", "freezing"].includes(type)) return;

    const particleCount = type === "snowy" ? 34 : 58;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("span");
        particle.className = "particle";
        particle.style.setProperty("--left", `${Math.random() * 100}%`);
        particle.style.setProperty("--duration", `${type === "snowy" ? 5 + Math.random() * 6 : 0.8 + Math.random() * 1.6}s`);
        particle.style.setProperty("--delay", `${Math.random() * -8}s`);
        particle.style.setProperty("--drift", `${-35 + Math.random() * 70}px`);
        particle.style.setProperty("--size", `${3 + Math.random() * 5}px`);
        particlesContainer.appendChild(particle);
    }
}


// 7. UPDATE THE ATMOSPHERIC SCENE

function createStars() {
    const starField = document.getElementById("star-field");
    if (!starField || starField.children.length) return;

    for (let i = 0; i < 34; i++) {
        const star = document.createElement("span");
        star.className = "star";
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.setProperty("--twinkle-delay", `${Math.random() * 4}s`);
        starField.appendChild(star);
    }
}

function updateWeatherScene(code, isDay) {
    const weather = getWeatherInfo(code);
    weatherScene.className = "weather-scene";
    weatherScene.classList.add(weather.type);
    weatherScene.classList.toggle("night", !isDay);

    // The same 3D orb becomes a warm sun by day and a silver moon at night.
    const sun = document.getElementById("sun-orb");
    sun.setAttribute("aria-label", isDay ? "Sun" : "Moon");
    weatherScene.classList.toggle("day-scene", Boolean(isDay));

    const clouds = document.querySelectorAll(".cloud");
    const showClouds = code !== 0 && code !== 1;
    clouds.forEach((cloud, index) => {
        cloud.style.opacity = showClouds ? String(index === 1 ? 0.62 : 0.94) : "0";
    });

    document.body.dataset.weather = weather.type;
    document.body.dataset.time = isDay ? "day" : "night";

    createStars();
    createWeatherParticles(weather.type);
}

// Gentle pointer parallax adds depth without affecting touch devices.
weatherScene.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const bounds = weatherScene.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    weatherScene.style.setProperty("--tilt-x", `${-y * 8}deg`);
    weatherScene.style.setProperty("--tilt-y", `${x * 10}deg`);
});

weatherScene.addEventListener("pointerleave", () => {
    weatherScene.style.setProperty("--tilt-x", "0deg");
    weatherScene.style.setProperty("--tilt-y", "0deg");
});


// 8. CITY SEARCH API

async function getCityCoordinates(city) {

    const url =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=en&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("City search service is unavailable.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found. Please try another city.");
    }

    return data.results[0];

}


// 9. WEATHER API

async function getWeatherData(latitude, longitude) {

    const parameters = new URLSearchParams({

        latitude: latitude,
        longitude: longitude,

        current:
            "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,visibility,pressure_msl,cloud_cover",

        hourly:
            "temperature_2m,precipitation_probability,weather_code",

        daily:
            "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,uv_index_max",

        timezone: "auto",
        forecast_days: "7",
        forecast_hours: "24"

    });

    const url =
        `https://api.open-meteo.com/v1/forecast?${parameters}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Weather service is unavailable. Please try again.");
    }

    return await response.json();

}


// 10. DISPLAY CURRENT WEATHER

function displayCurrentWeather(city, data) {

    const current = data.current;
    const daily = data.daily;

    const weather = getWeatherInfo(current.weather_code);

    cityName.textContent =
        `${city.name}, ${city.country || city.admin1 || ""}`;

    description.textContent = weather.text;
    if (weatherSymbol) weatherSymbol.textContent = weather.icon;

    temperature.textContent =
        temperatureText(current.temperature_2m);

    feelsLike.textContent =
        `Feels like ${temperatureText(current.apparent_temperature)}`;

    feelsDetail.textContent =
        temperatureText(current.apparent_temperature);

    humidity.textContent =
        `${current.relative_humidity_2m}%`;
    if (humidityCard) humidityCard.textContent = `${current.relative_humidity_2m}%`;

    windSpeed.textContent =
        `${Math.round(current.wind_speed_10m)} km/h`;
    if (windCard) windCard.textContent = `${Math.round(current.wind_speed_10m)} km/h`;

    precipitation.textContent =
        `${current.precipitation} mm`;

    if (uvIndex) {
        const uv = daily.uv_index_max?.[0];
        uvIndex.textContent = Number.isFinite(uv) ? `${Math.round(uv * 10) / 10}` : "Unavailable";
    }

    if (sunTimes) {
        const formatClock = (value) => value ? value.slice(11, 16) : "--";
        sunTimes.textContent = `${formatClock(daily.sunrise?.[0])} / ${formatClock(daily.sunset?.[0])}`;
    }
    if (visibility) visibility.textContent = Number.isFinite(current.visibility) ? `${(current.visibility / 1000).toFixed(1)} km` : "Unavailable";
    if (pressure) pressure.textContent = Number.isFinite(current.pressure_msl) ? `${Math.round(current.pressure_msl)} hPa` : "Unavailable";
    if (cloudCover) cloudCover.textContent = Number.isFinite(current.cloud_cover) ? `${current.cloud_cover}%` : "Unavailable";

    temperatureRange.textContent =
        `H: ${temperatureText(daily.temperature_2m_max[0])} / L: ${temperatureText(daily.temperature_2m_min[0])}`;

    weatherTime.textContent =
        new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "short"
        });

    if (!scenePreviewActive) {
        updateWeatherScene(current.weather_code, current.is_day);
        if (sceneModeNote) sceneModeNote.textContent = "Live weather scene";
    }

}


// Draw a lightweight SVG trend from the real hourly forecast values.
function renderTemperatureChart(hourly, indexes) {
    if (!temperatureChart) return;
    const values = indexes.slice(0, 6).map(index => hourly.temperature_2m[index]).filter(Number.isFinite);
    if (values.length < 2) {
        temperatureChart.textContent = "Temperature trend is unavailable.";
        return;
    }
    const min = Math.min(...values) - 1;
    const max = Math.max(...values) + 1;
    const range = Math.max(1, max - min);
    const points = values.map((value, index) => {
        const x = 18 + (index * 564) / (values.length - 1);
        const y = 78 - ((value - min) / range) * 54;
        return `${x},${y}`;
    }).join(" ");
    const dots = points.split(" ").map(point => {
        const [x, y] = point.split(",");
        return `<circle cx="${x}" cy="${y}" r="3.5" />`;
    }).join("");
    temperatureChart.innerHTML = `<svg viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="trend-line" x1="0" x2="1"><stop offset="0%" stop-color="#78d9f4"/><stop offset="100%" stop-color="#b6a4ff"/></linearGradient><linearGradient id="trend-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#83dfff" stop-opacity=".24"/><stop offset="100%" stop-color="#83dfff" stop-opacity="0"/></linearGradient></defs><polygon class="trend-area" points="${points} 582,96 18,96"/><polyline class="trend-line" points="${points}"/>${dots}</svg><div class="trend-values">${values.map(value => `<span>${temperatureText(value)}</span>`).join("")}</div>`;
}

// 11. DISPLAY HOURLY FORECAST

function displayHourlyForecast(data) {

    hourlyGrid.innerHTML = "";

    const hourly = data.hourly;

    const currentTime = data.current.time;

    const futureHours = [];

    hourly.time.forEach((time, index) => {

        if (time >= currentTime && futureHours.length < 6) {

            futureHours.push(index);

        }

    });

    renderTemperatureChart(hourly, futureHours);

    futureHours.forEach(index => {

        const timeLabel = hourly.time[index].slice(11, 16);

        const weather = getWeatherInfo(
            hourly.weather_code[index]
        );

        const temp = temperatureText(
            hourly.temperature_2m[index]
        );

        const rainChance =
            hourly.precipitation_probability[index];

        const card = document.createElement("article");

        card.className = "hourly-card";

        const time = document.createElement("p");
        time.className = "hourly-time";
        time.textContent = timeLabel;

        const icon = document.createElement("div");
        icon.className = "hourly-icon";
        icon.textContent = weather.icon;

        const temperatureValue = document.createElement("p");
        temperatureValue.className = "hourly-temp";
        temperatureValue.textContent = temp;

        const rain = document.createElement("p");
        rain.className = "hourly-rain";
        rain.textContent = `Rain: ${rainChance ?? "--"}%`;

        card.append(time, icon, temperatureValue, rain);

        hourlyGrid.appendChild(card);

    });

    if (futureHours.length === 0) {
        hourlyGrid.textContent = "Hourly forecast is unavailable.";
    }

}


// 12. DISPLAY SEVEN-DAY FORECAST

function displayForecast(data) {

    forecastGrid.innerHTML = "";

    const daily = data.daily;

    daily.time.forEach((date, index) => {

        const weather = getWeatherInfo(
            daily.weather_code[index]
        );

        const dayName = new Date(
            `${date}T12:00:00`
        ).toLocaleDateString("en-IN", {
            weekday: "short"
        });

        const maxTemp = temperatureText(
            daily.temperature_2m_max[index]
        );

        const minTemp = temperatureText(
            daily.temperature_2m_min[index]
        );

        const rainChance =
            daily.precipitation_probability_max[index];

        const card = document.createElement("article");
        card.className = "forecast-card";

        const day = document.createElement("p");
        day.className = "forecast-day";
        day.textContent = dayName;

        const icon = document.createElement("div");
        icon.className = "forecast-icon";
        icon.textContent = weather.icon;

        const high = document.createElement("p");
        high.className = "forecast-temp";
        high.textContent = maxTemp;

        const low = document.createElement("p");
        low.className = "forecast-low";
        low.textContent = minTemp;

        const rain = document.createElement("p");
        rain.className = "forecast-rain";
        rain.textContent = `Rain: ${rainChance ?? "--"}%`;

        card.append(day, icon, high, low, rain);

        forecastGrid.appendChild(card);

    });

}


// 13. UPDATE ALL TEMPERATURES

function refreshTemperatureDisplays() {

    if (!latestWeatherData || !latestCityData) {
        return;
    }

    displayCurrentWeather(
        latestCityData,
        latestWeatherData
    );

    displayHourlyForecast(latestWeatherData);

    displayForecast(latestWeatherData);

}


// 14. MAIN SEARCH FUNCTION

async function searchWeather(city) {

    if (!city || !city.trim()) {
        message.textContent = "Please enter a city name.";
        return;
    }

    try {

        message.textContent = "Searching for weather...";

        searchButton.disabled = true;
        searchButton.textContent = "Loading...";

        const cityData =
            await getCityCoordinates(city.trim());

        const weatherData =
            await getWeatherData(
                cityData.latitude,
                cityData.longitude
            );

        latestCityData = cityData;
        latestWeatherData = weatherData;

        refreshTemperatureDisplays();

        message.textContent =
            `Weather successfully loaded for ${cityData.name}.`;

        cityInput.value = cityData.name;

    } catch (error) {

        message.textContent = error.message;

        console.error("ATMOS Weather Error:", error);

    } finally {

        searchButton.disabled = false;
        searchButton.textContent = "Search";

    }

}


// 15. SEARCH FORM EVENT

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    searchWeather(cityInput.value);

});


// 16. CELSIUS / FAHRENHEIT BUTTON

unitToggle.addEventListener("click", function() {

    isCelsius = !isCelsius;

    unitToggle.textContent =
        isCelsius ? "°C / °F" : "°F / °C";

    refreshTemperatureDisplays();

});


// 17. CURRENT LOCATION BUTTON

locationButton.addEventListener("click", function() {

    if (!navigator.geolocation) {

        message.textContent =
            "Location services are not supported by this browser.";

        return;

    }

    message.textContent =
        "Requesting your location permission...";

    navigator.geolocation.getCurrentPosition(

        async function(position) {

            try {

                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                message.textContent =
                    "Getting weather for your location...";

                searchButton.disabled = true;

                const weatherData =
                    await getWeatherData(latitude, longitude);

                // Open-Meteo's forecast endpoint accepts coordinates directly.
                // Keep a clear label if a reverse-geocoding provider is not configured.
                const cityData = { name: "Your location", country: "" };

                latestCityData = cityData;
                latestWeatherData = weatherData;

                refreshTemperatureDisplays();

                message.textContent =
                    "Weather successfully loaded for your location.";

            } catch (error) {

                message.textContent =
                    error.message;

                console.error(error);

            } finally {

                searchButton.disabled = false;

            }

        },

        function(error) {

            if (error.code === 1) {
                message.textContent =
                    "Location permission was denied. You can search for a city instead.";
            } else {
                message.textContent =
                    "Unable to get your location. Please search for a city.";
            }

        }

    );

});


// 18. QUICK CITY SHORTCUTS
document.querySelectorAll(".city-chip").forEach((button) => {
    button.addEventListener("click", () => searchWeather(button.dataset.city));
});

// 19. ATMOSPHERE STUDIO — visual previews never overwrite live API readings.
previewSceneButton?.addEventListener("click", () => {
    const code = Number(sceneSelect.value);
    const isDay = sceneTime.value === "day" ? 1 : 0;
    scenePreviewActive = true;
    updateWeatherScene(code, isDay);
    const previewWeather = getWeatherInfo(code);
    sceneModeNote.textContent = `Previewing ${previewWeather.text.toLowerCase()} · live readings unchanged`;
});

liveSceneButton?.addEventListener("click", () => {
    scenePreviewActive = false;
    if (latestWeatherData?.current) {
        updateWeatherScene(latestWeatherData.current.weather_code, latestWeatherData.current.is_day);
        sceneModeNote.textContent = "Live weather scene restored";
    } else {
        sceneModeNote.textContent = "Waiting for live weather data";
    }
});

// 20. LOAD PUNE WEATHER WHEN WEBSITE OPENS
searchWeather("Pune");
// Register ATMOS Progressive Web App Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register(
        "./service-worker.js"
      );

      console.log("ATMOS PWA is ready!", registration);
    } catch (error) {
      console.error("ATMOS PWA registration failed:", error);
    }
  });
}
