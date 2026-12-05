import axios from "../node_modules/axios/dist/esm/axios.js";
const select = document.getElementById('sections');
select.addEventListener('change', (e) => {
    window.location.href = e.target.value;
});

const current = location.pathname.split('/').pop() || 'index.html';
select.value = current;

const weatherLoader = document.querySelectorAll(".weatherLoader");

let CityChoosed = {
    id: null,
    name: null,
    country: null,
    longitude: null,
    latitude: null,
    is_day: null
}

const ErrorFetch = document.querySelector("#ErrorFetch");

const statsSection = document.querySelector("#statsSection");

const currentWeather = document.querySelector(".current-weather");

async function getPlants() {
    try {
        ErrorFetch.hidden = true;
        statsSection.classList.remove("minimizeSection");
        if (!localStorage.getItem("plants")) {
            const reponse = await fetch("data/plants.json");
            if (!reponse.ok) {
                throw new Error("Erreur: impossible de charger les plantes.");
            }
            const data = await reponse.json();
            const plants = data.plants;

            localStorage.setItem("plants", JSON.stringify(plants));
        }

        return JSON.parse(localStorage.getItem("plants"));
    } catch (error) {
        ErrorFetch.hidden = false;
        statsSection.classList.add("minimizeSection");
        ErrorFetch.querySelector("p").textContent = error.message;
        return [];
    }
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

let nonRepture = 0;

let nbrCategory = 0;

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

    nonRepture = 0;

    nbrCategory = 0

    aromatique = 0;
    interieur = 0;
    fruitière = 0;
    succelente = 0;
    ornemental = 0;
}

