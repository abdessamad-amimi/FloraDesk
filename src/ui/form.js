export function ResetInputs(...inputs){
    inputs.forEach(input => {
        input.value = "";
    });
}

export function EmptyErrors(...labels){
    labels.forEach(label => {
        label.textContent = "";
    });
}

export function FillInputs(inputs, values) {
    inputs.forEach((input, index) => {
        input.value = values[index];
    });
}

export function AddPlant(data, newPlant){
    return data.unshift(newPlant);
}

export function EditPlant(data, newPlant, id){
    const index = data.findIndex(d => id === d.id);
    if(index === -1) return false;
    data.splice(index, 1, newPlant);
}

export function DeletePlant(data, id){
    const index = data.findIndex(d => id === d.id);
    if(index === -1) return false;
    data.splice(index, 1);
}