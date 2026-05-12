const array = [
    { name: 'width', value: 123 },
    { name: 'height', value: 222 }
];

let arrayObject = {};

array.forEach(element => {
    arrayObject[element.name] = element.value
});
console.log(arrayObject)