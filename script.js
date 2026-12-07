console.log("Portfolio Week 4 script loaded successfully.");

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
// 2. HERO TYPING ROLE EFFECT (Reduced-Motion Safe)
// ==========================================
const typedRoleEl = document.querySelector("#typed-role");
const roles = [
  "Full-Stack Web Developer",
  "Firebase & PWA Builder",
  "Apps Script & Automation Engineer",
  "Founder @ Zunaro Labs"
];

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typedRoleEl && !prefersReducedMotion) {
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  function typeLoop() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex--;
      typedRoleEl.textContent = currentRole.substring(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeLoop, 350);
        return;
      }
      setTimeout(typeLoop, 45);
    } else {
      charIndex++;
      typedRoleEl.textContent = currentRole.substring(0, charIndex);
      if (charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
      setTimeout(typeLoop, 80);
    }
  }

  setTimeout(typeLoop, 1800);
}

// ==========================================
// 3. SCROLL PROGRESS, REVEAL & BACK-TO-TOP
// ==========================================
const scrollProgress = document.querySelector("#scroll-progress");
const backToTopBtn = document.querySelector("#back-to-top");
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-item");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;

  if (scrollProgress && docHeight > 0) {
    const percent = Math.min(100, Math.round((scrollTop / docHeight) * 100));
    scrollProgress.style.width = `${percent}%`;
  }

  if (backToTopBtn) {
    backToTopBtn.classList.toggle("show", scrollTop > 420);
  }

  // Highlight active section in navbar
  let currentId = "";
  sections.forEach((sec) => {
    if (scrollTop >= sec.offsetTop - 140) {
      currentId = sec.getAttribute("id");
    }
  });

  navItems.forEach((link) => {
    link.classList.toggle("active-link", link.getAttribute("href") === `#${currentId}`);
  });
});

if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Smooth reveal animation on scroll
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("visible"));
}

// ==========================================
// 4. MOBILE HAMBURGER MENU TOGGLE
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
// 5. FEATURED PROJECTS & CATEGORY FILTERS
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
      "Responsive personal developer portfolio built with semantic HTML, CSS variables, live GitHub API repos, dark mode, and accessible form validation.",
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
        <a href="${project.link}" ${project.link.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""} class="card-link">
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
// 6. LIVE GITHUB REPOSITORIES (fetch + async/await)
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
          <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="card-link">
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

  reposStatus.textContent = "Loading repositories from GitHub...";
  reposStatus.classList.remove("hidden", "error");

  try {
    const response = await fetch(GITHUB_API_URL);

    if (!response.ok) {
      throw new Error(`GitHub API returned status ${response.status}`);
    }

    const data = await response.json();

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

loadRepos();

// ==========================================
// 7. CONTACT FORM CLIENT-SIDE VALIDATION (Week 4)
// ==========================================
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const messageInput = document.querySelector("#contact-message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");
const charCount = document.querySelector("#char-count");
const formStatus = document.querySelector("#form-status");

function setFieldError(inputEl, errorEl, message) {
  if (message) {
    inputEl.classList.add("invalid");
    inputEl.setAttribute("aria-invalid", "true");
    errorEl.textContent = message;
  } else {
    inputEl.classList.remove("invalid");
    inputEl.removeAttribute("aria-invalid");
    errorEl.textContent = "";
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

if (messageInput && charCount) {
  messageInput.addEventListener("input", () => {
    const len = messageInput.value.trim().length;
    charCount.textContent = `${len} / 20 min chars`;
    charCount.classList.toggle("valid", len >= 20);
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const messageVal = messageInput.value.trim();

    let isValid = true;

    if (!nameVal) {
      setFieldError(nameInput, nameError, "Please enter your full name.");
      isValid = false;
    } else if (nameVal.length < 2) {
      setFieldError(nameInput, nameError, "Name must be at least 2 characters.");
      isValid = false;
    } else {
      setFieldError(nameInput, nameError, "");
    }

    if (!emailVal) {
      setFieldError(emailInput, emailError, "Please enter your email address.");
      isValid = false;
    } else if (!isValidEmail(emailVal)) {
      setFieldError(emailInput, emailError, "Please enter a valid email address (e.g. name@example.com).");
      isValid = false;
    } else {
      setFieldError(emailInput, emailError, "");
    }

    if (!messageVal) {
      setFieldError(messageInput, messageError, "Please write a message before submitting.");
      isValid = false;
    } else if (messageVal.length < 20) {
      setFieldError(
        messageInput,
        messageError,
        `Message must be at least 20 characters (currently ${messageVal.length}).`
      );
      isValid = false;
    } else {
      setFieldError(messageInput, messageError, "");
    }

    if (!isValid) {
      formStatus.textContent = "Please fix the highlighted fields above and try again.";
      formStatus.className = "form-status error";
      return;
    }

    formStatus.textContent = `Thanks, ${nameVal}! Your message has been received. I'll get back to you soon.`;
    formStatus.className = "form-status success";
    contactForm.reset();
    if (charCount) {
      charCount.textContent = "0 / 20 min chars";
      charCount.classList.remove("valid");
    }
  });
}