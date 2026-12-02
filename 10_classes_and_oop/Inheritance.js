class User{
    constructor(username){
        this.username=username
    }

    logMe(){
        console.log(`Username is: ${this.username}`);
    }
}

class Teacher extends User{
    constructor(username,email,pass){
        super(username)
        this.email=email
        this.pass=pass
    }

    addCource(){
        console.log(`New course was added by ${this.username}`);
    }
}

const ks=new Teacher('ks','ks@gmail.com',1234)

ks.addCource()

console.log(ks instanceof Teacher);
console.log(ks instanceof User);
