// 1. pending , 2.Fulfilled , 3.Rejected

//-----------------------------------------------------------------------

// let firstpromise = new Promise((resolve, reject) => {
//     console.log("Vishal");
//     resolve("Success"); // Optional: marks the promise as fulfilled
// });

//----------------------------------------------------------------------

// let firstpromise = new Promise((resolve, reject) => {
//     console.log("Vishal");
//     reject(new Error("Internal server Error")); 
// });

//----------------------------------------------------------------------

//asynchronus Ex - 1
// function sayMyName(){
//     console.log("My name is Vishal Sharma")
// }
// setTimeout(sayMyName,10000);

//EX -2 
// setTimeout(function sayMyName(){
//     console.log("My name is Vishal Sharma")
// },10000);   

//-------------------------------------------------------------

// promise ex
// let firstpromise = new Promise((resolve, reject) => {

//     setTimeout(function sayMyName(){
//         console.log("My name is Vishal Sharma")
//     },1000);
//     resolve(1); //fullfilled

// });

//-----------------------------------------------------------

// promise - fullfilled -> then()
//         - failure/reject -> catch()
//         - finally - hamesa chalega
//-----------------------------------------------------------

// let promise1 = new Promise((resolve,reject) =>{
//     let success = true;
//     if(success){
//         resolve("promise Fulfilled");
//     }
//     else {
//         reject("promise Rejected");
//     }
// });

// promise1.then((message) => {
//     console.log("Then ka message is " + message);
// }).catch((error) => {
//     console.log("Error : " + error);
// }).finally((message) =>{
//     console.log("mai to final hu chalunga to pakka"); //hamesa chalega
// })


//promise chaning
let promise1 = new Promise((resolve , reject) => {
    setTimeout(resolve,1000,"First");
})
let promise2 = new Promise((resolve , reject) => {
    setTimeout(resolve,2000,"Second");
})
let promise3 = new Promise((resolve , reject) => {
    setTimeout(resolve,4000,"Third");
})

Promise.all([promise1,promise2,promise3])
.then((values) =>{
    console.log(values);
})
.catch((error) => {
    console.log("error :" + error);
})