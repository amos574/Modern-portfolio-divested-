console.log("Portfolio Week 3 script loaded successfully.");

// ==========================================
// 1. DARK / LIGHT THEME TOGGLE (localStorage)
// ==========================================
const themeToggleBtn = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    if (themeIcon) themeIcon.textContent = "☀️";
  } else {
    document.body.classList.remove("dark");
    if (themeIcon) themeIcon.textContent = "🌙";
  }
}

// Load saved theme preference immediately on page load
const savedTheme = localStorage.getItem("portfolio-theme") || "light";
applyTheme(savedTheme);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    const newTheme = isDark ? "dark" : "light";
    localStorage.setItem("portfolio-theme", newTheme);
    if (themeIcon) themeIcon.textContent = isDark ? "☀️" : "🌙";
  });
}

// ==========================================
// 2. MOBILE HAMBURGER MENU TOGGLE
// ==========================================
const hamburgerBtn = document.querySelector("#hamburger-btn");
const navLinks = document.querySelector("#nav-links");

if (hamburgerBtn && navLinks) {
  hamburgerBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburgerBtn.setAttribute("aria-expanded", isOpen);
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// ==========================================
// 3. FEATURED PROJECTS & CATEGORY FILTERS
// ==========================================
const projects = [
  {
    title: "Daily House Expense Tracker Pro",
    description:
      "Installable Firebase PWA for tracking daily household expenses with real-time cloud sync.",
    tags: ["Firebase", "JavaScript"],
    link: "https://daily-house-expense-trackerpro.firebaseapp.com",
    linkText: "View Live App →"
  },
  {
    title: "System Usage Logger (In Progress)",
    description:
      "Currently rebuilding a full-stack system telemetry and automated laptop usage reporting tool using Firebase and Google Apps Script.",
    tags: ["Automation", "Firebase"],
    link: "#projects",
    linkText: "Currently in Development"
  },
  {
    title: "Expense Tracker & Reporting Pipeline (Part 2)",
    description:
      "Lightweight expense intake and automated spreadsheet reporting workflow built with Google Forms, Google Sheets, and Google Apps Script.",
    tags: ["Automation"],
    link: "https://github.com/amos574",
    linkText: "View on GitHub →"
  },
  {
    title: "Browser Audio Mixing Console",
    description:
      "Custom browser-based audio routing and soundcard mixing interface built for live event streaming setups.",
    tags: ["JavaScript"],
    link: "https://github.com/amos574",
    linkText: "View on GitHub →"
  },
  {
    title: "Live Broadcast Multiview Switcher (In Progress)",
    description:
      "Web-based live broadcast switcher interface with multiview camera monitoring built for OBS Studio and vMix streaming workflows.",
    tags: ["JavaScript"],
    link: "#projects",
    linkText: "Currently in Development"
  },
  {
    title: "Modern Interactive Portfolio & DevStudio",
    description:
      "Responsive personal developer portfolio built with semantic HTML, CSS variables, mobile-first media queries, live GitHub API repos, and dark mode.",
    tags: ["JavaScript"],
    link: "https://github.com/amos574/Modern-portfolio-divested-",
    linkText: "View Repository →"
  }
];

const projectsContainer = document.querySelector("#projects-container");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderProjects(category = "All") {
  if (!projectsContainer) return;

  const filtered =
    category === "All"
      ? projects
      : projects.filter((project) => project.tags.includes(category));

  projectsContainer.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card">
        <div class="card-tags">
          ${project.tags.map((tag) => `<span class="tag-pill">${tag}</span>`).join("")}
        </div>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a href="${project.link}" ${project.link.startsWith("http") ? 'target="_blank" rel="noopener"' : ""} class="card-link">
          ${project.linkText}
        </a>
      </article>
    `
    )
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

renderProjects();

// ==========================================
// 4. LIVE GITHUB REPOSITORIES (fetch + async/await)
// ==========================================
const GITHUB_USERNAME = "amos574";
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`;

const reposContainer = document.querySelector("#repos-container");
const reposStatus = document.querySelector("#repos-status");
const languageFilter = document.querySelector("#language-filter");

let allRepos = [];

function renderRepos(repoList) {
  if (!reposContainer) return;

  if (repoList.length === 0) {
    reposContainer.innerHTML = "";
    reposStatus.textContent = "No repositories match the selected language.";
    reposStatus.classList.remove("hidden", "error");
    return;
  }

  reposStatus.classList.add("hidden");

  reposContainer.innerHTML = repoList
    .map(
      (repo) => `
      <article class="repo-card">
        <div class="repo-header">
          <h3>${repo.name}</h3>
          <span class="repo-stars" title="Stars">★ ${repo.stargazers_count}</span>
        </div>
        <p class="repo-desc">${repo.description || "No description yet"}</p>
        <div class="repo-footer">
          <span class="repo-lang">${repo.language || "Markdown / Other"}</span>
          <a href="${repo.html_url}" target="_blank" rel="noopener" class="card-link">
            Open Repo →
          </a>
        </div>
      </article>
    `
    )
    .join("");
}

function populateLanguageDropdown(repos) {
  if (!languageFilter) return;

  const uniqueLanguages = [
    ...new Set(repos.map((repo) => repo.language).filter(Boolean))
  ].sort();

  languageFilter.innerHTML =
    `<option value="All">All Languages (${repos.length})</option>` +
    uniqueLanguages
      .map((lang) => `<option value="${lang}">${lang}</option>`)
      .join("");
}

async function loadRepos() {
  if (!reposStatus || !reposContainer) return;

  // Show loading state before request completes
  reposStatus.textContent = "Loading repositories from GitHub...";
  reposStatus.classList.remove("hidden", "error");

  try {
    const response = await fetch(GITHUB_API_URL);

    if (!response.ok) {
      throw new Error(`GitHub API returned status ${response.status}`);
    }

    const data = await response.json();

    // Sort by most recently updated (or stargazers_count)
    allRepos = data.sort(
      (a, b) => new Date(b.updated_at) - new Date(a.updated_at)
    );

    populateLanguageDropdown(allRepos);
    renderRepos(allRepos);
  } catch (error) {
    console.error("Failed to fetch GitHub repos:", error);
    reposContainer.innerHTML = "";
    reposStatus.textContent =
      "Unable to load GitHub repositories right now. Please check your connection or try again later.";
    reposStatus.classList.remove("hidden");
    reposStatus.classList.add("error");
  }
}

if (languageFilter) {
  languageFilter.addEventListener("change", (event) => {
    const selectedLang = event.target.value;
    const filtered =
      selectedLang === "All"
        ? allRepos
        : allRepos.filter((repo) => repo.language === selectedLang);
    renderRepos(filtered);
  });
}

// Fetch live GitHub repositories on page load
loadRepos();