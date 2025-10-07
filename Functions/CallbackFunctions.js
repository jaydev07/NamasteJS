// What is callback function : Callback Functions are those which can be passed as an argument in another functions

// Call Stack is actually the "Main thread of JS"
// You should never block the Main thread in javascript and to do so you need to use asyn-await operations in js
setTimeout(function () {
    console.log("timer");
}, 5000)

function x(y) {
    console.log("x");
    y();
}

function y() {
    console.log("y");
}

x(y);

function a() {
    var count = 0;
    return function () {
        console.log("Count: ", ++count);
    }
}

let b = a();

b();
b();
b();