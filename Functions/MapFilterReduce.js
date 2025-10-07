const arr = [5, 1, 3, 2, 6];

let output = arr.map((x) => {
    return x.toString(2);
});

console.log("Return binary of an array elements: ", output);

output = arr.filter((x) => {
    return x % 2 !== 0;
});

console.log("Return odd numbers: ", output);

output = arr.reduce((result, curr) => {
    result = result < curr ? curr : result;
    return result;
}, arr[0]);

console.log("Return Max number in array: ", output);

const input = [
    { first: "Jaydev", last: "Bhavsar", age: 24 },
    { first: "Yash", last: "Shah", age: 25 },
    { first: "Shubh", last: "Parmar", age: 25 },
    { first: "Viraj", last: "Chheda", age: 25 },
];

output = input.map((name) => {
    return name.first + " " + name.last;
});

console.log("Map full name: ", output);

output = input.filter(name => {
    if (input.find(person => person.age === name.age && person.first !== name.first && person.last !== name.last)) {
        return name;
    }
});

console.log("Filter same age group: ", output);

let hashMap = {};
for (let i = 0; i < input.length; i++) {

    if (!hashMap[input[i].age]) {
        hashMap[input[i].age] = 0;
    }
    hashMap[input[i].age] += 1;
}
console.log("HashMap: ", hashMap);

output = input.filter(name => {
    if (hashMap[name.age] > 1) {
        return name;
    }
});

console.log("Return same age group using hashMap: ", output);

output = input.reduce((result, current) => {

    if (!result[current.age]) {
        result[current.age] = 0;
    }
    result[current.age] += 1;
    return result;

}, {});

console.log("Reduce same age group using reduce function: ", output);

output = input.filter(name => {
    return name.age < 25;
}).map(name => {
    return name.first;
})

console.log("Filter age less than 25: ", output);
