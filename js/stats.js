function renderStats(manager) {
  const section = document.querySelector("#stats");
  const total = manager.tasks.length;

  const completed = manager.tasks.reduce((completedTask, task) => {
    return task.done ? completedTask + 1 : completedTask;
  }, 0);
  const highPriority = manager.tasks.reduce((priority, task) => {
    return task.priority === "high" ? priority + 1 : priority;
  }, 0);
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  section.innerHTML = `
    <div class="grid grid-cols-2 gap-4 md:grid-cols-4">

      <div class="bg-white border border-gray-200 rounded-xl p-4 text-center shadow-sm">
        <div class="text-3xl font-bold text-blue-600">${total}</div>
        <div class="text-sm text-gray-500 mt-1">Total Tasks</div>
      </div>

      <div class="bg-white border border-gray-200 rounded-xl p-4 text-center shadow-sm">
        <div class="text-3xl font-bold text-green-600">${completed}</div>
        <div class="text-sm text-gray-500 mt-1">Completed</div>
      </div>

      <div class="bg-white border border-gray-200 rounded-xl p-4 text-center shadow-sm">
        <div class="text-3xl font-bold text-red-500">${highPriority}</div>
        <div class="text-sm text-gray-500 mt-1">High Priority</div>
      </div>

      <div class="bg-white border border-gray-200 rounded-xl p-4 text-center shadow-sm">
        <div class="text-3xl font-bold text-purple-600">${percentage}%</div>
        <div class="text-sm text-gray-500 mt-1">Done Rate</div>
      </div>

    </div>

    <!-- progress bar -->
    <div class="mt-4 bg-gray-100 rounded-full h-3">
      <div class="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-700"
        style="width:${percentage}%">
      </div>
    </div>
    <p class="text-xs text-gray-400 mt-1 text-right">${completed} of ${total} tasks completed</p>
  `;
}

export { renderStats };
