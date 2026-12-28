function add(a,b){
    console.log(`a + b = ${a + b}`)
}
const opt1=add
opt1(22,7)

const opt2= function(a,b){
    console.log(`a - b = ${a-b}`)
}
opt2(22,7)

const opt3 = (a,b)=>{
    const res = a * b
    console.log(`a * b = ${res}`)
}
opt3(11,3)

const opt4 = (a,b)=>console.log(`a / b = ${a / b}`)
opt4(10,5)

function doOperation(a,b,op){
    op(a,b)
}

doOperation(22,7,(x,y) => console.log(`a % b =${x % y}`))
countries = ["India","USA", "Egypt", "Bhutan", "Lanka"]
countries.forEach((e)=>console.log(e))
console.log("......................................................")
capCountries = countries.map((e)=>e.toUpperCase())
capCountries.forEach((e)=>console.log(e))
console.log("......................................................")