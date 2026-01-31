let tasks = [];
let currentFilter = 'all';

window.onload = () => {
    updateCurrentDate();
    setDefaultDate();
    loadTasks();
    renderTasks();
};

function updateCurrentDate() {
    document.getElementById('currentDate').textContent =
        new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
}

function setDefaultDate() {
    document.getElementById('taskDate').value =
        new Date().toISOString().split('T')[0];
}

function loadTasks() {
    tasks = JSON.parse(localStorage.getItem('tasks')) || [];
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask() {
    const title = taskTitle.value.trim();
    if (!title) return alert("Enter a task!");

    tasks.unshift({
        id: Date.now(),
        title,
        date: taskDate.value,
        priority: taskPriority.value,
        completed: false
    });

    saveTasks();
    renderTasks();
    taskTitle.value = '';
}

function toggleComplete(id) {
    const task = tasks.find(t => t.id === id);
    task.completed = !task.completed;
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

function filterTasks(type, e) {
    currentFilter = type;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    renderTasks();
}

function renderTasks() {
    const list = document.getElementById('tasksList');
    const today = new Date().toISOString().split('T')[0];

    const filtered = tasks.filter(t => {
        if (currentFilter === 'today') return t.date === today;
        if (currentFilter === 'pending') return !t.completed;
        if (currentFilter === 'completed') return t.completed;
        return true;
    });

    list.innerHTML = filtered.length ? filtered.map(t => `
        <div class="task-item ${t.completed ? 'completed' : ''}">
            <div class="task-title" onclick="toggleComplete(${t.id})">
                ${t.completed ? '✓ ' : ''}${t.title}
            </div>
            <span class="priority-badge priority-${t.priority}">
                ${t.priority.toUpperCase()}
            </span>
            <button onclick="deleteTask(${t.id})">Delete</button>
        </div>
    `).join('') : '<p>No tasks</p>';

    updateStats();
}

function updateStats() {
    totalTasks.textContent = tasks.length;
    completedTasks.textContent = tasks.filter(t => t.completed).length;
    pendingTasks.textContent = tasks.length - completedTasks.textContent;
}
