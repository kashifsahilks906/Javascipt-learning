// for of return value

// ["","",""]
// [{},{},{}]

const arr=[1,2,3,4,5]

for (const i of arr) {
    console.log(i);
}

const greetings='Hello Hi'
for (const greet of greetings) {
    console.log(`Each character is ${greet}`);
    
}

// map (unique key-value pairs and order is remembered)
const map= new Map()
map.set('Pk','Pakistan')
map.set('USA','United States of America')
map.set('Fr','France')
map.set('Pk','Pakistan') //will not be added due to unique

console.log(map);

// [] destructure of array
for (const [key,value] of map) {
    console.log(key, ' :- ',value);
    
}
