import { AfficherPlants } from "./ui/cards.js";

async function getPlants() {
    const reponse = await fetch("data/plants.json");
    return await reponse.json();
}

const data = await getPlants();
const plants = data.plants;

const plantCard = document.querySelector(".plants-grid");

AfficherPlants(plants, plantCard);

const select = document.getElementById('sections');

select.addEventListener('change', (e) => {
  window.location.href = e.target.value;
});

const current = location.pathname.split('/').pop() || 'index.html';
select.value = current;