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

/*
Return type of variables in JavaScript
1) Primitive Datatypes
       Number => number
       String  => string
       Boolean  => boolean
       null  => object
       undefined  =>  undefined
       Symbol  =>  symbol
       BigInt  =>  bigint

2) Non-primitive Datatypes
       Arrays  =>  object
       Function  =>  function
       Object  =>  object
*/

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


const id=Symbol('123')
const id_2=Symbol('123')

console.log(id);
console.log(id_2);
console.log(id===id_2);

// for bigInt datatype
const bigNo=34566777888800090n
console.log(typeof bigNo);

// Array
const heros=['Hi','Hello']

// object
let myObj={
    name:'kashif',
    age:22
}

// function
const myFunc=function(){
    console.log('Hello World');
}


// ---------------Memory--------------------------
/*
Stack (Primitive)
Heap  (Non-Primitive)
*/
let myName='Kashif'
let myOtherName=myName
myOtherName='Khan'

console.log('\n\n',myName);
console.log(myOtherName);

let user1={
    email:'abc@gmail.com',
    upi:'user@tbl'
}
let user2=user1
user2.email='cdf@gmail.com'

console.log('\n\n');
console.log(user1.email);
console.log(user2.email);

