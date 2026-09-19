// Singleton object is created thorugh
// object.create()

// Object Literals
// Keys are stored as string datatypes
const mySyn= Symbol('key1') 
const JsUser={
    name        : 'Kashif',
    'Full Name' : 'Kashif Khan',
    [mySyn]     : 'myKey1',
    age         : 18,
    location    : 'Karachi',
    email       : 'Kashif@yahoo.com',
    isLoggedIn  : false,
    lastLoginDays: ['Monday','Sunday']
}

console.log(JsUser.email);
console.log(JsUser['email']);
console.log(JsUser['Full Name']);
console.log(JsUser[mySyn]);

JsUser.email='kashif@gmail.com'

// // changes cant be done after freeze
// Object.freeze(JsUser)
// JsUser.email='kashif1222@gmail.com'
// console.log(JsUser['email']);


JsUser.greeting= function(){
    console.log('Hello World')
}
JsUser.greeting2= function(){
    console.log(`Hello JS User , ${this.name}.`)
}

console.log(JsUser.greeting);
JsUser.greeting()
JsUser.greeting2()
