// Assignment 3
let firstNameY = "Reign";
let lastNameY = "Kim";

let fullNameY = firstNameY+" "+lastNameY;
console.log("===String Operations===");
console.log(fullNameY, fullNameY.length);

let messageY = "Hello World";
console.log("===String Methods===");
console.log("Original:", messageY, "| New:", messageY.toUpperCase());
console.log("Original:", messageY, "| New:", messageY.toLowerCase());
console.log("Original:", messageY, "| New:", messageY.substring(5, 11));

let nameY = "Reign";
let ageY = 99;
let city = "Chicago";
let messageY2 = `${nameY} is ${age} years old in ${city}.`;
console.log("===Template Literals===");
console.log("Age Message:", messageY2);

let birthYearY = 1995;
let currentYear = 2025;
let calcAge = currentYear - birthYearY;
let birthMessage = `${nameY} is ${calcAge} years old in ${currentYear} `;
console.log("===Age Calculation===");
console.log("Birthday Message:", birthMessage);