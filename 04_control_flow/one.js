// <,>, <=, >= , == , ===, !==

const balance=1000

if(balance>500) console.log('Test');
if(balance>500) console.log('Test1'),console.log('Test2');

if (balance<500){
    console.log('Less than 500');
}
else if(balance <750){
    console.log('Less than 750');
}
else{
    console.log('Less than 1200');
}

const userLoggedIn= true
const debitCard=true
const loggedInFromGoogle=true
const loggedInFromMail=true

if (userLoggedIn && debitCard) {
    console.log('Allow to buy course');
}

if (loggedInFromGoogle || loggedInFromMail) {
    console.log('User logged in.');
    
}
