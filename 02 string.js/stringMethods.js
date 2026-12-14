/* // concat()-------------------------------------
let firstName = "Suraj"
let lastName = "Kailashi"

let  fullName = firstName + " " + lastName
// fullName = firstName + lastName

let str1 = 'Hello';
let str2 = 'World';
console.log(str1.concat(' ',str2))
firstName += lastName
console.log(fullName); // Suraj Kailashi
console.log();

// case ----------------------------------------
let alpha =  "abcdefghijklmnopqrstuvwxyz"

// length -> no. of char in string/ no. of element in array
sizeOfAlpha = alpha.length

// toUpperCase(), toLowerCase()
cap_latter = alpha.toUpperCase()
small_latter = cap_latter.toLowerCase()

console.log(cap_latter);
console.log(small_latter);
console.log();

*/

function slice(arr, startIndex, endIndex){
    // endIndex's are value not includes
    // slice() return sliced part only
    console.log("slice() returns copy: ",arr.slice());
    console.log("slice(4) slice 0 to <4 index: ", arr.slice(4));
    console.log("slice(2,) slice [2,..] index: ", arr.slice(2,));
    return arr.slice(startIndex, endIndex);
}

// console.log(slice([1,3,5,6,7], 1, 2+2));

// splice(startIndex, No. of removeElements, e1,e2,e3...)
