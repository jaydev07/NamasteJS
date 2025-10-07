a();
// b(); // This will throw an error because of hoisting

// -> Function Statement OR Function Declaration
function a() {
    console.log("a called");
}

// -> Function Expression
var b = function () {
    console.log("b called")
}
b();

// -> Name Function Expression
var c = function xyz() {
    console.log(xyz);
}
c();
// xyz(); // This will give an error because "xyz" function is not defined in the global space

// -> Anonymous Function : A function without name
// function () {

// }

// -> First Class Functions : The ability to use functions as values
// To pass one function into another function as argument or to return a function from another function