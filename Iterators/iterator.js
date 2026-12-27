let s = new Set([1, 30]);
s.add(500);
s.add(50);

let it = s[Symbol.iterator]();
console.log(it.next().value); // -> 1
console.log(it.next().value); // -> 30
console.log(it.next().value); // -> 500
console.log(it.next()); // -> {done: false, value: 50}
console.log(it.next()); // -> {done: true, value: undefined}

// Let's create our custom iterator

almostIterable = {
    data: [10, 30, 60, 20, 90],

    iterator: function () {
        let index = -1;
        let data = this.data;
        return {
            next: function () {
                index++;
                return {
                    value: data.length === index ? undefined : data[index],
                    done: data.length === index
                }
            }
        }
    }
}
it = almostIterable.iterator();
console.log(it.next()); // -> {value: 10, done: false}
console.log(it.next()); // -> {value: 30, done: false}

// for( let a of almostIterable ) { // -> TypeError: almostIterable is not iterable
// console.log(a); 
// }
// console.log(...almostIterable);  // -> TypeError: almostIterable is not iterable
// console.log([...almostIterable]);  // -> TypeError: almostIterable is not iterable

almostIterable = {
    data: [10, 30, 60, 20, 90],

    [Symbol.iterator]: function () {
        let index = -1;
        let data = this.data;
        return {
            next: function () {
                index++;
                return {
                    value: data.length === index ? undefined : data[index],
                    done: data.length === index
                }
            }
        }
    }
}

it = almostIterable[Symbol.iterator]();
for (let a of almostIterable) {
    console.log(a);
}
console.log(...almostIterable);
console.log([...almostIterable]);
