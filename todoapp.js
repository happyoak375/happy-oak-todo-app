class TaskApp {
  constructor() {
    this.STORAGE_KEY = "tasks";
    this.taskList = document.getElementById("taskList");
    this.input = document.getElementById("taskInput");

    this.loadTasks();
  }

  loadTasks() {
    const tasks = JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || [];
    tasks.forEach((task) => this.createTaskElement(task));
  }

  saveTasks() {
    const tasks = [];
    this.taskList.querySelectorAll("li").forEach((li) => {
      tasks.push({
        text: li.querySelector("span").textContent,
        completed: li.classList.contains("completed"),
      });
    });
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
  }

  addTask() {
    const text = this.input.value.trim();
    if (!text) return;

    this.createTaskElement({ text, completed: false });
    this.saveTasks();
    this.input.value = "";
  }

  createTaskElement(task) {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = task.text;

    const actions = document.createElement("div");
    actions.className = "actions";

    const completeBtn = this.createButton("✔", () => {
      li.classList.toggle("completed");
      this.saveTasks();
    });

    const editBtn = this.createButton("✏️", () => {
      this.editTask(li, span);
    });

    const deleteBtn = this.createButton("🗑", () => {
      li.remove();
      this.saveTasks();
    });

    actions.append(completeBtn, editBtn, deleteBtn);
    li.append(span, actions);
    this.taskList.appendChild(li);
  }

  editTask(li, span) {
    const originalText = span.textContent;

    const input = document.createElement("input");
    input.type = "text";
    input.value = originalText;
    input.className = "edit-input";

    const saveBtn = this.createButton("💾", () => {
      if (input.value.trim()) {
        span.textContent = input.value.trim();
        exitEditMode();
        this.saveTasks();
      }
    });

    const cancelBtn = this.createButton("✖", exitEditMode);

    const actions = li.querySelector(".actions");
    const [completeBtn, editBtn, deleteBtn] = actions.children;

    const exitEditMode = () => {
      li.replaceChild(span, input);
      actions.replaceChildren(completeBtn, editBtn, deleteBtn);
    };

    li.replaceChild(input, span);
    actions.replaceChildren(saveBtn, cancelBtn);

    input.focus();
    input.onkeydown = (e) => {
      if (e.key === "Enter") saveBtn.click();
      if (e.key === "Escape") cancelBtn.click();
    };
  }

  createButton(text, handler) {
    const btn = document.createElement("button");
    btn.textContent = text;
    btn.onclick = handler;
    return btn;
  }
}

const app = new TaskApp();

// conexión del botón "Agregar" con la clase
function addTask() {
  app.addTask();
}
