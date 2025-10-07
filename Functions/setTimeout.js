import fetch from "node-fetch";

console.log("start");

setTimeout(() => {
    console.log("callback");
}, 5000);

fetch("https://pokeapi.co/api/v2/pokemon/ditto").then((res) => {
    console.log("Response: ", res);
}).catch(err => {
    console.log("Error: ", err);
})

let start = new Date().getTime();
let end = start + 10000;

while (end >= start) {
    start = new Date().getTime();
}

console.log("end");