async function getPlants() {
    if (!localStorage.getItem("plants")) {
        const reponse = await fetch("data/plants.json");
        const data = await reponse.json();
        const plants = data.plants;

        localStorage.setItem("plants", JSON.stringify(plants));
    }

    return JSON.parse(localStorage.getItem("plants"));
}

let plants = await getPlants();

const totalLabel = document.querySelector("#total");
const totalValeurLabel = document.querySelector("#totalValeur");
const totalCritiqueLabel = document.querySelector("#totalCritique");
const totalCategoryLabel = document.querySelector("#totalCategory");

const stockAlerts = document.querySelector(".stock-alerts");

const pourc1 = document.querySelector("#pourc1");
const pourc2 = document.querySelector("#pourc2");
const pourc3 = document.querySelector("#pourc3");
const pourc4 = document.querySelector("#pourc4");
const pourc5 = document.querySelector("#pourc5");

const bar1 = document.querySelector("#bar1");
const bar2 = document.querySelector("#bar2");
const bar3 = document.querySelector("#bar3");
const bar4 = document.querySelector("#bar4");
const bar5 = document.querySelector("#bar5");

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

    plants = JSON.parse(localStorage.getItem("plants"));

    totalPlants = plants.reduce((acc, val) => acc + val.quantity, 0);

    valeurStock = plants.reduce((acc, val) => acc + val.quantity * val.price, 0);

    stockCritique = plants.filter(plant => plant.quantity <= 5);

    totalCritique = stockCritique.length;

    plants.forEach(plant => {
        if (plant.category === "Aromatique") aromatique += plant.quantity;
        if (plant.category === "Plante d'intérieur") interieur += plant.quantity;
        if (plant.category === "Arbre fruitier") fruitière += plant.quantity;
        if (plant.category === "Succulente") succelente += plant.quantity;
        if (plant.category === "Plante ornementale") ornemental += plant.quantity;
    })
}

function ShowCritique(critique) {
    stockAlerts.replaceChildren();
    critique.sort((a, b) => a.quantity - b.quantity)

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

function AfficherStats() {
    CalculerStats();

    totalLabel.textContent = totalPlants;
    totalValeurLabel.textContent = `${valeurStock} DH`;
    totalCritiqueLabel.textContent = totalCritique;

    ShowCritique(stockCritique);

    pourc1.textContent = `${((aromatique * 100) / totalPlants).toFixed(2)} %`;
    pourc2.textContent = `${((interieur * 100) / totalPlants).toFixed(2)} %`;
    pourc3.textContent = `${((fruitière * 100) / totalPlants).toFixed(2)} %`;
    pourc4.textContent = `${((succelente * 100) / totalPlants).toFixed(2)} %`;
    pourc5.textContent = `${((ornemental * 100) / totalPlants).toFixed(2)} %`;

    bar1.style.width = `${(aromatique / totalPlants) * 100}%`;
    bar2.style.width = `${(interieur / totalPlants) * 100}%`;
    bar3.style.width = `${(fruitière / totalPlants) * 100}%`;
    bar4.style.width = `${(succelente / totalPlants) * 100}%`;
    bar5.style.width = `${(ornemental / totalPlants) * 100}%`;
}

AfficherStats();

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