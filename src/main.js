import { AfficherPlants } from "./ui/cards.js";

async function getPlants() {
    const reponse = await fetch("data/plants.json");
    return await reponse.json();
}

const data = await getPlants();
const plants = data.plants;

const plantCard = document.querySelector(".plants-grid");

AfficherPlants(plants, plantCard);

async function getWeather(city) {

    const params = {
        latitude: city.latitude,
        longitude: city.longitude,

        current: [
            "temperature_2m",
            "relative_humidity_2m",
            "apparent_temperature",
            "weather_code",
            "wind_speed_10m"
        ].join(","),

        daily: [
            "weather_code",
            "temperature_2m_max",
            "temperature_2m_min",
            "precipitation_probability_max",
            "uv_index_max"
        ].join(","),

        timezone: "auto",
        forecast_days: 5
    };

    const url = new URL("https://api.open-meteo.com/v1/forecast");

    url.search = new URLSearchParams(params);

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Weather request failed");
    }

    return await response.json();
}

const select = document.getElementById('sections');

// go to the chosen page
select.addEventListener('change', (e) => {
  window.location.href = e.target.value;
});

const current = location.pathname.split('/').pop() || 'index.html';
select.value = current;