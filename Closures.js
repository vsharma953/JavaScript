
function outerFunction(){
    let name = "Vishal"; // let -> block scoped

    function innerFunction(){
        // is the inner function that from closure
        //let name = "sharma"; // phale ye print karega
        console.log(name);
    }
    innerFunction();
}
outerFunction();


