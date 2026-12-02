class User {
    constructor(email,passowrd){
        this.email=email
        this.passowrd=passowrd
    }

    get email(){
        return this._email.toUpperCase()
    }

    set email(value){
        this._email=value
    }

    get passowrd(){
        return this._passowrd.toUpperCase()
    }
    set passowrd(value){
        this._passowrd=value
    }
}

const ks= new User('Ks','abc')
console.log(ks.passowrd);
console.log(ks.email);
