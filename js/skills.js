const skills = [
  { name: "HTML", category: "frontend", level: 90 },
  { name: "CSS", category: "frontend", level: 85 },
  { name: "JavaScript", category: "frontend", level: 80 },
  { name: "React", category: "frontend", level: 75 },
  { name: "Node.js", category: "backend", level: 70 },
  { name: "Express", category: "backend", level: 65 },
  { name: "MongoDB", category: "database", level: 60 },
  { name: "SQL", category: "database", level: 55 },
];

function filterByCategory(category) {
  return skills.filter((skill) => skill.category === category);
}
function sortByLevel(arr) {
  return [...arr].sort((a, b) => b.level - a.level);
}
function renderSkills(arr) {
  const section = document.querySelector("#skills-grid");
  section.innerHTML = arr
    .map(
      (skill) => `
    <div class="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
      <div class="flex justify-between items-center mb-2">
        <h3 class="font-semibold text-gray-800">${skill.name}</h3>
        <span class="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">${skill.category}</span>
        <span class="text-sm font-bold text-gray-600">${skill.level}%</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-2">
        <div class="bg-blue-500 h-2 rounded-full transition-all duration-500" style="width:${skill.level}%"></div>
      </div>
    </div>
  `,
    )
    .join("");
}
function renderFilterButtons() {
  const categories = ["all", ...new Set(skills.map((s) => s.category))];
  const section = document.querySelector("#skills");
  const buttonHtML = categories
    .map(
      (cat) =>
        `
    <button
    class="filter-btn px-4 py-1 rounded-full border text-sm"
    data-category="${cat}"> 
    "${cat}
    </button>
    `,
    )
    .join("");
  section.insertAdjacentHTML(
    "afterbegin",
    `<div class= "flex gap-2 mb-4">${buttonHtML}</div>`,
  );
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const cat = button.dataset.category;
      if (cat === "all") {
        renderSkills(skills);
      } else {
        const filtered = filterByCategory(cat);
        renderSkills(filtered);
      }
    });
  });
}
export {
  skills,
  filterByCategory,
  sortByLevel,
  renderSkills,
  renderFilterButtons,
};
