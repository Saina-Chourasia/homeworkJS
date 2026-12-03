let name = "Saina";
let age = 18;
let course = "AI and Machine Learning";
let college = "Rathinam Institute of Technology";
let hobby = "Coding";
let goal = "Software Developer";

console.table({
    Name: name,
    Age: age,
    Course: course,
    College: college,
    Hobby: hobby,
    Goal: goal
});

// Temperature Converter

const celsius = 37;

const fahrenheit = celsius * 9 / 5 + 32;

console.log(`Temperature in Celsius: ${celsius}`);
console.log(`Temperature in Fahrenheit: ${fahrenheit}`);

// JavaScript Data Types

let myName = "Saina";          // String
let myAge = 18;                // Number
let isStudent = true;          // Boolean
let myValue;                   // Undefined
let emptyValue = null;         // Null
let bigNumber = 123456789n;    // BigInt
let myId = Symbol("id");       // Symbol
let student = { name: "Saina", age: 18 }; // Object

console.log(typeof myName);
console.log(typeof myAge);
console.log(typeof isStudent);
console.log(typeof myValue);
console.log(typeof emptyValue);
console.log(typeof bigNumber);
console.log(typeof myId);
console.log(typeof student);

// JavaScript Coercion and Equality

console.log(5 == "5");          
console.log(5 === "5");        

console.log(true == 1);        
console.log(false == 0);        

console.log(null == undefined); 
console.log(null === undefined);

console.log("10" + 5);        
console.log("10" - 5);         

console.log("6" * "2");         
console.log(5 + true);          

console.log(5 + false);         
console.log(Number("20"));     

console.log(String(100));       
console.log(Boolean(0));        

console.log(Boolean("hello"));  

let a="hello world !";
let name1="saina kumari";
let rollNmuber=14;
let age1=18;
let year="1st";
let subject="DSA";
let bool=true;
let learn="C++";
let friend="khushbu";

let stringLiteralString = `${a} i am ${name1}, my class roll.no is ${rollNmuber} and i am ${age1} years old.
 currently, studying in ${year}, my main focus in ${subject}. i am student of mairai and this is ${bool},
 learing ${learn}. i have a friend in my collage her name is ${friend}.`;
