
const txtTaskInput = document.getElementById('inputBox');
const btnAddTask = document.getElementById('addBtn');
const ist = document.getElementById('toDoList');

let currentEditEvent = null;


function createTaskElement(taskText) {
    const listItem = document.createElement("li");

    const taskParagraph = document.createElement("p");
    taskParagraph.innerHTML = taskText;
    listItem.appendChild(taskParagraph);

    const btnEditTask = document.createElement("button");
    btnEditTask.innerText = "Edit";
    btnEditTask.classList.add("button", "button--edit");
    listItem.appendChild(btnEditTask);

    const btnDeleteTask = document.createElement("button");
    btnDeleteTask.innerText = "Delete";
    btnDeleteTask.classList.add("button", "button--delete");
    listItem.appendChild(btnDeleteTask);

    return listItem;
}

function clearTaskInput() {
    txtTaskInput.value = "";
}


function getStoredTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}


function saveTasksToStorage(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function addTaskToStorage(taskText) {
    const tasks = getStoredTasks();
    tasks.push(taskText);
    saveTasksToStorage(tasks);
}

function deleteTaskFromStorage(taskText) {
    const tasks = getStoredTasks().filter(task => task !== taskText);
    saveTasksToStorage(tasks);
}


function editTaskInStorage(oldText, newText) {
    const tasks = getStoredTasks();
    const taskIndex = tasks.indexOf(oldText);
    if (taskIndex !== -1) {
        tasks[taskIndex] = newText;
        saveTasksToStorage(tasks);
    }
}

function handleAddOrEditTask() {
    const newTaskText = txtTaskInput.value.trim();
    const isTaskEmpty = newTaskText.length === 0;

    if (isTaskEmpty) {
        alert("Please enter a task before adding it.");
        return;
    }

    const isEditing = btnAddTask.value === "Edit";

    if (isEditing) {
        const oldTaskText = currentEditEvent.target.previousElementSibling.innerHTML;
        currentEditEvent.target.previousElementSibling.innerHTML = newTaskText;
        editTaskInStorage(oldTaskText, newTaskText);
        btnAddTask.value = "Add";
        currentEditEvent = null;
    } else {
        const newTaskElement = createTaskElement(newTaskText);
        listTasks.appendChild(newTaskElement);
        addTaskToStorage(newTaskText);
    }

    clearTaskInput();
}

function handleTaskAction(event) {
    const clickedElement = event.target;

    if (clickedElement.classList.contains("button--delete")) {
        const taskText = clickedElement.previousElementSibling.previousElementSibling.innerHTML;
        listTasks.removeChild(clickedElement.parentElement);
        deleteTaskFromStorage(taskText);
    }

    if (clickedElement.classList.contains("button--edit")) {
        txtTaskInput.value = clickedElement.previousElementSibling.innerHTML;
        txtTaskInput.focus();
        btnAddTask.value = "Edit";
        currentEditEvent = event;
    }
}


function loadTasksFromStorage() {
    const storedTasks = getStoredTasks();
    storedTasks.forEach(taskText => {
        const taskElement = createTaskElement(taskText);
        listTasks.appendChild(taskElement);
    });
}


document.addEventListener('DOMContentLoaded', loadTasksFromStorage);
btnAddTask.addEventListener('click', handleAddOrEditTask);
listTasks.addEventListener('click', handleTaskAction);
