const myNums=[1,2,3,4,5,6,7,8,9,10]


//----------------------filter---------------------------
 console.log(myNums.filter( (item) => (item>4)))

//  do same but without filter
const newNums=[]

myNums.forEach( (item) => {
    if(item>4)
        newNums.push(item)
})

console.log(newNums);

const books = [
    { title: 'Book One', genre: 'Fiction', publish: 1981, edition: 2004 },
    { title: 'Book Two', genre: 'Non-Fiction', publish: 1992, edition: 2008 },
    { title: 'Book Three', genre: 'History', publish: 1999, edition: 2007 },
    { title: 'Book Four', genre: 'Non-Fiction', publish: 1989, edition: 2010 },
    { title: 'Book Five', genre: 'Science', publish: 2009, edition: 2014 },
    { title: 'Book Six', genre: 'Fiction', publish: 1987, edition: 2010 },
    { title: 'Book Seven', genre: 'History', publish: 1986, edition: 1996 },
    { title: 'Book Eight', genre: 'Science', publish: 2011, edition: 2016 },
    { title: 'Book Nine', genre: 'Non-Fiction', publish: 1981, edition: 1989 },
  ];

  console.log( books.filter((item) => (item.genre === 'Fiction')))

//--------------Map funciton------------------------
  const myNums2=[1,2,3,4,5,6,7,8,10]

// console.log( myNums2.map( (num) => (num+10)))
console.log( myNums2.map( (num) => {return num+10}))

let new_book= books
                .filter((item)=> (item.genre === 'Fiction'))
                .map((item) => (item.title))

console.log(new_book);


// --------------------Reduce--------------------
const NewNums=[1,2,3]

// .reduce( callBackFunc , acc_Value )
// const myTotal= newNums.reduce( function (acc,currVal){
//     return acc+currVal
// }, 0)
const myTotal= newNums.reduce( (acc,CurrVal) => (acc+CurrVal) , 0)

console.log(myTotal);


const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "py course",
        price: 999
    },
    {
        itemName: "mobile dev course",
        price: 5999
    },
    {
        itemName: "data science course",
        price: 12999
    },
]

let total= shoppingCart.reduce((acc,item) => (acc + item.price),0)
console.log(total);


