import { AfficherPlants } from "./ui/cards.js";
import { Filtre, Recherche, Trie } from "./ui/filters.js";
import { AddPlant, DeletePlant, EditPlant, FillInputs, ResetInputs } from "./ui/form.js";
import { validateImage, validateName, validatePrice, validateQuantity, validateSelect } from "./ui/validation.js";

let idModifier = null;
let idSupprimer = null;

let hasError = false;

const nomError = document.querySelector("#nom-error").querySelector("p");
const categorieError = document.querySelector("#categorie-error").querySelector("p");
const expositionError = document.querySelector("#exposition-error").querySelector("p");
const quantiteError = document.querySelector("#quantite-error").querySelector("p");
const prixError = document.querySelector("#prix-error").querySelector("p");
const imageError = document.querySelector("#image-error").querySelector("p");

const nomInput = document.querySelector("#nom");
const categorieInput = document.querySelector("#categorie");
const expositionInput = document.querySelector("#exposition");
const quantiteInput = document.querySelector("#quantite");
const prixInput = document.querySelector("#prix");
const image = document.querySelector("#image");


function DisabledInputs() {
    nomInput.disabled = true;
    expositionInput.disabled = true;
    image.disabled = true;
}

function RemoveDisabled() {
    nomInput.disabled = false;
    expositionInput.disabled = false;
    image.disabled = false;
}

const plantForm = document.querySelector("#plantForm");

const btnSubmit = document.querySelector("#submit");
const btnCancel = document.querySelector("#cancel");

const toastText = document.querySelector(".toast");
const toastContainer = document.querySelector("#toast-container");

const emptyState = document.querySelector("#emptyState");

const errorText = document.querySelector("#errorText");
const errorState = document.querySelector("#errorState");

const loader = document.querySelector(".weatherLoader");

async function getPlants() {
    try {
        loader.hidden = false;
        errorState.hidden = true;
        if (!localStorage.getItem("plants")) {
            const reponse = await fetch("data/plants.json");
            if (!reponse.ok) {
                throw new Error("Erreure: impossible de charger les plantes.");
            }
            const data = await reponse.json();
            if (!Array.isArray(data?.plants))
                throw new Error("Format du fichier invalide.");
            const plants = data.plants;

            localStorage.setItem("plants", JSON.stringify(plants));
        }
        hasError = false;

        return JSON.parse(localStorage.getItem("plants"));
    } catch (error) {
        errorState.hidden = false;
        hasError = true;
        if (error instanceof TypeError)
            errorText.textContent = "Problème d'internet, verifier votre connexion.";
        else if (error instanceof SyntaxError)
            errorText.textContent = "Le fichier des plantes est illisible.";
        else errorText.textContent = error.message;
        return [];
    }
    finally {
        loader.hidden = true;
    }
}

let plants = await getPlants();

const plantCard = document.querySelector(".plants-grid");

AfficherPlants(plants, plantCard, emptyState, hasError);

const plantsCount = document.querySelector("#plantsCount");

function ReloadCount(data) {
    plantsCount.textContent = `${data.length} plantes`;
}

ReloadCount(plants);

const resetFilters = document.querySelector("#resetFilters");

const sortSelect = document.querySelector("#sortSelect");
const categoryFilter = document.querySelector("#categoryFilter");
const searchInput = document.querySelector("#searchInput");

function AppendCategories(select, default_) {
    const AllCategories = [];
    plants.forEach(p => {
        if (!AllCategories.includes(p.category)) {
            AllCategories.push(p.category);
        }
    });
    select.replaceChildren();
    const option = document.createElement("option");
    option.value = "";
    option.textContent = default_;
    select.append(option);

    AllCategories.forEach(c => {
        const option = document.createElement("option");
        option.value = c;
        option.textContent = c;
        select.append(option)
    });
}

AppendCategories(categorieInput, "Choisir une catégorie");
AppendCategories(categoryFilter, "Afficher tous");

