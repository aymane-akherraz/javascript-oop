let array1 = ["cat", 90, 80, 10, 20, 30, 100, 50, "dog"];
let numbers = array1.filter(item => typeof item === "number"); // -> [90, 80, 10, 20, 30, 100, 50]
console.log(numbers[0]);

// Ascending order
console.log(numbers.sort((a, b) => a - b)); // [10, 20, 30, 50, 80, 90, 100]

// Descending order
console.log(numbers.sort((a, b) => b - a)); // [100, 90, 80, 50, 30, 20, 10]
