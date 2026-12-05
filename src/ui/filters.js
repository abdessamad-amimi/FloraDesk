export function Trie(ordre, data) {
    const orderedData = [...data];

    if (ordre === "default")
        return data;

    if (ordre === "name-asc")
        return orderedData.sort((a, b) => 
            a.name.localeCompare(b.name, "fr", { sensitivity: "base" })
        );

    if (ordre === "name-desc")
        return orderedData.sort((a, b) =>
            b.name.localeCompare(a.name, "fr", { sensitivity: "base" })
        );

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

    if (value === "") return data;

    return data.filter(d => d.category === value)
}

export function Recherche(value, data){
    return data.filter(d => d.name.toLowerCase().trim().includes(value.toLowerCase()) || 
                        (d.scientificName ?? "").toLowerCase().trim().includes(value.toLowerCase()))
}