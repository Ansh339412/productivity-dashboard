// CLOCK

function updateClock() {
    const now = new Date();

    let hrs = now.getHours();
    let greeting = "Good Evening";

    if (hrs < 12) greeting = "Good Morning";
    else if (hrs < 18) greeting = "Good Afternoon";

    document.getElementById("greeting").textContent = greeting;

    document.getElementById("clock").textContent =
        now.toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock();


// TODO LIST

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${task}
            <span class="delete" onclick="deleteTask(${index})">✖</span>
        `;

        taskList.appendChild(li);
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const task = taskInput.value.trim();

    if (task === "") return;

    tasks.push(task);
    taskInput.value = "";

    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

renderTasks();


// NOTES

const notes = document.getElementById("notes");

notes.value = localStorage.getItem("notes") || "";

notes.addEventListener("input", () => {
    localStorage.setItem("notes", notes.value);
});


// DARK MODE

const themeBtn = document.getElementById("themeBtn");

if(localStorage.getItem("theme")==="dark"){
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme","dark");
        themeBtn.textContent="☀️";
    }else{
        localStorage.setItem("theme","light");
        themeBtn.textContent="🌙";
    }
});