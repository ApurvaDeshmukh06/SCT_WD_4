const taskTitle = document.getElementById("taskTitle");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const taskNote = document.getElementById("taskNote");
const taskQuickNote = document.getElementById("taskQuickNote");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const addTaskBtn = document.getElementById("addTaskBtn");
const themeToggle = document.getElementById("themeToggle");
const repeatDaily = document.getElementById("repeatDaily");
const priorityButtons = document.querySelectorAll(".priority-btn");

/* 👉 SORT BUTTONS */
const sortButtons = document.querySelectorAll(".sort-btn");
let currentFilter = "all";

let tasks = [];
let editId = null;
let selectedPriority = "Medium";

/* PRIORITY BUTTON CLICK */
priorityButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    priorityButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedPriority = btn.dataset.priority;
  });
});

/* SORT BUTTON CLICK */
sortButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    sortButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

/* ADD / UPDATE TASK */
addTaskBtn.addEventListener("click", () => {
  if (!taskTitle.value.trim()) return alert("Enter task title");

  const task = {
    id: editId || Date.now(),
    title: taskTitle.value,
    date: taskDate.value,
    time: taskTime.value,
    priority: selectedPriority,
    note: taskQuickNote.value || taskNote.value,
    repeatDaily: repeatDaily.checked,
    completed: false
  };

  if (editId) {
    tasks = tasks.map(t => t.id === editId ? task : t);
    editId = null;
  } else {
    tasks.push(task);
  }

  clearForm();
  renderTasks();
});

/* RENDER TASKS */
function renderTasks() {
  taskList.innerHTML = "";
  const search = searchInput.value.toLowerCase();

  let filteredTasks = tasks.filter(t =>
    t.title.toLowerCase().includes(search)
  );

  /* APPLY SORT FILTER */
  if (currentFilter === "completed") {
    filteredTasks = filteredTasks.filter(t => t.completed);
  } else if (currentFilter === "pending") {
    filteredTasks = filteredTasks.filter(t => !t.completed);
  }

  filteredTasks.forEach(task => {
    const li = document.createElement("li");
    li.className = `task ${task.completed ? "completed" : ""}`;

    li.innerHTML = `
      <div><strong>${task.title}</strong> [${task.priority}]</div>
      <div>
        <small>📅 ${task.date || "--"}</small>
        <small>⏰ ${task.time || "--"}</small>
        ${task.note ? `<small>📝 ${task.note}</small>` : ""}
        ${task.repeatDaily ? "<small>🔁 Repeats Daily</small>" : ""}
      </div>
      <div class="actions">
        <button onclick="toggleComplete(${task.id})">Complete</button>
        <button onclick="editTask(${task.id})">Edit</button>
        <button onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;
    taskList.appendChild(li);
  });

  updateProgress();
}

/* COMPLETE TASK */
function toggleComplete(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  renderTasks();
}

/* EDIT TASK */
function editTask(id) {
  const t = tasks.find(t => t.id === id);
  if (!t) return;

  taskTitle.value = t.title;
  taskDate.value = t.date;
  taskTime.value = t.time;
  taskNote.value = t.note;
  taskQuickNote.value = "";
  repeatDaily.checked = t.repeatDaily;

  priorityButtons.forEach(b => b.classList.remove("active"));
  priorityButtons.forEach(b => {
    if (b.dataset.priority === t.priority) b.classList.add("active");
  });

  selectedPriority = t.priority;
  editId = id;
}

/* DELETE TASK */
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}

/* PROGRESS BAR */
function updateProgress() {
  const completed = tasks.filter(t => t.completed).length;
  const total = tasks.length;
  const percent = total ? (completed / total) * 100 : 0;

  progressBar.style.width = percent + "%";
  progressText.textContent = `${completed} of ${total} completed`;
}

/* CLEAR FORM */
function clearForm() {
  taskTitle.value = "";
  taskDate.value = "";
  taskTime.value = "";
  taskNote.value = "";
  taskQuickNote.value = "";
  repeatDaily.checked = false;

  priorityButtons.forEach(b => b.classList.remove("active"));
  document
    .querySelector(".priority-btn[data-priority='Medium']")
    .classList.add("active");

  selectedPriority = "Medium";
}

/* SEARCH */
searchInput.addEventListener("input", renderTasks);

/* THEME TOGGLE */
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent =
    document.body.classList.contains("dark") ? "☀️" : "🌙";
});
