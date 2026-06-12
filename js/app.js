import {
  skills,
  filterByCategory,
  sortByLevel,
  renderSkills,
  renderFilterButtons,
} from "./skills.js";
import { fetchRepo } from "./repos.js";
import { TaskManager, renderTask, updateTasksList } from "./tasks.js";
import { renderStats } from "./stats.js";
import { demonstrateEventLoop } from "./eventloop.js";
console.log("all skills", skills);
console.log("frontend onlu", filterByCategory("frontend"));
console.log("sorted by level", sortByLevel(skills));

renderSkills(sortByLevel(skills));
renderFilterButtons();
fetchRepo();

const manager = new TaskManager();

console.log(manager.tasks);
renderTask(manager);
updateTasksList(manager.tasks, manager);
renderStats(manager);
