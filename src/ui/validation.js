export function validateName(input, pattern) {
    const value = input.value.trim();

    if (value.length === 0) {
        return "Le nom est obligatoire";
    }

    if (value.length < 4) {
        return "Le nom doit contenir au moins 4 caractères";
    }

    if (!pattern.test(value)) {
        return "Veuillez entrer un nom valid"
    }

    return "";
}

export function validateSelect(option, champ) {
    if (option.value === "") {
        return `Veuillez choisir une ${champ}`;
    }

    return "";
}

export function validatePrice(input, pattern) {
    const value = input.value.trim();

    if (value == "") return "Le prix est obligatoire";

    if (!pattern.test(value) || value < 0) return "Entrer un prix valid";

    return "";
}

export function validateQuantity(input, pattern) {
    const value = input.value.trim();

    if (value == "") return "La quantité est obligatoire";

    if (!pattern.test(value) || value < 0) return "Entrer une quantitée valid";

    return "";
}

function IsValidImage(url) {
    return new Promise((resolve) => {
        const img = new Image();

        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);

        img.src = url;
    });
}

export async function validateImage(input) {
    const url = input;
    console.log(url)

    if(url === "") return "";

    const isValid = await IsValidImage(url);

    if (!isValid) {
        return "Entrer un URL d'une image valid.";
    } else {
        return "";
    }
}