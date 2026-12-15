// Conditional Statements in JavaScript 

//  Q1: Example of if-else statement
let age = 53;
if(age >= 18) {
    console.log("You are an adult");
}
else {
    console.log("You are a minor");
}



// Q2: Example of if-else-if statement
let marks = 85;
if(marks >= 90) {
    console.log("Grade: A");
}
else if(marks >= 80) {
    console.log("Grade: B");
}
else if(marks >= 70) {
    console.log("Grade: C");
}
else if(marks >= 60) {
    console.log("Grade: D");
}
else {
    console.log("Grade: F");
}


// Q3: Example of switch statement
let day = 3;
switch(day)
{
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid day");
}