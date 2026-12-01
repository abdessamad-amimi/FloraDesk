

async function getPlants() {
    const reponse = await fetch("data/plants.json");
    return await reponse.json();
}

const data = await getPlants();
let plants = data.plants;

let totalPlants = 0;

let valeurStock = 0;

let stockCritique = [];

function CalculerStats() {
    totalPlants = plants.reduce((acc, val) => acc + val.quantity, 0);

    valeurStock = plants.reduce((acc, val) => acc + val.quantity * val.price, 0);

    stockCritique = [];
}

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

select.addEventListener('change', (e) => {
    window.location.href = e.target.value;
});

const current = location.pathname.split('/').pop() || 'index.html';
select.value = current;