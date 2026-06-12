const GITHUB_USERNAME = "nadayousef";
async function fetchRepo() {
  const reposGrid = document.querySelector("#repos-grid");
  console.log(reposGrid);
  try {
    reposGrid.innerHTML = `<p>Loading repos ...</p>`;
    const response = await fetch(
      "https://api.github.com/users/nadayousef/repos",
    );
    if (!response.ok) {
      throw new Error("failed to fetch repos");
    }
    const repos = await response.json();
    repos.sort((a, b) => b.stargazers_count - a.stargazers_count);
    renderRepo(repos);
  } catch (error) {
    reposGrid.innerHTML = `<p>failed to load repos please try again</p>`;
    console.log(error);
  }
}

function renderRepo(repos) {
  const reposGrid = document.querySelector("#repos-grid");
  reposGrid.innerHTML = repos
    .map(
      (repo) =>
        `
 <div class="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col gap-2">
  <h3 class="font-semibold text-gray-800">${repo.name}</h3>
  <p class="text-sm text-gray-500">${repo.description || "No description"}</p>
  <div class="flex justify-between items-center mt-auto">
    <span class="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">${repo.language || "Unknown"}</span>
    <span class="text-sm text-gray-600">⭐ ${repo.stargazers_count}</span>
  </div>
  <a href="${repo.html_url}" target="_blank" 
     class="text-sm text-blue-600 hover:underline">View on GitHub →</a>
</div>
    `,
    )
    .join("");
}
export { fetchRepo };
