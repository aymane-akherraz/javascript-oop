let array1 = ["cat", 90, 80, 10, 20, 30, 100, 50, "dog"];
console.log(array1.some(item => typeof item === "number")); // -> true

let array2 = [90, 80, 10, 20, 30, 100, 50];
console.log(array2.every(item => item > 0)); // -> true
