const programming=['js','rb','py','java','cpp']

// programming.forEach(function(value){
//     console.log(value)
// })

// programming.forEach( (value) => {
//     console.log(value)
// })


// function printMe(item){
//     console.log(item)
// }

// programming.forEach(printMe)

// programming.forEach( (item,index,arr) => {
//     console.log(item,index,arr)
// })

const Arr2=[
    {
        langName:'js',
        langFileName: 'javascript'
    },
    {
        langName:'java',
        langFileName: 'java'
    },
    {
        langName:'python',
        langFileName: 'py'
    }
]

Arr2.forEach((item)=>{
    console.log(item.langName,item.langFileName);
})