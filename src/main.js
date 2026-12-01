

async function getPlants() {
    const reponse = await fetch("data/plants.json");
    return await reponse.json();
}

const data = await getPlants();
let plants = data.plants;

const totalLabel = document.querySelector("#total");
const totalValeurLabel = document.querySelector("#totalValeur");
const totalCritiqueLabel = document.querySelector("#totalCritique");
const totalCategoryLabel = document.querySelector("#totalCategory");

const stockAlerts = document.querySelector(".stock-alerts");

let totalPlants = 0;

let valeurStock = 0;

let stockCritique = [];

let totalCritique = 0;

let aromatique = 0;
let interieur = 0;
let fruitière = 0;
let succelente = 0;
let ornemental = 0;

function InitializeAll() {
    totalPlants = 0;

    valeurStock = 0;

    stockCritique = [];

    totalCritique = 0;

    aromatique = 0;
    interieur = 0;
    fruitière = 0;
    succelente = 0;
    ornemental = 0;
}

function CalculerStats() {
    InitializeAll();

    totalPlants = plants.reduce((acc, val) => acc + val.quantity, 0);

    valeurStock = plants.reduce((acc, val) => acc + val.quantity * val.price, 0);

    stockCritique = [];

    plants.forEach(plant => {
        if (plant.quantity <= 5) stockCritique.push(plant)
    });

    totalCritique = stockCritique.reduce((acc, val) => acc + val.quantity, 0);

    plants.forEach(plant => {
        if (plant.category === "Aromatique") aromatique++;
        if (plant.category === "Plante d'intérieur") interieur++;
        if (plant.category === "Arbre fruitier") fruitière++;
        if (plant.category === "Succulente") succelente++;
        if (plant.category === "Plante ornementale") ornemental++;
    })
}

function ShowCritique(critique) {
    stockAlerts.replaceChildren();

    stockAlerts.innerHTML += `
            <div class="alerts-header">
                <h2>Alert de stock</h2>
                <span class="alert-count">Stock critique</span>
            </div>
        `

    critique.forEach(c => {
        stockAlerts.innerHTML += `
            <div class="alert-item">
                <div class="alert-info">
                    <h3>${c.name}</h3>
                </div>
                <span class="alert-status">Stock: ${c.quantity}</span>
            </div>
        `
    })
}

CalculerStats();

totalLabel.textContent = totalPlants;
totalValeurLabel.textContent = valeurStock;
totalCritiqueLabel.textContent = totalCritique;

ShowCritique(stockCritique);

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