const categories = {
    name: "Electronics",
    subcategories: [
        {
            name: "Phones",
            subcategories: [
                { name: "Smartphones", subcategories: [] },
                { name: "Feature Phones", subcategories: [] }
            ]
        },
        {
            name: "Computers",
            subcategories: [
                { name: "Laptops", subcategories: [] },
                { name: "Desktops", subcategories: [] }
            ]
        }
    ]
}

function findCategory(searchName, tree) {
    if (tree.name == searchName) {
        return tree
    }
    for (let sub of tree.subcategories) {
        const result = findCategory(searchName, sub);
        if (result) {
            return result
        }
    }
    return null
}

console.log(findCategory('Laptops', categories))