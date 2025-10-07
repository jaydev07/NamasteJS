let radius = [3,1,2,4];

const calculate = (radius, calculateFunction) => {
    let output = [];
    for (let i=0; i < radius.length; i++) {
        output.push(calculateFunction(radius[i])); 
    }

    return output;
}

const getArea = (r) => {
    return Math.PI * r * r;
}

const getCircumference = (r) => {
    return 2 * Math.PI * r;
}

console.log("Area: ", calculate(radius, getArea));
console.log("Circumference: ", calculate(radius, getCircumference));