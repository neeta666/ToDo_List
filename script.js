const taskInput = document.getElementById('taskInput');
const tagInput = document.getElementById('tagInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const messageDiv = document.getElementById('message');
const countDiv = document.getElementById('count');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (e) => e.key === 'Enter' && addTask());

function addTask() {
  const description = taskInput.value.trim();
  const tag = tagInput.value;

  if (!description) {
    alert("Please enter a task.");
    return;
  }

  tasks.push({ description, completed: false, tag });
  taskInput.value = '';
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function editTask(index) {
  const newText = prompt("Edit task:", tasks[index].description);
  if (newText !== null) {
    const trimmed = newText.trim();
    if (trimmed) {
      tasks[index].description = trimmed;
      saveTasks();
      renderTasks();
    } else {
      alert("Task cannot be empty.");
    }
  }
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function closeAllDropdowns() {
  document.querySelectorAll('.dropdown').forEach(d => d.style.display = 'none');
}

document.addEventListener('click', closeAllDropdowns);

function renderTasks() {
  taskList.innerHTML = '';

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  if (total === 0) {
    showMessage("🎉 Nothing here yet! Add your first task to get started.");
    showCount('');
    updateProgressBar();
    return;
  }

  if (pending === 0) {
    showMessage("All tasks completed");
  } else {
    showMessage('');
  }

  showCount(`${pending} task${pending !== 1 ? 's' : ''} remaining`);

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'task-item';
    if (task.completed) li.classList.add('completed');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => toggleTask(index));

    const desc = document.createElement('span');
    desc.className = 'description';
    desc.textContent = task.description;

    if (task.tag) {
      const tagEl = document.createElement('span');
      tagEl.className = 'tag';
      tagEl.textContent = task.tag;
      desc.appendChild(tagEl);
    }

    const menuBtn = document.createElement('button');
    menuBtn.className = 'menu-button';
    menuBtn.innerHTML = '&#x22EE;';
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeAllDropdowns();
      dropdown.style.display = 'flex';
    });

    const dropdown = document.createElement('div');
    dropdown.className = 'dropdown';

    const editOption = document.createElement('button');
    editOption.innerHTML = '📝 Edit';
    editOption.addEventListener('click', () => editTask(index));

    const deleteOption = document.createElement('button');
    deleteOption.innerHTML = '🗑️ Delete';
    deleteOption.addEventListener('click', () => deleteTask(index));

    dropdown.appendChild(editOption);
    dropdown.appendChild(deleteOption);
    menuBtn.appendChild(dropdown);

    li.appendChild(checkbox);
    li.appendChild(desc);
    li.appendChild(menuBtn);

    taskList.appendChild(li);
  });

  updateProgressBar();
}

function showMessage(msg) {
  messageDiv.textContent = msg;
}

function showCount(msg) {
  countDiv.textContent = msg;
}

function updateProgressBar() {
  const bar = document.getElementById('progressBar');
  const total = tasks.length;
  const done = tasks.filter(t => t.completed).length;
  bar.style.width = total ? `${(done / total) * 100}%` : '0%';
}

renderTasks();
