function test_function(...names){
    console.log("args:", names.length, "->",names,"\n")
    const word="India"
    if(names.includes(word))
        console.log("India is one of the arg")
}
test_function('sunbeam','Infotech')
test_function('Nilesh', 'JS', 'Node', 'React', 'India')