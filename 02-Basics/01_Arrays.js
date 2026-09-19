const myArr= [1,2,3,4,5,6]
const myArr2= new Array(1,23,4,5,5)

console.log(myArr);
console.log(myArr2);
console.log(myArr2[3]);


myArr.push(9)
myArr.push(0)
console.log(myArr);
let pop=myArr.pop()
console.log(myArr);
console.log(pop);

console.log(myArr.includes(10))
console.log(myArr.indexOf(4))

const newArr= myArr.join()
console.log(newArr)
console.log(typeof newArr)

// Slice and Splice
console.log('A: ',myArr);


const myn1= myArr.slice(1,3)
console.log(myn1);
console.log('B: ', myArr);

const myn2= myArr.splice(1,3)
console.log(myn2);
console.log('C: ', myArr)
