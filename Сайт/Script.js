  const STORAGE_KEY = "todo_tasks_v1";
  const input = document.getElementById("taskInput");
  const addBtn = document.getElementById("addBtn");
  const list = document.getElementById("taskList");
  const counter = document.getElementById("counter");
  const empty = document.getElementById("empty");
  const clearCompleted = document.getElementById("clearCompleted");

  let tasks = loadTasks();

  function loadTasks() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function render() {
    list.innerHTML = "";

    tasks.forEach(task => {
      const li = document.createElement("li");
      if (task.done) li.classList.add("done");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "task-check";
      checkbox.checked = task.done;
      checkbox.setAttribute("aria-label", "Отметить задачу выполненной");
      checkbox.addEventListener("change", () => toggleTask(task.id));

      const span = document.createElement("span");
      span.className = "task-text";
      span.textContent = task.text;

      const del = document.createElement("button");
      del.className = "delete-btn";
      del.innerHTML = "&times;";
      del.title = "Удалить задачу";
      del.setAttribute("aria-label", "Удалить задачу");
      del.addEventListener("click", () => deleteTask(task.id));

      li.append(checkbox, span, del);
      list.appendChild(li);
    });

    const left = tasks.filter(t => !t.done).length;
    counter.textContent = "Осталось: " + left + " из " + tasks.length;
    empty.classList.toggle("visible", tasks.length === 0);
    saveTasks();
  }

  function addTask() {
    const text = input.value.trim();
    if (!text) {
      input.focus();
      return;
    }
    tasks.push({ id: Date.now().toString(), text, done: false });
    input.value = "";
    input.focus();
    render();
  }

  function toggleTask(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
    render();
  }

  function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    render();
  }

  addBtn.addEventListener("click", addTask);
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") addTask();
  });
  clearCompleted.addEventListener("click", () => {
    tasks = tasks.filter(t => !t.done);
    render();
  });

  render();