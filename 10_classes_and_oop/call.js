function setUsername(username){
    this.username= username
}

function createUser(username,email,password){
    setUsername.call(this,username)

    this.email=email
    this.password=password
}

const ks=new createUser('KS','abc@gmail.com',123)
console.log(ks);
