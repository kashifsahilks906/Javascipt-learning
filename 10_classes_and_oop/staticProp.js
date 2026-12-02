class User{
    constructor(username){
        this.username=username
    }

    logMe(){
        console.log(`Username is: ${this.username}`);
    }

    logMe2() {
        console.log(User.createId())
    }

    logMe3() {
        console.log(this.constructor.createId())
    }

    // A static method belongs to the class itself, not to its instances (objects).
    static createId(){
        return `123`
    }
}

const ks= new User('ks')
// it will throw an error
// console.log(ks.createId())