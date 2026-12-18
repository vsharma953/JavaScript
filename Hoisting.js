
//function hoisting
// {
// function sayMyName(final) {
//     console.log(final);
// }
// sayMyName('Vishal');
// }

//variable hoisting
// console.log(Myname); // Vishal
// var Myname = "Vishal";


//function expression hoisting
// sayMyName('Vishal'); // ReferenceError
// let sayMyName = function(final) {
//     console.log(final);
// }


//class hoisting not possible
// const person1 = new Person();
// class Person {
//        name = "Vishal";
// }

//function call stack - LIFO (Last In First Out) - Stack
// function greetMe(greet,fullName){
//     console.log("hello" ,fullName);
//     greet()

// }
// function greet(){
//     console.log("Namaste Duniya!");
// }

// greetMe(greet, "Vishal");

//function call hoisting

//function  ko data sturuce ke ander store kar sakte array me
// const arr =[
//     function(a,b){
//         return a+b;
//     },
//     function(a,b){
//         return a-b;
//     },
//     function(a,b){
//         return a*b;
//     }
// ];
// let first = arr[2];
// let ans = first(5,10);
// console.log(ans);

// obj se 
let obj = {
    age:20,
    wt:60,
    ht:178,
    greet: ()=>{
        console.log("hello Dunia");
    }
}
console.log(obj.age);
obj.greet();

//Function -> first class citizen
// assign to variable
// as arg
//return function
//we function in DS.
//properties