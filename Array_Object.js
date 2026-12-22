// Q1: Object is a collection of key value pairs
// let obj = {
//     name: "vishal",
//     age: 29,
//     weight: 60,
//     height: 175,
//     greet: function(){
//         console.log("hello jee kaise ho");
//     }
// }
// console.log(obj);
// obj.greet();
// console.log(typeof (obj)); // object

// Q2: Array is a collection of items/elements
// let arr = [1, 2, 3, 4, 5];
// console.log(arr);
// console.log(typeof (arr)); // object

// Q3: Array constructor
// let arr2 = new Array(1,'blue',true,undefined,null);
// console.log(arr2 [0]);
// console.log(arr2);
// console.log(typeof (arr2)); // object

// Q4: Array methods
// let arr3 = [1, 2, 3, 4, 5];
// arr3.push(6); // add element at the end
// console.log(arr3); // [1, 2, 3, 4, 5, 6]

// arr3.pop(); // remove element from the end
// console.log(arr3); // [1, 2, 3, 4, 5]

// arr3.shift(); // remove element from the start
// console.log(arr3); // [2, 3, 4, 5]

// arr3.unshift(0); // add element at the start
// console.log(arr3); // [0, 2, 3, 4, 5]

// arr3.slice(1, 4); // extract elements from index 1 to 3
// console.log(arr3); // [0, 2, 3, 4, 5]

// arr3.splice(1, 2); // remove 2 elements from index 1
// console.log(arr3); // [0, 4, 5]

// arr3.sort(); // sort elements in ascending order
// console.log(arr3); // [1, 2, 3, 4, 5]

// arr3.reverse(); // reverse the order of elements
// console.log(arr3); // [5, 4, 3, 2, 1]

// arr3.indexOf(0); // find the index of element 0
// console.log(arr3); // [1, 2, 3, 4, 5]


//Q map 
// let arr = [1, 2, 3, 4, 5];
// let ans = arr.map((number) => {
//     return number * 2;
// });
// console.log(ans); // [2, 4, 6, 8, 10]

// // map with index
// let arr = [1, 2, 3, 4, 5];
// arr.map((number,index) => {
//     console.log(number, index);
// })

// map with arrow function
// let arr2 = [1, 2, 3, 4, 5];
// let ans2 = arr2.map(n => n * 2);
// console.log(ans2); // [2, 4, 6, 8, 10]


// Filter even numbers from an array
// let arr = [1, 2, 3, 4, 5];
// let ans = arr.filter((number) => {
//         if (number % 2 === 0) {
//             return true;
//         }
//         else{
//             return false;
//         }
//     }
// );
// console.log(ans); // [2, 4]

// Filter strings from an array
// let arr = [1,'vishal',null,'sharma'];
// let ans = arr.filter((item)=>{
//     if(typeof(item) === 'string'){
//         return true;
//     }
//     else{
//         return false;
//     }
// })
// console.log(ans); // ['vishal', 'sharma']


// Reduce an array to a single value
// let arr = [1, 2, 3, 4, 5];
// let ans = arr.reduce((accumulator, currentValue) => {
//     return accumulator + currentValue;
// }, 0);
// console.log(ans); // 15

//forEach method
let arr = [1, 2, 3, 4, 5];
arr.forEach((value,index) => {
    console.log( "number: ",value, "index: ", index);
});

