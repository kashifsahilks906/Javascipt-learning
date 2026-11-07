const promise_1= new Promise(function(resolve,reject){
    // Do an async task
    // DB calls,cryptography,network

    setTimeout(() => {
        console.log('Async Task completed');
        resolve()
    }, 1000)
}
)

// .then is directly connected to resolve

promise_1.then(function(){
    console.log("Promise consumed");
    
}) 


// Method 2 of creating and consuming the promise
new Promise(function(resolve,reject){
    setTimeout(()=>{
        console.log('Async 2 completed');
        resolve()
    },1000)
}).then(()=>{
    console.log('Asynch 2 resolved');
    
})


const Promise3= new Promise(function(resolve,reject){
    setTimeout(()=>{
        resolve({username:'Kashif',field:'AI-Engineer'
        })
    },1000)
})

Promise3.then(function(user){
    console.log(user);
})

const promise4= new Promise(function(resolve,reject){
    setTimeout(function(){
        let error=false

        if(!error)
            resolve({username:'Kashif',password:'123'})
        else
            reject('ERROR: Something went wrong')
    },1000)
})

promise4
.then((user)=>{
    console.log(user);
    return user.username    
})
.then((username)=>{
    console.log(username);
})
.catch(function(error){
    console.log(error);
})
.finally(() => console.log('The promise is either resolved or rejected.'))

const promise5= new Promise(function(resolve,reject){
    setTimeout(function(){
        let error=true

        if(!error)
            resolve({username:'Javascript',password:'123'})
        else
            reject('ERROR: Something went wrong')
    },1000)
})

// async await cant handle errors. so use try/catch
async function consumePromiseFive() {
    try {
        const response= await promise5
        console.log(response)
    } catch (error) {
        console.log(error)
    }
    
}

consumePromiseFive()


// -----------------------------------------------------------------------------------------

async function getAllusers() {
    try {
        const response= await fetch('https://jsonplaceholder.typicode.com/users')
        const data= await response.json()
        
        console.log(data);
        
    } catch (error) {
        console.log('E: ',error);
        
    }
}
getAllusers()


// method 2
fetch('https://api.github.com/users/kashifsahilks906')
.then((response)=>{
    return response.json()
})
.then((data)=>{
    console.log(data);
})
.catch((error)=> console.log(error))