async function displaymsg() {
    console.log("Displaying message...")

    await new Promise(resolve => setTimeout(resolve,5000))
    console.log("Message displayed!")
}
console.log("Before displaying message..")
displaymsg();
console.log("After displaying msg...")