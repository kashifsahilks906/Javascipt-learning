const user={
    username: 'KAshif',
    loginCount: 8,
    signedIng: true,

    getUserDetails: function(){
        // console.log('Got user details from Database.');
        // console.log(this.username);
        console.log(this);
        
        
    }
}

console.log(user.username);
console.log(user.getUserDetails());


// ---------------Constructor Function----------------------
// this return point of the shared export object containing these variable names so names override
function User (userName,loginCount,isLoggedIn){
    this.userName=userName
    this.loginCount= loginCount
    this.isLoggedIn= isLoggedIn


    this.greeting = function(){
        console.log(`Welcome ${this.userName}`);
    }

    return this
}

// const userOne= User("Ks",1,true)
// const user2= User("Kssss",4,true)
// console.log(userOne);


// soltion new keyword
const userOne= new User("Ks",1,true)
const user2= new User("Kssss",4,true)
console.log(userOne);

