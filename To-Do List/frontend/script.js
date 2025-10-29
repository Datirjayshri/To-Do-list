const API_URL = "http://localhost:8082/api/todos";

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

async function loadTasks() {
  const res = await fetch(API_URL);
  const todos = await res.json();
  taskList.innerHTML = "";
  todos.forEach(todo => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="${todo.completed ? "completed" : ""}">${todo.title}</span>
      <div>
        <button onclick="toggleComplete(${todo.id}, ${!todo.completed})">✓</button>
        <button onclick="deleteTask(${todo.id})">✕</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}

async function addTask() {
  const title = taskInput.value.trim();
  if (!title) return;
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, completed: false })
  });
  taskInput.value = "";
  loadTasks();
}

async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadTasks();
}

async function toggleComplete(id, completed) {
  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed })
  });
  loadTasks();
}

addBtn.addEventListener("click", addTask);
window.onload = loadTasks;
