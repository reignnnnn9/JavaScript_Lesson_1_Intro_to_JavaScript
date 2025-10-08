//Assignment 1
let firstName = "Brian";
let lastName = "Kim";
let age = 30;
let isStudent = true;
let favColor = "Blue";

console.log("===Personal Information===")
console.log(`Name: ${firstName} ${lastName}`);
console.log(`Age: ${age}`);
console.log(`Student Status: ${isStudent}`);
console.log(`Favorite Color: ${favColor}`);

// Reassign name and age variables
firstName = "Reign";
age = 99;

console.log("===After Reassignment===")
console.log(`New Name: ${firstName} ${lastName}`);
console.log(`New Age: ${age}`);


const birthYear = 1995;

console.log(`Birth Year: ${birthYear}`);

// birthYear = 1996; // Errors out because you can't reassign a const

console.log("===Data Types===");
console.log(typeof firstName);
console.log(typeof isStudent);
console.log(typeof age);