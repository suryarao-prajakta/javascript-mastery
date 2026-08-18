//Q6. Predict typeof for five values, then verify

//Primitve data type
let fullName = "Prajakta Chandrakant Suryarao";
const rollNum = 25;
let marks = 97.98;
let isPass = true;
let city ;

console.log(fullName);
console.log(rollNum);
console.log(marks);
console.log(isPass);
console.log(city);

console.log(typeof(fullName)); //string
console.log(typeof(rollNum)); //number
console.log(typeof(marks)); //number
console.log(typeof(isPass)); //boolean
console.log(typeof(city)); //undefined

//non primitive data type
let student = {
    name : "Prajakta" ,
    markss : 97.98 
} ;
console.log(typeof(student));  //object

