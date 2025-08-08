// Load saved tasks on page load
window.onload = function () {
    loadTasks();
};

document.getElementById('addTaskBtn').addEventListener('click', addTask);

let tasks = []; // Array to hold tasks

function addTask() {
    let taskName = document.getElementById('taskName').value.trim();
    let roomName = document.getElementById('roomName').value.trim();
    let cost = parseFloat(document.getElementById('cost').value);

    if (!taskName || !roomName || isNaN(cost)) {
        alert("Please fill all fields correctly.");
        return;
    }

    let task = {
        name: taskName,
        room: roomName,
        cost: cost,
        completed: false
    };

    tasks.push(task);
    saveTasks();
    renderTasks();

    // Clear input fields
    document.getElementById('taskName').value = '';
    document.getElementById('roomName').value = '';
    document.getElementById('cost').value = '';
}

function saveTasks() {
    localStorage.setItem('renovationTasks', JSON.stringify(tasks));
}

function loadTasks() {
    let savedTasks = localStorage.getItem('renovationTasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
    renderTasks();
}

function renderTasks() {
    let taskList = document.getElementById('tasks');
    taskList.innerHTML = '';

    let totalTasks = tasks.length;
    let completedTasks = 0;
    let totalCost = 0;

    tasks.forEach((task, index) => {
        totalCost += task.cost;
        if (task.completed) completedTasks++;

        let li = document.createElement('li');
        li.innerHTML = `<span>${task.name} - ${task.room} (₹${task.cost.toFixed(2)})</span>
                        <button class="complete-btn">${task.completed ? 'Undo' : 'Complete'}</button>`;

        if (task.completed) {
            li.classList.add('completed');
        }

        li.querySelector('button').addEventListener('click', function () {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        });

        taskList.appendChild(li);
    });

    // Update summary
    document.getElementById('totalTasks').textContent = totalTasks;
    document.getElementById('completedTasks').textContent = completedTasks;
    document.getElementById('totalCost').textContent = totalCost.toFixed(2);
}
