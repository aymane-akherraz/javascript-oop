let emptySet = new Set(); // -> {}
console.log(emptySet.size); // -> 0

let petsSet = new Set(["cat", "dog", "cat"]); // -> {"cat", "dog"}
console.log(petsSet.size); // -> 2


// Checking the presence of the element

console.log(petsSet.has("cat")); // -> true
console.log(petsSet.has("shark")); // -> false

// add, delete and clear set

console.log(petsSet.size); // -> 2
petsSet.add("shark");
petsSet.add("hamster");
console.log(petsSet.size); // -> 4
console.log(petsSet.has("shark")); // -> true
console.log(petsSet.delete("dog")); // -> true
console.log(petsSet.delete("dog")); // -> false
console.log(petsSet.size); // -> 3
petsSet.clear();
console.log(petsSet.size); // -> 0

// Walking through the set elements

petsSet = new Set(["cat", "dog", "hamster"]); // -> {"cat", "dog", "hamster"} 
petsSet.forEach((value, key) => console.log(`(${value}:${key})`)); // -> (cat:cat) -> (dog:dog) -> (hamster:hamster)

// Walking through the set elements using iterators

let petsIterator = petsSet.values();
console.log(petsIterator.next().value); // -> cat
console.log(petsIterator.next().value); // -> dog
console.log(petsIterator.next().value); // -> hamster

petsIterator = petsSet.values();
let result = petsIterator.next();
while (!result.done) {
    console.log(result.value); // -> cat -> dog -> hamster
    result = petsIterator.next();
}

// The spread operator in sets

petsSet = new Set(["cat", "dog", "hamster"]); // -> {"cat", "dog", "hamster"}
console.log(petsSet instanceof Set); // -> true
let petsArray = [...petsSet]; // -> ["cat", "dog", "hamster"]
console.log(petsArray instanceof Array); // -> true
