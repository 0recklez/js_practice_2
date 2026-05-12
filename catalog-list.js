const products = [
    {
        name: "Смартфон Vivo",
        price: 39990,
        category: "Электроника"
    },
    {
        name: "Ноутбук Lenovo",
        price: 74990,
        category: "Электроника"
    },
    {
        name: "Беспроводные наушники Sony",
        price: 12990,
        category: "Электроника"
    },
    {
        name: "Куртка стонайленд",
        price: 45990,
        category: "Одежда"
    },
    {
        name: "Кроссовки nike",
        price: 11990,
        category: "Одежда"
    },
    {
        name: "Рюкзак Xiaomi",
        price: 3490,
        category: "Одежда"
    }
];

function getTotalPriceByCategory(category) {
    return products
    .filter((product) => product.category == category)
    .reduce((sum, element) => sum += element.price, 0)
}

console.log(getTotalPriceByCategory("Одежда"))
console.log(getTotalPriceByCategory("Электроника"))

