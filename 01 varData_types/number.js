// number : Infinity, NaN
// undefined is type itself

const positiveNumber = 20;
const negativeNumber = -30;
const gravityConstant = 9.56;

console.log(typeof positiveNumber, typeof negativeNumber,typeof gravityConstant);  // number number number

let a = 0, b = 3;
let  c = a;
a = b;
b = c;

// a = 3; b = 0


let div = a/b;
console.log(div, typeof div); // Infinity number
console.log();

// concatenation
let model = 'SM F';
let num = 6;
let sum = model + num; // SM F6 string
let diff = model - num; // NaN number
console.log("sum is : ", sum, typeof sum);
console.log("difference is: ", diff, typeof diff);
console.log(typeof undefined)