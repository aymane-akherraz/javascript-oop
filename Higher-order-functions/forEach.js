const cart = [
    { name: "Laptop", price: 999 },
    { name: "Mouse", price: 25 },
    { name: "Keyboard", price: 75 }
];

let total = 0;

cart.forEach((item, index) => {
    total += item.price;
    console.log(`${index + 1}. ${item.name}: $${item.price}`);
});

console.log(`Total: $${total}`);
