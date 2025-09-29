const searchBtn = document.getElementById("searchBtn");
const themeToggle = document.getElementById("themeToggle");
const profileDiv = document.getElementById("profile");

searchBtn.addEventListener("click", getProfile);
themeToggle.addEventListener("click", toggleTheme);

async function getProfile() {
  const username = document.getElementById("username").value;

  if (!username) {
    profileDiv.innerHTML = "<p>Please enter a username.</p>";
    return;
  }

  profileDiv.innerHTML = "<p>Loading...</p>";

  try {
    const res = await fetch(`https://api.github.com/users/${username}`);
    if (!res.ok) throw new Error("User not found");

    const data = await res.json();
    const reposRes = await fetch(
      `https://api.github.com/users/${username}/repos?sort=stars&per_page=5`
    );
    const repos = await reposRes.json();

    profileDiv.innerHTML = `
      <div class="profile-card">
        <img src="${data.avatar_url}" alt="Avatar">
        <h2>${data.name || data.login}</h2>
        <p>${data.bio || "No bio available"}</p>
        <p>👥 Followers: ${data.followers} | Following: ${data.following}</p>
        <p>📦 Public Repos: ${data.public_repos}</p>
        <a href="${data.html_url}" target="_blank">View Profile</a>
        <div class="repos">
          <h3>⭐ Top Repos:</h3>
          <ul>
            ${repos
              .map(
                (repo) =>
                  `<li><a href="${repo.html_url}" target="_blank">${repo.name}</a></li>`
              )
              .join("")}
          </ul>
        </div>
      </div>
    `;
  } catch (error) {
    profileDiv.innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
}

// ====== THEME TOGGLE ======
function toggleTheme() {
  document.body.classList.toggle("dark");
  themeToggle.textContent =
    document.body.classList.contains("dark") ? "☀️" : "🌙";
}
