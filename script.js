document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("task-form");
  const taskInput = document.getElementById("task-input");
  const taskDate = document.getElementById("task-date");
  const taskList = document.getElementById("task-list");

  function createTaskElement(taskText, taskTime) {
    const li = document.createElement("li");

    const taskSpan = document.createElement("span");
    taskSpan.textContent = `${taskText} - ${new Date(taskTime).toLocaleString()}`;

    const actions = document.createElement("div");

    // Complete Button
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.onclick = () => {
      taskSpan.classList.toggle("completed");
    };

    // Edit Button
    const editBtn = document.createElement("button");
    editBtn.textContent = "✏";
    editBtn.onclick = () => {
      const newTask = prompt("Edit task:", taskText);
      const newTime = prompt("Edit date/time (YYYY-MM-DDTHH:mm):", taskTime);
      if (newTask && newTime) {
        taskSpan.textContent = `${newTask} - ${new Date(newTime).toLocaleString()}`;
      }
    };

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.onclick = () => li.remove();

    actions.appendChild(completeBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(taskSpan);
    li.appendChild(actions);
    taskList.appendChild(li);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    createTaskElement(taskInput.value, taskDate.value);
    taskInput.value = "";
    taskDate.value = "";
  });
});
