// Q1:Functions definition
// function sayMyName(){
//     for (let i = 0; i < 5; i++){
//         console.log("Vishal Sharma");
//     }
// }
// sayMyName();


// Q2: addition of two numbers
// function sum(a,b){
//     console.log(a+b);
// }
// sum(10,20);


// Q3: single parameter 
// function printNumber(num){  //parameter
//     console.log(num);
// }
// printNumber(10); //argument


// Q4: Average of two numbers
// function getAverage(a,b){
//     let avg = (a+b)/2;
//     console.log(avg);
// }
// getAverage(10,20);


//Q5: Return statement
// function getSum(a,b,c){
//     let sum = a+b+c;
//     return sum;
// }
// let result = getSum(10,20,30); // function call
// console.log("Result: " + result);


//Q6 Return
// function getMYName(firstName, lastName){
//     let fullName = firstName + " " + lastName;
//     return fullName;
// }
// let result = getMYName("Vishal", "Sharma");
// console.log("Full Name: " + result);

//Q7 
const Multiplication = function(a,b){
    
    return a*b;
    // let result = a*b;
    // return result;
}
let result = Multiplication(10,20);
console.log("Multiplication: " + result);

//Q8 Arrow function
const Division = (a, b) => {
    return a/b;
}
let result1 = Division(20,10);
console.log("Division: " + result1);


//Q9 Arrow function with single parameter
let getSquare = (num) =>
    { 
        return num*num; 

    }
let result2 = getSquare(5);
console.log("Square: " + result2);
