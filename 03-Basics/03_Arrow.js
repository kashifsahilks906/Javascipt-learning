const user={
    username: 'hitesh',
    price: 999,


    welcomeMessage: function(){
        console.log(`${this.username}, welcome to the website.`)
        console.log(this);
    }
}

// user.welcomeMessage()
// user.username='altman'
// user.welcomeMessage()


// in browser it returns windows object
// console.log(this);

// function chai(){
//     let username='Kashif'
//     console.log(this)
//     console.log(this.username)
// }
// chai()


// Arrow Function
const chai= () => {
        let username='Kashif'
        console.log(this)
}
// chai()

// onetype
// const addtwo=(no1,no2)=>{
//     return no1+no2
// }

// implicit return=user when return only one expression
// const addtwo=(no1,no2) => no1+no2
// const addtwo=(no1,no2) => (no1+no2)
const addtwo=(no1,no2) => ({name:'Kashif'})



console.log(addtwo(2,3));
