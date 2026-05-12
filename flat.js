// This is a JavaScript coding problem from BFE.dev 
/**
 * @param { Array } arr
 * @param { number } depth
 * @returns { Array }
 */
function flat(arr, depth = 1) {
    const result = [];
    arr.forEach(element => {
        if (Array.isArray(element) && depth > 0) {
            result.push(...flat(element, depth - 1));
        }
        else {
            result.push(element)
        }
    });
    return result
}

const arr = [1, [2], [3, [4]]];
console.log(flat(arr))
