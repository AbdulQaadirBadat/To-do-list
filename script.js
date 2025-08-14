document.addEventListener("DOMContentLoaded", loadTasks);

const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");

addTaskBtn.addEventListener("click", addTask);
taskList.addEventListener("click", handleTaskActions);

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return alert("Please enter a task!");

    const task = {
        text: taskText,
        completed: false
    };

    addTaskToDOM(task);
    saveTaskToLocalStorage(task);

    taskInput.value = "";
}

function addTaskToDOM(task) {
    const li = document.createElement("li");
    li.className = `task ${task.completed ? "completed" : ""}`;
    li.innerHTML = `
        <span>${task.text}</span>
        <button class="delete-btn">X</button>
    `;
    li.addEventListener("click", () => toggleComplete(li, task.text));
    taskList.appendChild(li);
}

function handleTaskActions(e) {
    if (e.target.classList.contains("delete-btn")) {
        const taskText = e.target.parentElement.querySelector("span").textContent;
        deleteTaskFromLocalStorage(taskText);
        e.target.parentElement.remove();
    }
}

function toggleComplete(taskElement, taskText) {
    taskElement.classList.toggle("completed");
    updateTaskStatusInLocalStorage(taskText);
}

function saveTaskToLocalStorage(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => addTaskToDOM(task));
}

function deleteTaskFromLocalStorage(taskText) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(task => task.text !== taskText);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTaskStatusInLocalStorage(taskText) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.map(task =>
        task.text === taskText ? { ...task, completed: !task.completed } : task
    );
    localStorage.setItem("tasks", JSON.stringify(tasks));
}