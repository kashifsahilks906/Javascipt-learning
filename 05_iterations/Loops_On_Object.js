const myobject={
    js: 'javascript',
    cpp: 'C++',
    rb: 'ruby',
    swift: 'swift by apple'
}
// for in return key
for (const key in myobject) {
    console.log(`${key} is shortcut for ${myobject[key]}`)
}

const programming=['js','rb','py','java','cpp']

for (const key in programming) {
    console.log(programming[key]);
}

// map (unique key-value pairs and order is remembered)
const map= new Map()
map.set('Pk','Pakistan')
map.set('USA','United States of America')
map.set('Fr','France')
map.set('Pk','Pakistan') //will not be added due to unique

// return nothing because map is not iterable
// [] destructure of array
for (const key in map) {
    console.log(key);
    
}