// Global scope outisde curley brackets
// var c=300

let a=200

// Block Scope inside curley brakets
if (true)
{
    let a = 10
    const b = 20
    var c = 30
    console.log('Inner: ',a);
    
}

// console.log(a);
// console.log(b);
// console.log(c);

function one(){
    const username='Kashif'

    function two(){
        const website='youtube'
        console.log(username)
    }

    // console.log(website);

    two()
    
}

// one()


// --------------Interesting----------------------

console.log(addone(5))  //can do this
function addone(num){
    return num+1
}


// console.log(addtwo(5)); can do this 
const addtwo= function(num){
    return num+2
}


