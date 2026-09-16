// treat all js code as newer version
"user strict"; 

// alert(3+3)  we are using nodejs not browser

/*
1- number [2^53 - 1]
2- bigint
3- string
4- boolean
5- Null => standalone value
6- undefined
7- symbol => unique
*/

// objects


let name='Kashif'
let age=18
let isLoggedIn=false
let state 

console.log(typeof(name));
console.log(typeof(age));
console.log(typeof(isLoggedIn));
console.log(typeof(state));
console.log(typeof(undefined));
console.log(typeof(null));
console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MIN_SAFE_INTEGER);
