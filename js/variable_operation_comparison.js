//variable declaration and initialization
let score = 12;
let name = "John";
let isActive = true;
// Output the values of the variables
console.log(score); // Output: 12
console.log(name); // Output: John
console.log(isActive); // Output: true  
//const declaration and initialization
const pi = 3.14; //we cannot change the value of pi
console.log(pi); // Output: 3.14
//pi = 3.14159; // This will throw an error because pi is a constant


//operation in js
let x = 5;
let y = 10;
let z = x + y; // Output: 15
let sub = y - x; // Output: 5
let mul = x * y;
let div = y / x;
let exp = x ** 2; // Output: 25

console.log(z);


//comparison operators

let a = 10;
let b = 60;


if (a>b){
    console.log("a is greater than b");
}
else if (a<b){
    console.log("a is less than b");
}
else{
    console.log("a is equal to b");
}