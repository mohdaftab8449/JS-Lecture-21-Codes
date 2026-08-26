// console.log("Hello)

// let x=10
// console.log(y)


// let x=10
// console.log(x.toUpperCase())

// let num=12.345
// console.log(num.toFixed(200))


// try
// {
//     console.log("Hello"
// }
// catch(error){
//     console.log("The paranthesis is missing")
// }

// let x=10
// try{
// x=y+20
// }
// catch(error){
//     console.log("Error message: "+error.message)
//     console.log("Error name: "+error.name)
// }


// let num="raju"
// try{
//     console.log(num.toUpperCase())
// }
// catch(error){
//     console.log(error.name+" "+error.message)
// }

// let num=2.33
// try{
//     console.log(num.toPrecision(1))
// }
// catch(error){
//     console.log(error.name+": "+error.message)
// }
// finally{
//     console.log("Finally block executed")
// }

try{
    let a=parseInt(prompt("Enter first number"))
    let b=parseInt(prompt("Enter second number"))
    if (b==0)
    {
        throw new Error("Number can not divided by 0")
    }
    else{
        console.log(a/b)
    }
}
catch(e)
{
    console.log(e)
}