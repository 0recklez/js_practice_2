const products = [
    { name: "Phone", category: "Electronics" },
    { name: "TV", category: "Electronics" },
    { name: "Jeans", category: "Clothing" },
    { name: "T-shirt", category: "Clothing" },
    { name: "Blender", category: "Home" }
];

function countByCategory(products) {
    let result = {};
    products.forEach(element => {
        const category = element.category;
        if (result[category]) {
            result[category] += 1
        }
        else {
            result[category] = 1
        }
    })
    return result
}

console.log(countByCategory(products))