const marval_heros=[
    'Thor',
    'Ironman',
    'SpiderMan'
]

const dc_heros=[
    'superman',
    'batman',
    'flash'
]

// marval_heros.push(dc_heros)
// console.log(marval_heros)
// // [ 'Thor', 'Ironman', 'SpiderMan', [ 'superman', 'batman', 'flash' ]]

// const all_heros=marval_heros.concat(dc_heros)
// console.log(all_heros);
// // [ 'Thor', 'Ironman', 'SpiderMan', 'superman', 'batman', 'flash' ]

// const all_new_heros=[...marval_heros,...dc_heros]
// console.log(all_new_heros);


const another_arr=[
    1,2,3,[5,6,7],8,9,[10,11,[12,13]]
]
const arr_flat=another_arr.flat(Infinity)
console.log(arr_flat);

console.log(Array.isArray('Kashif'));
console.log(Array.from('Kashif'));

console.log(Array.from({name:'Kashif'})); //Interesting for interviews
 
// from variables to array
let score1=100
let score2=200
let score3=300

console.log(Array.of(score1,score2,score3));
