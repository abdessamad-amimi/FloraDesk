import { AfficherPlants } from "./ui/cards.js";

const select = document.getElementById('sections');
select.addEventListener('change', (e) => {
  window.location.href = e.target.value;
});

const current = location.pathname.split('/').pop() || 'index.html';
select.value = current;

const nomError = document.querySelector("#nom-error");
const categorieError = document.querySelector("#categorie-error");
const expositionError = document.querySelector("#exposition-error");
const quantiteError = document.querySelector("#quantite-error");
const prixError = document.querySelector("#prix-error");

async function getPlants() {
    const reponse = await fetch("data/plants.json");
    return await reponse.json();
}

const data = await getPlants();
const plants = data.plants;

const plantCard = document.querySelector(".plants-grid");

AfficherPlants(plants, plantCard);

const plantsCount = document.querySelector("#plantsCount");

function ReloadCount(){
    plantsCount.textContent = `${plants.length} plantes`;
}

ReloadCount();

const patterns = {
    name: /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phone: /^\+?[0-9]{8,15}$/,
    positive: /^[0-9]+$/,
    decimal: /^\d+(\.\d{1,2})?$/
};