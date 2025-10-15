// --- Select Elements ---
const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");
const clearCompletedButton = document.getElementById("clearCompletedButton");
const taskCount = document.getElementById("taskCount");
const completedCount = document.getElementById("completedCount");

// --- Load Tasks on Start ---
window.addEventListener("DOMContentLoaded", loadTasksFromStorage);

// --- Add Task ---
addTaskButton.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  const task = createTaskElement(text);
  taskList.appendChild(task);
  taskInput.value = "";
  saveTasksToStorage();
  updateCounts();
}

// --- Create Task Element ---
function createTaskElement(text, completed = false) {
  const li = document.createElement("li");
  li.innerHTML = `
    <span>${text}</span>
    <div class="icons">
      <i class="fas fa-pen edit-icon"></i>
      <i class="fas fa-trash delete-icon"></i>
    </div>
  `;

  if (completed) li.classList.add("completed");

  const span = li.querySelector("span");
  const editIcon = li.querySelector(".edit-icon");
  const deleteIcon = li.querySelector(".delete-icon");

  // ✅ Mark Complete / Incomplete
  span.addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTasksToStorage();
    updateCounts();
  });

  // ✏️ Edit Task Inline
  editIcon.addEventListener("click", () => {
    const currentText = span.textContent;
    const input = document.createElement("input");
    input.type = "text";
    input.value = currentText;
    input.className = "edit-input";

    span.replaceWith(input);
    input.focus();

    // Save on Enter or Blur
    const saveEdit = () => {
      const newText = input.value.trim() || currentText;
      const newSpan = document.createElement("span");
      newSpan.textContent = newText;
      input.replaceWith(newSpan);

      // Reattach toggle event
      newSpan.addEventListener("click", () => {
        li.classList.toggle("completed");
        saveTasksToStorage();
        updateCounts();
      });

      saveTasksToStorage();
    };

    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") saveEdit();
    });
    input.addEventListener("blur", saveEdit);
  });

  // 🗑️ Delete Task
  deleteIcon.addEventListener("click", () => {
    li.remove();
    saveTasksToStorage();
    updateCounts();
  });

  return li;
}

// --- Save Tasks to Local Storage ---
function saveTasksToStorage() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach((li) => {
    const text = li.querySelector("span").textContent;
    const completed = li.classList.contains("completed");
    tasks.push({ text, completed });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// --- Load Tasks from Local Storage ---
function loadTasksFromStorage() {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach((task) => {
    const li = createTaskElement(task.text, task.completed);
    taskList.appendChild(li);
  });
  updateCounts();
}

// --- Clear Completed Tasks ---
clearCompletedButton.addEventListener("click", () => {
  document.querySelectorAll("#taskList li.completed").forEach((li) => li.remove());
  saveTasksToStorage();
  updateCounts();
});

// --- Update Task Counts ---
function updateCounts() {
  const total = document.querySelectorAll("#taskList li").length;
  const completed = document.querySelectorAll("#taskList li.completed").length;

  taskCount.textContent = `Total Tasks: ${total}`;
  completedCount.textContent = `Completed Tasks: ${completed}`;
}
