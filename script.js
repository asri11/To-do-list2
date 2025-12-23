let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskList = document.getElementById("taskList");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    const sortedTasks = [...tasks].sort((a, b) => a.completed - b.completed);

    sortedTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = `priority-${task.priority}`;

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.className = "task-checkbox";
        checkbox.onchange = () => toggleTask(task.id);

        const span = document.createElement("span");
        span.className = "task-info";
        span.textContent = `${task.title} (${task.priority})`;

        if (task.completed) {
            span.classList.add("completed");
        }

        // Edit button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.onclick = () => editTask(task.id);

        // Delete button
        const delBtn = document.createElement("button");
        delBtn.textContent = "X";
        delBtn.className = "delete-btn";
        delBtn.onclick = () => deleteTask(task.id);

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
}

function addTask() {
    const taskInput = document.getElementById("taskInput");
    const priority = document.getElementById("priority").value;

    if (taskInput.value.trim() === "") return;

    const newTask = {
        id: Date.now(),
        title: taskInput.value,
        priority: priority,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
    taskInput.value = "";
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
    renderTasks();
}

let currentEditId = null;

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    currentEditId = id;
    document.getElementById("editTaskInput").value = task.title;
    document.getElementById("editPriority").value = task.priority;

    document.getElementById("editModal").style.display = "block";
}

function closeModal() {
    document.getElementById("editModal").style.display = "none";
    currentEditId = null;
}

function saveEdit() {
    if (!currentEditId) return;

    const newTitle = document.getElementById("editTaskInput").value;
    const newPriority = document.getElementById("editPriority").value;

    if (newTitle.trim() === "") {
        alert("Task cannot be empty!");
        return;
    }

    const task = tasks.find(t => t.id === currentEditId);
    if (task) {
        task.title = newTitle;
        task.priority = newPriority;
        saveTasks();
        renderTasks();
    }

    closeModal();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

// Close modal if user clicks outside of it
window.onclick = function (event) {
    const modal = document.getElementById("editModal");
    if (event.target === modal) {
        closeModal();
    }
}

renderTasks();
