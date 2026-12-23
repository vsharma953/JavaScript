//compile time error

//syntax error
// console.log(1;

//Runtime error
//Reference error
// console.log(x);

//----------------------------------------------

// try{
//     console.log("try block start here");
//     console.log(x);
//     console.log("try block end here");
// }
// catch(e){
//     console.log("catch block start here");
//   //  console.log("your error is here" , err)
// }
// finally{
//     console.log("I will run everytime, as i am finally block");
// }

//----------------------------------------------

// lets create a custom error
// try{
//         //Refrence errror
//         console.log(x);
// }
// catch(err){
//     throw new Error("Bhai pehle declare kro, fir print karna");
// }

//----------------------------------------------


let errorCode = 100;
if(errorCode == 100){
    throw new Error("Inavlid Json");
}