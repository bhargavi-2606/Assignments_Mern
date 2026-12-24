let tasktext = document.getElementById("tasktext")
let list = document.getElementById("tasks")
let addbtn = document.getElementById("addT")
let totalLabel = document.getElementById("totaltasks")
let completedLabel = document.getElementById("completedtasks");

let totaltask =0;

addbtn.addEventListener("click",()=>{
    const text = tasktext.value.trim();

    if(text === ""){
        return
    }

    list.innerHTML = `
    <label class="task-left">
        <input type="checkbox">
        <span>${text}</span>
    </label>
    <button type="button" class="delete-btn">🗑️</button>`;

    totaltask++;
    totalLabel.innerText = `Total Task : ${totaltask}`;
    taskInput.value="";
})