function AppliquerFiltrage() {
    plants = JSON.parse(localStorage.getItem("plants"));
    let filtredData = [...plants]
    filtredData = Trie(sortSelect.value, filtredData);
    filtredData = Filtre(categoryFilter.value, filtredData);
    filtredData = Recherche(searchInput.value, filtredData);
    return filtredData;
}

sortSelect.addEventListener("change", () => {
    const filtredData = AppliquerFiltrage();
    AfficherPlants(filtredData, plantCard, emptyState, hasError);
    ReloadCount(filtredData);
});

categoryFilter.addEventListener("change", () => {
    const filtredData = AppliquerFiltrage();
    AfficherPlants(filtredData, plantCard, emptyState, hasError);
    ReloadCount(filtredData);
});
searchInput.addEventListener("input", () => {
    const filtredData = AppliquerFiltrage();
    AfficherPlants(filtredData, plantCard, emptyState, hasError);
    ReloadCount(filtredData);
});

resetFilters.addEventListener("click", () => {
    sortSelect.value = "default";
    categoryFilter.value = "tous";
    searchInput.value = "";
    AfficherPlants(plants, plantCard, emptyState, hasError);
    ReloadCount(plants);
})

const patterns = {
    name: /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phone: /^\+?[0-9]{8,15}$/,
    positive: /^[0-9]+$/,
    decimal: /^\d+(\.\d{1,2})?$/
};

let valid = "";

async function Checkvalidate() {

    let validity = true;

    valid = validateName(nomInput, patterns.name);
    if (valid !== "") validity = false;

    valid = validateSelect(categorieInput, "catégorie");
    if (valid !== "") validity = false;

    valid = validateSelect(expositionInput, "exposition");
    if (valid !== "") validity = false;

    valid = validatePrice(prixInput, patterns.decimal);
    if (valid !== "") validity = false;

    valid = validateQuantity(quantiteInput, patterns.positive);
    if (valid !== "") validity = false;

    valid = await validateImage(image.value);
    if (valid !== "") validity = false;

    if (validity) {
        btnSubmit.classList.remove("disabled");
        btnSubmit.disabled = false;
    }

    else {
        btnSubmit.classList.add("disabled");
        btnSubmit.disabled = true;
    }

}

nomInput.addEventListener("input", async () => {
    valid = validateName(nomInput, patterns.name);
    if (valid !== "") nomError.textContent = valid;
    else nomError.textContent = "";
    await Checkvalidate();
});

categorieInput.addEventListener("change", async () => {
    valid = validateSelect(categorieInput, "catégorie");
    if (valid !== "") categorieError.textContent = valid;
    else categorieError.textContent = "";
    await Checkvalidate();
});

expositionInput.addEventListener("change", async () => {
    valid = validateSelect(expositionInput, "exposition");
    if (valid !== "") expositionError.textContent = valid;
    else expositionError.textContent = "";
    await Checkvalidate();
});

prixInput.addEventListener("input", async () => {
    valid = validatePrice(prixInput, patterns.decimal);
    if (valid !== "") prixError.textContent = valid;
    else prixError.textContent = "";
    await Checkvalidate();
});

quantiteInput.addEventListener("input", async () => {
    valid = validateQuantity(quantiteInput, patterns.positive);
    if (valid !== "") quantiteError.textContent = valid;
    else quantiteError.textContent = "";
    await Checkvalidate();
});


image.addEventListener("input", async () => {
    valid = await validateImage(image.value);
    if (valid !== "") imageError.textContent = valid;
    else imageError.textContent = "";
    await Checkvalidate();
})

plantCard.addEventListener("click", async (event) => {
    const buttonEdit = event.target.closest("[data-edit]");
    if (!buttonEdit) return;
    idModifier = buttonEdit.dataset.edit;
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
    DisabledInputs();
    const plant = plants.find(p => idModifier === p.id);
    FillInputs(
        [nomInput, prixInput, quantiteInput, categorieInput, image, expositionInput],
        [plant.name, plant.price, plant.quantity, plant.category, plant.image, plant.exposition]
    )
    await Checkvalidate();

    btnSubmit.textContent = "Modifier la plante";
});

