// declaration

let a = 5
let b = 6
let c = a + b

console.log(c)

//function calculer
function calculer(a,b){
    return a + b;
}
console.log(calculer(5,3));

// function add task
function addtask(){
    const input = document.getElementById("task-input"); 
    const taskList = document.getElementById("task-list"); 

    if(input.value.trim() === ""){
        return;
    }
    const li = document.createElement("li");
    li.textContent = input.value;
    taskList.appendChild(li);
    input.value = "";
}
// add button 
document.getElementById("add-btn").addEventListener("click", addTask);


