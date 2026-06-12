import { debounce } from "./eventloop.js";

class Task {
  constructor(title, priority = "normal") {
    this.id = Date.now();
    this.title = title;
    this.priority = priority;
    this.done = false;
    this.createdAt = new Date().toLocaleDateString();
  }
  complete() {
    this.done = true;
  }
  toggle() {
    this.done = !this.done;
  }
}
class TaskManager {
  constructor() {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    this.tasks = saved.map((t) => {
      const task = new Task(t.title, t.priority);
      task.id = t.id;
      task.done = t.done;
      task.createdAt = t.createdAt;
      return task;
    });
  }
  save() {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  }
  addTask(title, priority) {
    const task = new Task(title, priority);
    this.tasks.push(task);
    this.save();
  }
  deleteTask(id) {
    this.tasks = this.tasks.filter((task) => {
      return task.id !== Number(id);
    });
    this.save();
  }
  toggleTask(id) {
    const task = this.tasks.find((task) => task.id === Number(id)); // find return object
    if (task) task.toggle();
    this.save();
  }
}
function renderTask(manager) {
  const section = document.querySelector("#tasks");
  section.innerHTML = `
    <div class="flex gap-2 mb-4">
    <input 
    id="task-input"
    type="text"
    placeholder="Add new task .."
    class="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400"
    />
     <select id="priority-select" class="border border-gray-300 rounded-lg px-3 py-2 text-sm">
        <option value="normal">Normal</option>
        <option value="high">High</option>
        <option value="low">Low</option>
      </select>
      <button id="add-task-btn" 
        class="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600">
        Add
      </button>
    </div>
    <input 
    id="search-input" placeholder ="searchTask.. " class="border border-gray-300 rounded-lg px-3 py-2 mb-4 w-full"/>
    
    <div id="tasks-list"></div>
  
    `;
  const addButton = document.querySelector("#add-task-btn");
  addButton.addEventListener("click", () => {
    const input = document.querySelector("#task-input");

    const prioritySelect = document.querySelector("#priority-select");
    const title = input.value.trim();
    const priority = prioritySelect.value;
    console.log(title);
    console.log(priority);
    if (!title) return;
    manager.addTask(title, priority);
    updateTasksList(manager.tasks, manager);
    input.value = "";
  });
  function searchTasks(searchText) {
    const filtered_tasks = manager.tasks.filter((task) =>
      task.title.toLowerCase().includes(searchText.toLowerCase()),
    );
    updateTasksList(filtered_tasks, manager);
  }

  const searchInput = document.querySelector("#search-input");
  const debouncedSearch = debounce(searchTasks, 300);
  searchInput.addEventListener("input", (e) => debouncedSearch(e.target.value));
  updateTasksList(manager.tasks, manager);
}

function updateTasksList(tasks, manager) {
  const list = document.querySelector("#tasks-list");
  if (tasks.length === 0) {
    list.innerHTML = `<p class="text-gray-400 text-sm">No tasks yet</p>`;
    return;
  }
  list.innerHTML = tasks
    .map((task) => {
      return `
      
      <div class="task-card border rounded-lg p-3 mb-2 flex justify-between items-center 
      ${task.done ? "bg-gray-50 opacity-60" : "bg-white"}" >

      <div>
    <h3 class="font-medium ${task.done ? "line-through text-gray-400" : "text-gray-800"}">${task.title}</h3>
     
     <div class="flex gap-2 mt-1">
  <span class="text-xs px-2 py-0.5 rounded-full
            ${
              task.priority === "high"
                ? "bg-red-100 text-red-700"
                : task.priority === "low"
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-600"
            }">
            ${task.priority}
          </span>

   <span class="text-xs text-gray-400">Created: ${task.createdAt}</span>
    </div>
      </div>
        <div class="flex gap-2">
     <button class="toggle-btn text-xs px-3 py-1 rounded-lg border
          ${task.done ? "border-gray-300 text-gray-500" : "border-blue-400 text-blue-600"}"
          data-id="${task.id}">
          ${task.done ? "Undo" : "Done"}
        </button>
    <button class="delete-btn text-xs px-3 py-1 rounded-lg border
          border-red-300 text-red-500" data-id="${task.id}">
          Delete
        </button>
         </div>
    </div>`;
    })
    .join("");

  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      manager.deleteTask(btn.dataset.id);
      updateTasksList(manager.tasks, manager);
    });
  });
  document.querySelectorAll(".toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      manager.toggleTask(btn.dataset.id);
      updateTasksList([...manager.tasks], manager);
    });
  });
} //data-id -> get by button.dataset.id
export { TaskManager, renderTask, updateTasksList };
