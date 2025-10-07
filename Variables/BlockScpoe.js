var a=100;
let b=200;
const c=300;
{
    var a=10; // this var variable is in global execution context
    let b=20;
    const c=30;
    console.log(a,b,c);
}

x();
console.log(a,b,c);

function x() {
    var a=1; // this var variable is in function's execution context
    let b=2;
    const c=3;
    console.log(a,b,c);
}