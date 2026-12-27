let funA = function(a, b) {
    return a + b;
}
let decor = function(fn) {
    return function(arg1, arg2) {
        let result = fn(arg1, arg2);
        console.log(`result ${result}`);
        return result;
    }
}
let funB = decor(funA);
console.log(funA(3, 4)); // -> 7
funB(3, 4); // -> result 7


let factorial = function (n) {
    return n > 1 ? factorial(n-1) * n : 1;
}
let decorator = function(fn) {
    let results = new Map();
    return function(n) {
        let result = results.get(n);
        if(!result) {
            result = fn(n);
            results.set(n, result);
            console.log(`... calc ${n} -> ${result}`);
        } else {
            console.log(`... found ${n} -> ${result}`);
            }
        return result;
    }
}
factorial = decorator(factorial);
console.log(factorial(5))
console.log(factorial(4))
console.log(factorial(6))
