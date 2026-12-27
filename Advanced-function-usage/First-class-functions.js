/* 1- function can be stored in a variable */

// Anonymous function expression
let sum = function(a, b) {
    return a + b;
};
console.log(sum(10, 20)); // -> 30

// Named function expression
const factorial = function fact(n) {
  return n <= 1 ? 1 : n * fact(n - 1);
};

/* 2- function can also be treated as an argument passed to another function */

function executeOperation(operation, firstArg, secondArg) {
    return operation(firstArg, secondArg);
}
console.log(executeOperation(sum, 10, 20)); // -> 30


/* 3- function can also be returned by another function */

function getMultiplyBy(multiplier) {
    return function(a) {
        return a * multiplier;
    }
}
let multiplyBy3 = getMultiplyBy(3);
console.log(multiplyBy3(2)); // -> 6
console.log(getMultiplyBy(5)(10)); // -> 50
