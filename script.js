const taskTitle = document.querySelector('#taskTitle');
const taskDescription = document.querySelector('#taskDescription');
const taskDate = document.querySelector('#taskDate');
const taskPriority = document.querySelector('#taskPriority');
const pendingTasks = document.querySelector('#pendingTasks');
const completedTasks = document.querySelector('#completedTasks');
const taskForm = document.querySelector('#taskForm');
const submitBtn = document.querySelector('#submitBtn');
const Working = document.querySelector("#working")
let editMode = false;
let editCard = null;

document.addEventListener('DOMContentLoaded', loadTasks);

taskForm.addEventListener('submit', function (event) {
    event.preventDefault();
    
    if (editMode) {
        updateTask(editCard);
        editMode = false;
        editCard = null;
        submitBtn.textContent = "Add Task";
    } else {
        const newTask = createTaskCard(taskTitle.value, taskDescription.value, taskDate.value, taskPriority.value, false);
        pendingTasks.appendChild(newTask);
    }

    saveTasks();
    clearInputs();
});

function createTaskCard(title, desc, date, priority, isCompleted) {
    const card = document.createElement('div');
    card.className = "w-full bg-gradient-to-r from-purple-600 to-indigo-700 p-6 rounded-xl shadow-lg text-white transform transition duration-300 hover:scale-105 hover:shadow-2xl";

    card.innerHTML = `
        <h1 class="task-title text-2xl font-extrabold text-white">${title}</h1>
        <h3 class="task-desc text-gray-100 italic">${desc}</h3>
        <h2 class="text-lg"><span class="font-bold text-yellow-400">📅 Date:</span> <span class="task-date">${date}</span></h2>
        <h2 class="text-lg"><span class="font-bold text-red-300">⚡ Priority:</span> <span class="task-priority">${priority}</span></h2>
        <div class="flex flex-col sm:flex-row sm:justify-between gap-4 mt-5">
            <button class="edit-btn px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg shadow-md transition">✏ Edit</button>
            <button class="delete-btn px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg shadow-md transition">🗑 Delete</button>
            ${!isCompleted ? '<button class="complete-btn px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg shadow-md transition">✅ Complete</button>' : ''}
        </div>
    `;

    addTaskActions(card, isCompleted);
    return card;
}

function addTaskActions(card, isCompleted) {
    card.querySelector('.delete-btn').addEventListener('click', function () {
        card.remove();
        saveTasks();
    });

    const completeBtn = card.querySelector('.complete-btn');
    if (completeBtn) {
        completeBtn.addEventListener('click', function () {
            completeBtn.remove();
            completedTasks.appendChild(card);
            saveTasks();
        });
    }

    card.querySelector('.edit-btn').addEventListener('click', function () {
        editMode = true;
        editCard = card;
        taskTitle.value = card.querySelector('.task-title').textContent;
        taskDescription.value = card.querySelector('.task-desc').textContent;
        taskDate.value = card.querySelector('.task-date').textContent;
        taskPriority.value = card.querySelector('.task-priority').textContent;
        submitBtn.textContent = "Update Task";
    });
}

function updateTask(card) {
    card.querySelector('.task-title').textContent = taskTitle.value;
    card.querySelector('.task-desc').textContent = taskDescription.value;
    card.querySelector('.task-date').textContent = taskDate.value;
    card.querySelector('.task-priority').textContent = taskPriority.value;
    saveTasks();
}

function saveTasks() {
    const tasks = [];

    pendingTasks.querySelectorAll('.w-full').forEach(task => {
        tasks.push(getTaskData(task, false));
    });

    completedTasks.querySelectorAll('.w-full').forEach(task => {
        tasks.push(getTaskData(task, true));
    });

    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function getTaskData(task, completed) {
    return {
        title: task.querySelector('.task-title').textContent,
        desc: task.querySelector('.task-desc').textContent,
        date: task.querySelector('.task-date').textContent,
        priority: task.querySelector('.task-priority').textContent,
        completed
    };
}

function loadTasks() {
    const storedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    // console.log(storedTasks);
    
    storedTasks.forEach(task => {
        const card = createTaskCard(task.title, task.desc, task.date, task.priority, task.completed);
        (task.completed ? completedTasks : pendingTasks).appendChild(card);
    });
}

function clearInputs() {
    taskTitle.value = "";
    taskDescription.value = "";
    taskDate.value = "";
    taskPriority.selectedIndex = 0;
}
