function x() {
    for (let i=1; i<=5; i++) {
        setTimeout(function () {
            console.log(i);
        }, i*1000)
    }
}

// x();

a();
function a() {

    for (var i=1; i<=5; i++) {
        function closure(x) {
            setTimeout(function () {
                console.log(x);
            }, x*1000)
        }
        closure(i);
    }
}