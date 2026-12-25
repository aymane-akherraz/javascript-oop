let emptyMap = new Map();
let petsMap = new Map([["cats", 1], ["dogs", 2], ["hamsters", 5]]);
console.log(emptyMap.size); // -> 0
console.log(petsMap.size); // -> 3

// Checking the presence of the element

petsMap = new Map([["cats", 1], ["dogs", 2], ["hamsters", 5]]);
console.log(petsMap.has("dogs")); // -> true
console.log(petsMap.has("sharks")); // -> false
console.log(petsMap.has(1)); // -> false

// handling elements

petsMap = new Map([["cats", 1], ["dogs", 2], ["hamsters", 5]]);
console.log(petsMap.get("hamsters")); // -> 5
petsMap.set("hamsters", 6);
console.log(petsMap.get("hamsters")); // -> 6
petsMap.delete("hamsters");
console.log(petsMap.get("hamsters")); // -> undefined
petsMap.clear();
console.log(petsMap.size); // -> 0

// Walking through the map elements using forEach

let anotherPetsMap = new Map([["snakes", 1], ["cats", 3], ["dogs", 2]]);
anotherPetsMap.forEach((value, key) => console.log(`${key} : ${value}`)); // -> snakes : 1 -> cats : 3 -> dogs : 2

// Walking through the set elements using iterators

anotherPetsMap = new Map([["snakes", 1], ["cats", 3], ["dogs", 2]]);
let petValuesIterator = anotherPetsMap.values();
console.log(petValuesIterator.next().value); // -> 1
console.log(petValuesIterator.next().value); // -> 3
console.log(petValuesIterator.next().value); // -> 2

anotherPetsMap = new Map([["snakes", 1], ["cats", 3], ["dogs", 2]]);
let petKeysIterator = anotherPetsMap.keys();
console.log(petKeysIterator.next().value); // -> snakes
console.log(petKeysIterator.next().value); // -> cats
console.log(petKeysIterator.next().value); // -> dogs

anotherPetsMap = new Map([["snakes", 1], ["cats", 3], ["dogs", 2]]);
let petEntriesIterator = anotherPetsMap.entries();

console.log(petEntriesIterator.next().value); // -> [ 'snakes', 1 ]
console.log(petEntriesIterator.next().value); // -> [ 'cats', 3 ]
console.log(petEntriesIterator.next().value); // -> [ 'dogs', 2 ]


let petsIterator = anotherPetsMap.entries();
let result = petsIterator.next();
while (!result.done) {
    console.log(result.value); // -> ["snakes", 1] -> "cats", 3] -> ["dogs", 2]
    result = petsIterator.next();
}

// Walking through the elements using for of

let petsArray = ["cat", "dog", "hamster"];
for (let pet of petsArray) {
    console.log(pet); // -> cat -> dog -> hamster
};

let petsSet = new Set(["cat", "dog", "hamster"]);
for (let pet of petsSet) {
    console.log(pet); // -> cat -> dog -> hamster
};

petsMap = new Map([["cats", 1], ["dogs", 3], ["hamsters", 2]]);
for (let pet of petsMap) {
    console.log(pet); // -> ["cats", 1] -> ["dogs", 3] -> ["hamsters", 2]
    console.log(pet[0]); // -> cats -> dogs -> hamsters
    console.log(pet[1]); // -> 1 -> 3 -> 2

}

// The spread operator in sets

petsMap = new Map([["cats", 1], ["dogs", 3], ["hamsters", 2]]);
console.log(petsMap instanceof Map); // -> true
petsArray = [...petsMap]; // -> [["cats", 1], ["dogs", 3], ["hamsters", 2]]
console.log(petsArray instanceof Array); // -> true
