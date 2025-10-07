const p1 = new Promise((resolve, reject) => {
    setTimeout(() => resolve("Promise1"), 10000);
});

const p2 = new Promise((resolve, reject) => {
    setTimeout(() => resolve("Promise2"), 5000);
});

const handlePromises = async () => {
    console.log("Namaste");
    const v1 = await p1;
    console.log(v1);
    const v2 = await p2;
    console.log(v2);

    const p3 = new Promise((resolve, reject) => {
        setTimeout(() => resolve("Promise3"), 10000);
    });

    const v3 = await p3;
    console.log(v3);
};

handlePromises();