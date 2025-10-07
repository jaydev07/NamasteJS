// console.log(a);
let a=1;
const b=2;
var c=3;
x();

function x() {
    console.log(a,b,c);
    y();
    
    function y() {
        let a=4;
        const b=5;
        var c=6;
        console.log(a,b,c);
    }
}