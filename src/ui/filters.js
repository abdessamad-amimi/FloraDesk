export function Trie(ordre, data) {
    const orderedData = [...data];

    if (ordre === "default")
        return data;

    if (ordre === "name-asc")
        return orderedData.sort((a, b) => {
            const nameA = a.name.toLowerCase();
            const nameB = b.name.toLowerCase();
            if (nameA < nameB) return -1;
            if (nameA > nameB) return 1;
            return 0;
        });

    if (ordre === "name-desc")
        return orderedData.sort((a, b) => {
            const nameA = a.name.toLowerCase();
            const nameB = b.name.toLowerCase();
            if (nameA < nameB) return 1;
            if (nameA > nameB) return -1;
            return 0;
        });

    if (ordre === "price-asc")
        return orderedData.sort((a, b) => a.price - b.price);

    if (ordre === "price-desc")
        return orderedData.sort((a, b) => b.price - a.price);

    if (ordre === "qty-asc")
        return orderedData.sort((a, b) => a.quantity - b.quantity);

    if (ordre === "qty-desc")
        return orderedData.sort((a, b) => b.quantity - a.quantity)

}

export function Filtre(value, data) {

    if (value === "tous") return data;

    return data.filter(d => d.category === value)
}

export function Recherche(value, data){
    return data.filter(d => d.name.toLowerCase().trim().includes(value.toLowerCase()) || 
                        (d.scientificName ?? "").toLowerCase().trim().includes(value.toLowerCase()))
}