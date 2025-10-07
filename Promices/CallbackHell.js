//Callback Hell
createOrder(cart, function () {
    proceedToPay(orderId, function () {
        showOrderSummary(orderId, function () {
            updateWallet(orderId);
        });
    });
});

// Promise Chaining
createOrder(cart)
    .then((orderId) => proceedToPay(orderId))
    .then((orderId) => showOrderSummary(orderId))
    .then((orderId) => updateWallet(orderId));
