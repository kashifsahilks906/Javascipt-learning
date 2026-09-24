function sayMyName() {
    console.log('K');
    console.log('A');
    console.log('S');
    console.log('H');
    console.log('I');
    console.log('F');

}


// function add2Numbers(no1,no2){
//     console.log(no1+no2)
// }

function add2Numbers(no1, no2) {
    return no1 + no2
}

let result = add2Numbers(3, 2)

// console.log(`Result: ${result}`);

function loginUserMessage(username){
    if(username === undefined){
        console.log('Please enter you name')
    }
    else{
        return `${username} just logged in`
    }
}

// console.log(loginUserMessage('Kashif'))


// RestOperator ...
function calculateCartPrice(val1,val2,...numbers){
    return numbers
}
// console.log(calculateCartPrice(200,300,1000,40000))

const user={
    username: 'Kashif',
    price: 199
}

function handleObject(AnyObject){
    console.log(
        `username is ${AnyObject.username} and price is ${AnyObject.price}`
    )
}
handleObject(user)