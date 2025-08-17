let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  const completedList = document.getElementById("completedList");
  taskList.innerHTML = '';
  completedList.innerHTML = '';

  tasks.forEach((task, index) => {
    const taskEl = document.createElement('li');
    taskEl.className = `task ${task.completed ? "completed" : ""}`;
    taskEl.innerHTML = `
      <strong>${task.title}</strong> 
      <span class="priority ${task.priority.toLowerCase()}">${task.priority}</span><br>
      ${task.description ? `<p>${task.description}</p>` : ""}
      <small>🕒 ${task.time}</small>
      <div class="task-controls">
        <button onclick="toggleComplete(${index})">${task.completed ? "🔁 Undo" : "✅ Done"}</button>
        <button onclick="editTask(${index})">✏️ Edit</button>
        <button onclick="deleteTask(${index})">🗑️ Delete</button>
      </div>
    `;

    task.completed ? completedList.appendChild(taskEl) : taskList.appendChild(taskEl);
  });
}

document.getElementById("taskForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const title = document.getElementById("taskTitle").value;
  const time = document.getElementById("taskTime").value;
  const desc = document.getElementById("taskDesc").value;
  const priority = document.getElementById("taskPriority").value;

  tasks.push({ title, description: desc, time, priority, completed: false });
  saveTasks();
  this.reset();

  const msg = document.getElementById("msgBox");
  msg.classList.remove("hidden");
  setTimeout(() => msg.classList.add("hidden"), 2000);
});

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
}

function editTask(index) {
  const task = tasks[index];
  document.getElementById("taskTitle").value = task.title;
  document.getElementById("taskTime").value = task.time;
  document.getElementById("taskDesc").value = task.description;
  document.getElementById("taskPriority").value = task.priority;

  tasks.splice(index, 1);
  saveTasks();
}

function deleteTask(index) {
  if (confirm("Are you sure to delete this task?")) {
    tasks.splice(index, 1);
    saveTasks();
  }
}

// Dark mode toggle
document.getElementById("toggleTheme").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Initial render
renderTasks();
