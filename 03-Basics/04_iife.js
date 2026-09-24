// Immediately Invoked  Fucniton Expression (IIFE)

// named iife
(function chai(){
    console.log('DB connected successfully.')
}) ();

// first () definition and second () execution
// semicolon is neccessary
// ()();

// unnamed iffe 
((name)=>{
    console.log(`DB 2 ${name}, connected`);
})('SQL');