export function AfficherPlants(data, container, emptyState) {
    container.replaceChildren();
    if(data.length === 0){
        emptyState.hidden = false;
        return ;
    }
    emptyState.hidden = true
    data.forEach(d => {
        const plantCard = document.createElement("div");
        plantCard.classList.add("plant-card");

        const plantImage = document.createElement("div");
        plantImage.classList.add("plant-image");

        const img = document.createElement("img");
        img.src = d.image;
        img.alt = d.name;

        const plantCategory = document.createElement("span");
        plantCategory.classList.add("plant-category");
        plantCategory.textContent = d.category;

        plantImage.append(img, plantCategory);

        const plantContent = document.createElement("div");
        plantContent.classList.add("plant-content");

        const plantTitle = document.createElement("div");
        plantTitle.classList.add("plant-title");

        const titleInfo = document.createElement("div");

        const plantName = document.createElement("h3");
        plantName.textContent = d.name;

        const scientificName = document.createElement("p");
        if(d.scientificName) scientificName.textContent = d.scientificName;

        titleInfo.append(plantName, scientificName);

        const stockStatus = document.createElement("span");
        stockStatus.classList.add("stock-status");
        stockStatus.style.fontWeight = "bold"
        if(d.quantity === 0){
            stockStatus.textContent = "Repture de stock";
            stockStatus.style.color = "#383838";
            stockStatus.style.backgroundColor = "#38383832";
        }
        else if(d.quantity < 6){
            stockStatus.textContent = "Stock critique";
            stockStatus.style.color = "rgba(255, 0, 0, 0.98)";
            stockStatus.style.backgroundColor = "rgba(255, 0, 0, 0.19)"
        }
        else{
            stockStatus.textContent = "Disponible";
        }

        plantTitle.append(titleInfo, stockStatus);

        const plantDetails = document.createElement("div");
        plantDetails.classList.add("plant-details");

        const exposure = document.createElement("div");

        const exposureLabel = document.createElement("span");
        exposureLabel.textContent = "Exposition";

        const exposureValue = document.createElement("strong");
        exposureValue.textContent = d.exposition;

        exposure.append(exposureLabel, exposureValue);

        const watering = document.createElement("div");

        const wateringLabel = document.createElement("span");
        wateringLabel.textContent = "Arrosage";

        const wateringValue = document.createElement("strong");
        wateringValue.textContent = d.watering;

        watering.append(wateringLabel, wateringValue);

        plantDetails.append(exposure, watering);

        const plantFooter = document.createElement("div");
        plantFooter.classList.add("plant-footer");

        const quantity = document.createElement("div");

        const quantityLabel = document.createElement("span");
        quantityLabel.textContent = "Quantité";

        const quantityValue = document.createElement("strong");
        quantityValue.textContent = d.quantity;

        quantity.append(quantityLabel, quantityValue);

        const plantPrice = document.createElement("div");
        plantPrice.classList.add("plant-price");

        const priceLabel = document.createElement("span");
        priceLabel.textContent = "Prix unitaire";

        const priceValue = document.createElement("strong");
        priceValue.textContent = `${d.price} DH`;

        plantPrice.append(priceLabel, priceValue);

        plantFooter.append(quantity, plantPrice);

        const plantActions = document.createElement("div");
        plantActions.classList.add("plant-actions");

        const editButton = document.createElement("button");
        editButton.classList.add("btn-edit");
        editButton.textContent = "Modifier";
        editButton.dataset.edit = d.id;

        const deleteButton = document.createElement("button");
        deleteButton.classList.add("btn-delete");
        deleteButton.textContent = "Supprimer";
        deleteButton.dataset.delete = d.id;

        plantActions.append(editButton, deleteButton);

        plantContent.append(
            plantTitle,
            plantDetails,
            plantFooter,
            plantActions
        );

        plantCard.append(plantImage, plantContent);

        container.append(plantCard);
    });

    return data.length;
}