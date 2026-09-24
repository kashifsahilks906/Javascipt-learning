const userEmail= 'ks@gmail.com'

if (userEmail)
    console.log('Got user email')
else
    console.log("Don't got user email");
    
/*
-Falsy Values
    false, 0, -0, BigInt 0n, "",  null, undefined, NaN
-Truthy values
    "0", 'false', " ", [], {}, function(){}
*/

const arr=[]
// for Array
if (arr.length == 0) {
    console.log('Array is empty');
}

// for object
const empty_obj={}
if (Object.keys(empty_obj).length==0) {
        console.log('object is empty');   
}

// Nullish coalescing Operator (??): null undefined
let val1;
val1= 5 ?? 10
console.log(val1);

val1= null ?? 10
console.log(val1);
val1= 1 ?? null
console.log(val1);
val1= undefined ?? 500
console.log(val1);

// Terniary Operator
// condition ? true : flase
const iceTeaPrice=100
iceTeaPrice >= 80 ? console.log('Greater than 80') : console.log('Less than 80');


