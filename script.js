let tasks = [];

async function loadTasks() {
  const response = await fetch('tasks.json');
  tasks = await response.json();
  renderTasks();
}

function getPriorityClass(priority) {
  return `priority-${priority.toLowerCase()}`;
}

function renderTasks() {
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {
    const card = document.createElement('article');
    card.className = 'task-card' + (task.completed ? ' completed' : '');
    card.innerHTML = `
      <div class="task-top">
        <div>
          <h3>📝 ${task.title}</h3>
          <p class="task-meta"><strong>Course:</strong> ${task.course}</p>
        </div>
        <span class="priority-pill ${getPriorityClass(task.priority)}">${task.priority}</span>
      </div>
      <p><strong>Due Date:</strong> ${task.dueDate}</p>
      <p><strong>Status:</strong> ${task.completed ? 'Completed' : 'Not Completed'}</p>
      <div class="card-actions">
        <button onclick="toggleTask(${index})">Toggle Complete</button>
      </div>
    `;
    taskList.appendChild(card);
  });
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

document.getElementById('taskForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const task = {
    title: document.getElementById('title').value,
    course: document.getElementById('course').value,
    dueDate: document.getElementById('dueDate').value,
    priority: document.getElementById('priority').value,
    completed: false
  };
  tasks.unshift(task);
  renderTasks();
  event.target.reset();
});

loadTasks();
