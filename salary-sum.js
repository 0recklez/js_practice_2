const salaries = {
    Alice: 500,
    Bob: 700,
    Charlie: 300
};

function getTotalSalary(obj) {
    let sum = 0;
    for (const [key, value] of Object.entries(obj)) {
        sum += value
    }
    return sum
}

console.log(getTotalSalary(salaries))