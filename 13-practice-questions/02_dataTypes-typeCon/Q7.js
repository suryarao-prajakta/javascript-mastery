//Q7. Convert a decimal string to a number and concatenate it with a sentence and calculate its square.

let decimalStr = "97.98";
console.log(typeof(decimalStr)); //string

let num = Number(decimalStr);
console.log(typeof(num)); //number

console.log(num + " was my final overall percentage.");

//calculate its square.
console.log(num**2);
console.log(Math.pow(num, 2));


