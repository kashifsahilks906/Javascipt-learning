// ES6

class user{
    constructor(username,email,passowrd){
        this.username=username
        this.email=email
        this.passowrd=passowrd
    }

    encryptPass(){
        return `${this.passowrd}abc`
    }
    changeUsername(){
        return `${this.username.toUpperCase()}`
    }

}

const  chai= new user('ks','ks@gmail.com',123)

console.log(chai.encryptPass());
console.log(chai.changeUsername());


// Behind the scenes

function User(username,email,passowrd){
    this.username=username
    this.email=email
    this.passowrd=passowrd
}

User.prototype.encryptPass= function(){
    return `${this.passowrd}abc`
}
User.prototype.changeUsername=function(){
    return `${this.username.toUpperCase()}`
}

const  tea= new User('tea','tea@gmail.com',123)

console.log(tea.encryptPass());
console.log(tea.changeUsername());