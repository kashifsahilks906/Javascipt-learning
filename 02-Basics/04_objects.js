//  Non-singleton
const tinderUser={}
tinderUser.id = '123abc'
tinderUser.name='Sammay'
tinderUser.isLoggedIn=false

// console.log(tinderUser)

const regularUser={
    email: 'kashif@gmail.com',
    fullname:{
        userFullName:{
            firstName: 'Kashif',
            lastName: 'Khan'
        }
    }
}

console.log(regularUser.fullname.userFullName.firstName )

// copying objects
const obj1={1:'a', 2:'b', 3:'c'}
const obj2={1:'a', 2:'b', 3:'c'}

// const obj3= {obj1,obj2}
// const obj3= Object.assign({},obj1,obj2)

const obj3= {...obj1,...obj2}
console.log(obj3)

console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));
