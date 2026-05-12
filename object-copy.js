const original = {
    name: "Alice",
    settings: {
        theme: "dark",
        languages: ["en", "ru"]
    }
};

function deepCloone(obj) {
    return structuredClone(obj)
}

// или
function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj))
}

const copy = deepClone(original);

copy.settings.theme = "light";
copy.settings.languages.push("fr");

console.log(original.settings.theme); // "dark"
console.log(original.settings.languages); // ["en", "ru"]