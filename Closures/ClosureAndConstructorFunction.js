// Constructor function

// Closures can be used in Data Hiding and Encaplusation
function Counter() {
    var count = 0;

    this.incrementCounter = () => {
        count++;
        console.log(count);
    }

    this.decrementCounter = () => {
        count--;
        console.log(count);
    }
}

let counter1 = new Counter();

// Closure
counter1.incrementCounter();
counter1.incrementCounter();
counter1.decrementCounter();