const name='Kashif'
// string using object in whcih u can access it with key-value pair and have some methods
const gameName= new String('Kashif-Khan-Sahil')

const repoCount=50

// Old way- not recommended
console.log(name + repoCount +' value')


console.log('\n');

// Interpolated String
console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

console.log('\n');
console.log(name);
console.log(gameName);

console.log(gameName[0])
console.log(gameName.__proto__)

console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(3));
console.log(gameName.indexOf('f'));

const newString= gameName.substring(0,4)
console.log(newString);

const anotherString= gameName.slice(-2)
console.log(anotherString);


const newStringOne= '       Kashif          '
console.log(newStringOne);
console.log(newStringOne.trim());

const url='https://kashif.com/Kashif%20Khan'
console.log(url.replace('%20','-'))
console.log(url.includes('Kashif'))

console.log(gameName.split('-'))


