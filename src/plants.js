import { AfficherPlants } from "./ui/cards.js";
import { AddPlant, FillInputs, ResetInputs } from "./ui/form.js";
import { validateName, validatePrice, validateQuantity, validateSelect } from "./ui/validation.js";

let idModifier = null;
let idSupprimer = null;



const nomError = document.querySelector("#nom-error").querySelector("p");
const categorieError = document.querySelector("#categorie-error").querySelector("p");
const expositionError = document.querySelector("#exposition-error").querySelector("p");
const quantiteError = document.querySelector("#quantite-error").querySelector("p");
const prixError = document.querySelector("#prix-error").querySelector("p");

const nomInput = document.querySelector("#nom");
const categorieInput = document.querySelector("#categorie");
const expositionInput = document.querySelector("#exposition");
const quantiteInput = document.querySelector("#quantite");
const prixInput = document.querySelector("#prix");
const image = document.querySelector("#image");

const plantForm = document.querySelector("#plantForm");

const btnSubmit = document.querySelector("#submit");
const btnCancel = document.querySelector("#cancel");

const toastText = document.querySelector(".toast");
const toastContainer = document.querySelector("#toast-container")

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

// const plantsCount = document.querySelector(".plants-count");

// plantsCount.textContent = `${plants.length} plantes`;
