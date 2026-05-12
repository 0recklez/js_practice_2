/**
 * @param {number} n
 * @return {Function} counter
 */
var createCounter = function(n) {
    let counter = n;
    return function() {
        return counter++
    };
};

let counter = createCounter(10)
console.log(counter())
console.log(counter())
console.log(counter())