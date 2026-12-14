function reverseString(str){
    let arr = str.split("");
    return arr.reverse().join("");
}
/*
    since string is immutable, we can't munipulate directly -
    1. convert --> array (using split(""))
    2. reverse()
    3. join("")
    Or, Or

    run forLoop from back of string
*/

const str = "India";
let reverseStr = "";

for(let i = str.length - 1;
     i >= 0;
      i--
    )
      
    {
    reverseStr+=str[i]
    // console.log(str[i]);
}

console.log(reverseStr)
console.log(reverseString("India"))