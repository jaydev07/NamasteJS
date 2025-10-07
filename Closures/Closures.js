function x() {
    let a=7, b=10;
    return function y() {
        console.log(a);
    }
}

var z = x();
console.log(z());

// Note : In case of clousers currently "y" function is not using "b" variable so the garbage collector will dump this "b" variable when the clouser is called.