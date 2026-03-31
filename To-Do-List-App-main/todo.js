const input= document.getElementById("task");
const button= document.getElementById("add");
const list=document.getElementsByTagName("ul")[0];

const placeholders=[
    "Prep for a Test...",
    "Keep going...",
    "You got this!",
    "Little wins",
    "Stay focused",
    "One step at a time...",
]
function savetasks(){
    const tasks=[];
    document.querySelectorAll("div.tasks").forEach(taskdiv=>{
        const text=taskdiv.querySelector("span").textContent;
        const checkbox=taskdiv.querySelector("input[type=checkbox]");
        tasks.push({text,completed: checkbox.checked});
    })
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function loadtasks(){
    const saved=JSON.parse(localStorage.getItem("tasks") || "[]");
    saved.forEach((task)=>{
        createTask(task.text,task.completed);
    })
    progressBar()
}

input.addEventListener("keydown",(e)=>{
    if (e.key==="Enter"){
        button.click();
        input.value = "";
        input.placeholder=placeholders[Math.floor(Math.random()*placeholders.length)];
    }
})


function createTask(task,completed=false){


        const div=document.createElement("div");
        div.classList.add("tasks");
        const div1=document.createElement("div");
        div1.classList.add("task-left");
        const checkbox=document.createElement("input");
        checkbox.type="checkbox";
        checkbox.checked=completed;
        const content=document.createElement("span");
        content.textContent=task;
        content.classList.add("task-content");

        div1.appendChild(checkbox);
        div1.appendChild(content);

        const deletebtn=document.createElement("button");
        deletebtn.classList.add("deletebtn");
        deletebtn.textContent="Delete";

        div.appendChild(div1);
        div.appendChild(deletebtn);

        list.appendChild(div);

        checkbox.addEventListener("change", function(){
            if (checkbox.checked) {
                content.classList.add("complete");
            }else{
                content.classList.remove("complete");
            }
            progressBar();
            savetasks();
        })

        deletebtn.addEventListener("click", function(){
            list.removeChild(div);
            progressBar();
            savetasks();
        })
}

button.addEventListener("click", function(){
    const task=input.value.trim();
    if(task===""){
        alert("Enter a valid task");
    }
    else{
        createTask(task,false);
        input.value="";
        progressBar();
        savetasks();

    }
})
function progressBar() {
    const fill = document.getElementById("fill");
    const progress = document.getElementById("progress");
    const numberofchecked = document.querySelectorAll("input[type='checkbox']:checked").length;
    const numberofdivs = document.querySelectorAll("div.tasks").length;
    if (numberofchecked == 0) {
        progress.textContent = "0% completed";
        fill.style.width = "0%"
    } else {
        const percent = Math.round((numberofchecked / numberofdivs) * 100);
        progress.textContent = `${percent}% completed`;
        fill.style.width = `${percent}%`;
    }
}
loadtasks();