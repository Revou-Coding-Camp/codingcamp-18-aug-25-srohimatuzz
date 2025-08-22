const form = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const todoList = document.getElementById("todoList");
const filter = document.getElementById("filter");

let todos = [];

form.addEventListener("submit", function(e) {
  e.preventDefault();
  if (taskInput.value === "" || dateInput.value === "") {
    alert("Task dan Due Date harus diisi!");
    return;
  }

  const todo = {
    task: taskInput.value,
    date: dateInput.value,
    done: false
  };

  todos.push(todo);
  renderTodos();
  form.reset();
});

function renderTodos() {
  todoList.innerHTML = "";

  let filteredTodos = todos;
  if (filter.value === "done") {
    filteredTodos = todos.filter(t => t.done);
  } else if (filter.value === "pending") {
    filteredTodos = todos.filter(t => !t.done);
  }

  filteredTodos.forEach((todo, index) => {
    const row = document.createElement("tr");

    // Task
    const taskCell = document.createElement("td");
    taskCell.textContent = todo.task;
    if (todo.done) taskCell.classList.add("task-done"); // ganti class
    row.appendChild(taskCell);

    // Due Date
    const dateCell = document.createElement("td");
    dateCell.textContent = todo.date;
    row.appendChild(dateCell);

    // Status
    const statusCell = document.createElement("td");
    statusCell.textContent = todo.done ? "Done" : "Pending";
    row.appendChild(statusCell);

    // Actions
    const actionsCell = document.createElement("td");

    // Done / Undo button
    const doneBtn = document.createElement("button");
    if (todo.done) {
      doneBtn.textContent = "↩";
      doneBtn.className = "action undo"; // khusus tombol Undo
    } else {
      doneBtn.textContent = "✔";
      doneBtn.className = "action done"; // khusus tombol Done
    }
    doneBtn.onclick = () => {
      todos[index].done = !todos[index].done; // toggle status
      renderTodos();
    };

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "🗑";
    delBtn.className = "action delete";
    delBtn.onclick = () => {
      todos.splice(index, 1);
      renderTodos();
    };

    actionsCell.appendChild(doneBtn);
    actionsCell.appendChild(delBtn);
    row.appendChild(actionsCell);
    
    todoList.appendChild(row);
  });
}

// Delete All functionality
  document.getElementById("deleteAllBtn").onclick = () => {
    if (todos.length === 0) {
      alert("Tidak ada task untuk dihapus!");
      return;
    }
    if (confirm("Yakin ingin menghapus semua task?")) {
      todos = [];
      renderTodos();
    }
  };

filter.addEventListener("change", renderTodos);

