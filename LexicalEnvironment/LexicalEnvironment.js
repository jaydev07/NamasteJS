var y=1;
a();
p();

function a() {
    var z=10;
    b();
    function b() {
        console.log(z,y);
        if (y<3) {
            y++;
            a()
        }
    }
}

function p() {
    o();
    function o() {
        // This will throw an error because z is not present in the Lexical Environment of o()
        console.log(z);
    }
}

