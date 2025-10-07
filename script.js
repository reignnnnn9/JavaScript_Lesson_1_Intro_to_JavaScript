// JavaScript

// Variable Declarations
let newName = "Alice"; // - let - most common way to set variable, can be reassigned
const num = 1; // - const - num will always equal 1, cannot be reassigned
var num2 = 5; // - var - old way, avoid in modern JS
let age1 = 25;
console.log(`Hello, ${newName}, you are ${age1} years old`); 
// JS uses back ticks `` for f strings instead of "" or '', no f needed
// in terminal use node then name of file to run code example: node script.js


console.log("Hello from the browser!");

// Our first JavaScript code!
console.log("Hello from JavaScript!");
console.log("This is our first JavaScript program!");
console.log("We're learning JavaScript basics today!");

// Data Types
let text = "Hello String";  // String
let number = 42;            // Number
let isStudent1 = true;       // Boolean
let nothing = null;         // Null
let notDefined;             // Undefined

console.log(typeof text);
console.log(typeof number);
console.log(typeof isStudent1);


// Creating an object
let person1 = {
    "firstName": "Brian",
    "lastName": "Kim"
};
console.log(person1);
console.log(person1.firstName);
console.log(person1['firstName']); // Similar to Python syntax

// Strings
let text2 = "Hello World";
let singleQuote = 'Hello World';
let template = `Hello World ${text2}`;

// Number (no separate int/float like Python)
let interger = 42;
let anotherNum = 3.14;
let scientific = 1e6;

// Boolean
let isTrue = true;
let isFalse = false;

// Null - Intentional absence of value
let nothing1 = null;

// Undefined - Variable declared but not assigned
let noAssign;

// Symbol
let unique = Symbol('id')
console.log(unique)

// Check data types
console.log(typeof "Hello");    // "string"
console.log(typeof 42);         // "number"
console.log(typeof true);       // "boolean"
console.log(typeof null);       // "object" (JavaScript Quirk)
console.log(typeof undefined);  // "undefined"


// Good variable names
let firstName1 = 'Alice'; // CamelCase is standard
let user_age = 25;
let $price = 19.99;
let _private = "internal";

// // Bad variable names
// let 2name = 'Bob';          // Cannot start with numbers
// let let = 'keyword';        // Cannot use reserved words/keywords
// let first-name = 'Alice';    // Cannot use hyphens


// ------Arithmetic Operators------
let a = 10;
let b = 3;

console.log(a+b);       // 13 (Addition)
console.log(a-b);       // 7 (Subtraction)
console.log(a*b);       // 30 (Multiplication)
console.log(a/b);       // 3.3333 (Division)
console.log(a%b);       // 1 (Remainder/Modulo)
console.log(a**b);      // 1000 (Exponentiation)
console.log(++a);       // 11 (Pre-Increment)
console.log(a++);       // 11 (Post-Increment, then a becomes 12)


// ------Comparison Operators------
let x = 5;
let y = "5";

// Loose Equality (Type Coercion)
console.log(x==y);  // true (converts type)
console.log(x!=y);  // false

// Strict Equality (No Type Coercion)
console.log(x===y); // false (different types)
console.log(x!==y); // true

// Other Comparisons
console.log(x>3);   // true
console.log(x<10);  // true
console.log(x>=5);  // true
console.log(x<=5);  // true


// ------Logical Operators------
let isStudentZ = true;
let hasJob = false;
let age3 = 20;

// Logical AND
console.log(isStudentZ && age3 > 18);   // true

// Logical OR
console.log(isStudentZ || hasJob);      // true

// Logical NOT
console.log(!hasJob);                   // true


// ------String Operations------
let newFirstName  = "Jerry";
let newLastName  = "Smith";

// Concatenation
let fullName = newFirstName+" "+newLastName;
console.log(fullName);

// Template Literals (like Python f-strings)
let greeting = `Hello my name is ${fullName}`;
console.log(greeting);

// String Methods
let message = "Hello World";
console.log(message.length);            // 11
console.log(message.toUpperCase());     // "HELLO WORLD"
console.log(message.toLowerCase());     // "hello world"
console.log(message.substring(0, 5));   // "Hello"
console.log(message.indexOf("World"));  // 6

// Console Methods
console.log("Regular Message");
console.warn("Warning Message");
console.error("Error Message");
console.info("Info Message");

// Multiple Values
let anotherName = "Joseph";
let anotherAge = 50;
console.log("Name: ", anotherName, "Age: ", anotherAge);

// Object Logging
let person = {thisName: "Franklin", thisAge: 22};
console.log("Person Objects:", person);
console.table(person);  // Displays in table format

// Grouping
console.group("User Info");
console.log("Name:", anotherName);
console.log("Age:", anotherAge);
console.groupEnd();

// Debugging
console.log("Step 1: Starting Calculation...");
let e = 10;
console.log("Step 2: e =", e);

let f = 9;
console.log("Step 3: f =", f);

let result = e+f;
console.log("Step 4: result =", result);

// 2. User console.assert for testing
console.assert(result === 19, "Addition should equal 19")