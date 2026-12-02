let myHeros= ['thor','spiderman']


let heroPower={
    thor: 'hammer',
    spiderman:'sling',

    getSpiderPower: function(){
        console.log(`spidy power is ${this.spiderman}`);
    }
}

Object.prototype.kashif=function(){
    console.log('Kashif is present in all objects');
}


heroPower.kashif()
myHeros.kashif()





// ==============Inheritance======================
const User={
    name:'chai',
    email:'chai@gmail.com'
}

const Teacher={
    makeVideo: true
}

const TeachingSupport={
    available:true
}

const TASupport={
    makeAssignment:'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport
}

Teacher.__proto__=User

// Modern Syntax
Object.setPrototypeOf(TeachingSupport,Teacher)


let anotherUsername='kashif       '

String.prototype.trueLength=function(){
    console.log(this);
    console.log(`True lenth is ${this.trim().length}`);
}

anotherUsername.trueLength()