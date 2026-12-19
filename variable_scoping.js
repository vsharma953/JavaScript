//Block Scope
// {
//     var age = 20; // acsess
//     // let  age = 20 ; // not 
//     // const age = 20; //not
// }

// console.log(age);





// //Function Scoping
// function sayHello(){
//     var fullName = "Vishal Sharma";
//     console.log("Full Name :" ,fullName); //access
// }
// //console.log("Full Name :" ,fullName); //function scope Not access
// sayHello();



//Golbal Scoping
// const age = 20;
// console.log(age);

// {
//     console.log(age)
// }
// if(true){
//     console.log(age)
// }
// for (let i=0; i<=2;i++){
//     console.log(age);
// }

// function sayHello(){
//     console.log("hi",age);
// }
// sayHello();


//Temporal Dead Zone
console.log(marks);    //let,const not accesable
console.log("vishal");
const marks = 100;
console.log(marks);