async function CalculerStats() {
    InitializeAll();

    plants = await getPlants();

    const categorie = [];
    plants.forEach(p => {
        if (!categorie.includes(p.category)) {
            nbrCategory++;
            categorie.push(p.category);
        }
    });

    nbrCategory = categorie.length;

    totalPlants = plants.reduce((acc, val) => acc + val.quantity, 0);

    valeurStock = plants.reduce((acc, val) => acc + val.quantity * val.price, 0);

    stockCritique = plants.filter(plant => plant.quantity <= 5);

    nonRepture = plants.filter(p => p.quantity > 0).length;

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

async function AfficherStats() {
    await CalculerStats();

    totalLabel.textContent = totalPlants;
    totalValeurLabel.textContent = `${valeurStock} DH`;
    totalCritiqueLabel.textContent = nonRepture;
    totalCategoryLabel.textContent = nbrCategory;
    console.log(nbrCategory);

    ShowCritique(stockCritique);

    if (totalPlants === 0) {
        [pourc1, pourc2, pourc3, pourc4, pourc5].forEach(p => p.textContent = "0 %");
        [bar1, bar2, bar3, bar4, bar5].forEach(b => b.style.width = "0%");
        return;
    }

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

await AfficherStats();

// =========================== METEO API (12/02/2026) =====================

const cityInput = document.querySelector("#city-input");
const searchCity = document.querySelector("#searchCity");

const cityName = document.querySelector("#cityName");
const country = document.querySelector("#country");
const tempTop = document.querySelector("#tempTop");
const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");
const precipitation = document.querySelector("#precipitation");
const tempDegrès = document.querySelector("#tempDegrès");

const pConseil = document.querySelector("#conseil");

function getConseil(temperature, rain, wind) {
    const conseils = [];

    if (temperature >= 35) {
        conseils.push(["🌡️ Forte chaleur :", "surveillez l'hydratation de vos plantes."]);
    }

    if (temperature <= 5) {
        conseils.push(["❄️ Température très basse :", "protégez les plantes sensibles au froid."]);
    }

    if (rain >= 70) {
        conseils.push(["🌧️ Risque élevé de pluie :", "vérifiez l'humidité du sol avant d'arroser."]);
    }

    if (wind >= 50) {
        conseils.push(["💨 Vent fort :", "protégez les plantes fragiles et stabilisez les pots."]);
    }

    if (conseils.length === 0) {
        conseils.push(["🌱 Conditions favorables :", "continuez à surveiller régulièrement vos plantes."]);
    }

    return conseils;
}

function AfficherMeteo(weather) {
    cityName.textContent = CityChoosed.name + ", ";
    country.textContent = CityChoosed.country;
    if (weather.is_day) {
        isDay.hidden = false;
        isNight.hidden = true;
        isDay.parentElement.style.background = "#e6f0e9";
        tempTop.style.color = "#296145";
    }
    else {
        isDay.hidden = true;
        isNight.hidden = false;
        isDay.parentElement.style.background = "black";
        tempTop.style.color = "white";
    }
    tempTop.textContent = `${weather.temperature_2m} °C`;
    humidity.textContent = `${weather.relative_humidity_2m} %`;
    wind.textContent = `${weather.wind_speed_10m} KM/H`;
    precipitation.textContent = `${weather.precipitation} mm`;
    tempDegrès.textContent = `${weather.temperature_2m} °C`;

    const conseil = getConseil(weather.temperature_2m, weather.precipitation, weather.wind_speed_10m);

    pConseil.replaceChildren();
    const div = document.createElement("div");
    div.className = "weatherLoader loader";
    div.hidden = true;
    pConseil.append(div);

    conseil.forEach(conseil => {
        const h3 = document.createElement("h3");
        h3.textContent = conseil[0];

        const p = document.createElement("p");
        p.textContent = conseil[1];

        const div = document.createElement("div");

        div.append(h3, p);
        pConseil.append(div);
    });
}

const isDay = document.querySelector("#isDay");
const isNight = document.querySelector("#isNight");

const citiesList = document.querySelector("#citiesList");

const suggetionsDiv = document.querySelector("#suggetionsDiv");

const loaderDiv = document.querySelector("#loaderDiv");

function ViderInfos() {
    cityName.textContent = "";
    country.textContent = "";
    tempTop.textContent = "";
    humidity.textContent = "";
    wind.textContent = "";
    precipitation.textContent = "";
    tempDegrès.textContent = "";
    isDay.hidden = true;
    isNight.hidden = true;
    pConseil.replaceChildren();
}

function ActiveLoaders() {
    weatherLoader.forEach(weather => {
        weather.hidden = false;
    })
}

function DesactivateLoaders() {
    weatherLoader.forEach(weather => {
        weather.hidden = true;
    })
}

async function GetCity(city) {
    try {
        loaderDiv.hidden = false;
        const api = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=5&language=fr&format=json`;

        const reponse = await axios.get(api);

        return reponse.data.results ?? [];
    }
    catch (error) {
        if (error.response)
            throw new Error("Problème de serveur, réessayez plus tard.");
        if (error.request)
            throw new Error("Impossible de contacter le serveur. Vérifiez votre connexion.");
        throw error;
    }
    finally {
        loaderDiv.hidden = true;
    }
}

const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/;

function CheckValidSearch(input) {
    if (input.value.trim().length < 2) return "Saisir au moin deux caractères .";
    if (!nameRegex.test(input.value)) return "Entrer un nom de ville valid."
    return true;
}

cityInput.addEventListener("input", async () => {
    try {
        citiesList.replaceChildren();
        suggetionsDiv.hidden = false;

        const valid = CheckValidSearch(cityInput);
        if (valid !== true) {
            throw new Error(valid);
        }


        const cities = await GetCity(cityInput.value.trim().toLowerCase());
        if (cities.length === 0)
            throw new Error(`Aucune ville avec le nom "${cityInput.value.trim()}"`)

        citiesList.replaceChildren();
        cities.forEach(city => {
            const li = document.createElement("li");

            const span = document.createElement("span");
            const i = document.createElement("i");
            i.className = "fa-solid fa-location-dot";
            span.append(i, city.name);

            const label = document.createElement("label");
            label.textContent = city.country;

            li.append(span, label);

            li.addEventListener("click", () => {
                CityChoosed.id = city.id;
                CityChoosed.name = city.name;
                CityChoosed.country = city.country;
                CityChoosed.longitude = city.longitude;
                CityChoosed.latitude = city.latitude;

                suggetionsDiv.hidden = true;
                cityInput.value = city.name;
                searchCity.disabled = false;
            })

            citiesList.append(li);

        })
    }
    catch (error) {
        citiesList.replaceChildren()
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.style.color = "red";
        span.style.fontWeight = "bold";
        span.textContent = error.message;

        li.append(span);
        citiesList.append(li);
    }
});

function Erreure(messsage) {
    cityName.textContent = messsage;
    ActiveLoaders();
}

async function GetWeather(object) {
    const api = `https://api.open-meteo.com/v1/forecast?latitude=${object.latitude}&longitude=${object.longitude}&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m,precipitation,apparent_temperature,is_day`;

    try {
        const reponse = await axios.get(api);

        return reponse.data.current;
    }
    catch (error) {
        if (error.response)
            throw new Error("Problème de serveur, réessayez plus tard.");
        if (error.request)
            throw new Error("Impossible de contacter le serveur. Vérifiez votre connexion.");
        throw error;
    }
}

searchCity.addEventListener("click", async (e) => {
    e.preventDefault();
    try {
        tempTop.classList.remove("errorFont");
        ActiveLoaders();
        ViderInfos();
        localStorage.setItem("city", JSON.stringify(CityChoosed));
        let cityMeteo = JSON.parse(localStorage.getItem("city"));
        const weather = await GetWeather(CityChoosed);
        cityInput.value = cityMeteo.name;
        AfficherMeteo(weather);
        DesactivateLoaders();
    }
    catch (error) {
        tempTop.classList.add("errorFont");
        ViderInfos();
        DesactivateLoaders();
        tempTop.textContent = error.message;
    }
});

try {
    ActiveLoaders();
    tempTop.classList.remove("errorFont");

    let object = null;

    if (!localStorage.getItem("city")) {
        object = await GetWeather({ latitude: 32.24634, longitude: -8.52941 });
        console.log(object)
        CityChoosed.country = "Maroc";
        CityChoosed.name = "Youssoufia";
        CityChoosed.latitude = 32.24634;
        CityChoosed.longitude = -8.52941;
        CityChoosed.is_day = object.is_day;
        console.log(CityChoosed)
        localStorage.setItem("city", JSON.stringify(CityChoosed))
    } else {
        CityChoosed = JSON.parse(localStorage.getItem("city"));
    }

    const weather = await GetWeather(CityChoosed);

    AfficherMeteo(weather);

} catch (error) {
    tempTop.classList.add("errorFont");
    tempTop.textContent = error.message;
} finally {
    DesactivateLoaders();
}