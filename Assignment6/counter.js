let inc = document.getElementById("inc")
let dec = document.getElementById("dec")
let reset = document.getElementById("reset")
let count = document.getElementById("count")

let initial = 0

inc.addEventListener("click",()=>{
    count.innerHTML = ++initial;
})

dec.addEventListener("click",()=>{
    count.innerHTML = --initial;
})

reset.addEventListener("click",()=>{
    count.innerHTML = 0;
    initial=0
})