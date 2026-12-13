
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let editIndex = null;

// Save tasks in LocalStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        let span = document.createElement("span");
        span.textContent = task;

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        editBtn.onclick = function () {
            editTask(index);
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.onclick = function () {
            deleteTask(index);
        };

        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}

// Add Task
addBtn.addEventListener("click", function () {
    let task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    if (editIndex === null) {
        tasks.push(task);
    } else {
        tasks[editIndex] = task;
        editIndex = null;
        addBtn.textContent = "Add Task";
    }

    saveTasks();
    displayTasks();

    taskInput.value = "";
});

// Edit Task
function editTask(index) {
    taskInput.value = tasks[index];
    editIndex = index;
    addBtn.textContent = "Update Task";
}

// Delete Task
function deleteTask(index) {
    tasks.splice(index, 1);

    saveTasks();
    displayTasks();
}

// Show saved tasks
displayTasks();
