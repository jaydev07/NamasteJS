const createOrder = () => {
    
    const promise = new Promise((resolve,reject) => {
        let orderId = "1";
        if (orderId) {
            // Creating fake timeout representing database call
            setInterval(() => {
                resolve(orderId);
            }, 5000);
        } else {
            reject(new Error("Order not created"));
        }
    });
    
    return promise;
}

createOrder().then((orderId) => {
    return console.log("orderId: ", orderId);
}).catch((error) => {
    return console.log("Error: ", error.message);
});