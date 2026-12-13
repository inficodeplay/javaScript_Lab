number = 260094
console.log("numbertype: ",typeof(symbol));
BigInt = 123456789987654321065n; // add 'n' at end of the no. to make Bigint
console.log("BigInt: ",typeof(BigInt));
console.log();

str = "Collection of char";
console.log("str: ",typeof(str)); // string
console.log();

let x; // x is undefinied bcs no value assigned
console.log("x is undefined bcs, not assigned value: ",typeof(x));
console.log();
let y = null // intentionally empty
console.log("null is object: ",typeof(y));
console.log();
boolean = false;

// symbol type
symbol = Symbol("A")
id = Symbol("A")
console.log("two symbol even same with same character are not equal: ",symbol === id); //symbol always return an unique value, even both are symbol;
console.log();
// Maximam safe  interger
console.log("Maximam safe interger: ",Number.MAX_SAFE_INTEGER)