plantCard.addEventListener("click", (event) => {
    const buttonDelete = event.target.closest("[data-delete]");
    if (!buttonDelete) return;
    idSupprimer = buttonDelete.dataset.delete;
    if (idModifier === idSupprimer) {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        ShowMessage("X cette plante est en modification", "toast-error");
        return;
    }
    ShowDialogue();

    confirmDelete.addEventListener("click", () => {
        dialogue.close();

        plants = JSON.parse(localStorage.getItem("plants"));
        DeletePlant(plants, idSupprimer);
        localStorage.setItem("plants", JSON.stringify(plants));

        idSupprimer = null;

        const filtredData = AppliquerFiltrage();
        AfficherPlants(filtredData, plantCard, emptyState, hasError);

        ReloadCount(filtredData);
        ShowMessage("✔ Plante supprimée avec succée", "toast-error");
    });

});

function AjouterPlantes() {
    const newPlant = {
        "id": crypto.randomUUID(),
        "name": nomInput.value,
        "scientificName": "Non saisie",
        "category": categorieInput.value,
        "exposition": expositionInput.value,
        "watering": "Non saisie",
        "quantity": Number(quantiteInput.value),
        "price": Number(prixInput.value),
        "image": image.value || "https://raw.githubusercontent.com/abdessamad-amimi/FloraDesk/feature/add-plants/assets/images/no_image.png"
    }

    plants = JSON.parse(localStorage.getItem("plants"));

    AddPlant(plants, newPlant);

    localStorage.setItem("plants", JSON.stringify(plants));

    ShowMessage("✔ Plante ajoutée avec succée", "toast-success");
}

function ModifierPlantes() {
    const oldPlant = plants.find(p => p.id === idModifier);
    const newPlant = {
        "id": oldPlant.id,
        "name": nomInput.value,
        "scientificName": oldPlant.scientificName,
        "category": categorieInput.value,
        "exposition": expositionInput.value,
        "watering": oldPlant.watering,
        "quantity": Number(quantiteInput.value),
        "price": Number(prixInput.value),
        "image": image.value
    }
    plants = JSON.parse(localStorage.getItem("plants"));
    EditPlant(plants, newPlant, idModifier);
    localStorage.setItem("plants", JSON.stringify(plants));
    ShowMessage("✔ Plante modifiée avec succée", "toast-edit");
    idModifier = null;
    btnSubmit.textContent = "Ajouter la plante";
    RemoveDisabled();
}

plantForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!idModifier) AjouterPlantes();
    else ModifierPlantes();

    ResetInputs(nomInput, prixInput, quantiteInput, categorieInput, image, expositionInput);

    await Checkvalidate();

    const filtredData = AppliquerFiltrage();
    AfficherPlants(filtredData, plantCard, emptyState, hasError);

    ReloadCount(filtredData);
});

btnCancel.addEventListener("click", async (e) => {
    e.preventDefault();
    ResetInputs(nomInput, prixInput, quantiteInput, categorieInput, image, expositionInput);
    btnSubmit.textContent = "Ajouter la plante";
    idModifier = null;
    RemoveDisabled()
    await Checkvalidate();
});

const dialogue = document.querySelector("#confirm-box");
const cancleDelete = document.querySelector("#cancle-delete");
const confirmDelete = document.querySelector("#confirm-delete");

function ShowDialogue() {
    dialogue.showModal();
    cancleDelete.addEventListener("click", () => {
        dialogue.close();
    });
}

function ShowMessage(content, style) {

    toastContainer.hidden = false;
    toastText.textContent = content;
    toastText.classList.add(style);

    setTimeout(() => {
        toastText.textContent = "";
        toastText.classList.remove(style);
        toastContainer.hidden = true
    }, 3000);
}
const select = document.getElementById('sections');

select.addEventListener('change', (e) => {
    window.location.href = e.target.value;
});

const current = location.pathname.split('/').pop() || 'index.html';
select.value = current;