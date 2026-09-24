// For loop
for (let i = 1; i <= 10 ; i++) {
    console.log(`------------------Table of ${i} ------------------`);
    for (let j = 1; j <= 10; j++) {
        console.log(`${i} * ${j} = ${i*j}`);   
    }
}

// break
for (let i = 0; i < 10; i++) {
    console.log(i);
    
    if(i==5){
        console.log('Lucky number Detected ohooooo!');
        break
    }
}

// continue
for (let i = 0; i < 10; i++) {
    console.log(i);
    
    if(i==5){
        console.log('Lucky number Detected ohooooo!');
        continue
    }
}