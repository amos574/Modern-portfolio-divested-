# Modern Interactive Portfolio & DevStudio

Live personal developer portfolio built by **Amos Solomanraj Nadar** during the **SkillMe Full Stack Engineer Virtual Internship**.

- **Live Portfolio URL:** [https://amos574.github.io/Modern-portfolio-divested-/](https://amos574.github.io/Modern-portfolio-divested-/)
- **GitHub Repository:** [https://github.com/amos574/Modern-portfolio-divested-](https://github.com/amos574/Modern-portfolio-divested-)

## Screenshots
![Lighthouse Accessibility Score](lighthouse-report.png)

## Features Implemented
- **Modern Interactive UI & Animations (Week 4):** Ambient hero glow, rotating portrait orbit ring, live role typing animation, scroll progress bar, active navbar section tracking, glowing button/card hover effects, and reduced-motion support.
- **Validated Contact Form (Week 4):** Client-side validation for Name, Email, and Message (minimum 20 characters with a live character counter), field-level error alerts, and `aria-live="polite"` status announcements.
- **Accessibility & SEO (Week 4):** Semantic landmarks, keyboard skip link, visible `:focus-visible` outlines, WCAG AA color contrast across both themes, and a 90+ Lighthouse Accessibility score.
- **Live GitHub API Integration (Week 3):** Fetches public repositories from `api.github.com/users/amos574/repos` using `fetch()` and `async/await` with loading/error states and a dynamic language filter dropdown.
- **Persistent Dark / Light Mode (Week 3):** Swaps CSS custom properties via a `.dark` class on `<body>` and saves preferences in `localStorage`.
- **Mobile-First Responsive Layout & Project Filters (Weeks 1–2):** Tested down to `375px` with a vanilla JavaScript hamburger drawer and dynamic category filter buttons.

## What I Learned
- Structuring semantic HTML5 and CSS variables for clean light/dark theming, glowing hover states, and WCAG AA contrast.
- Consuming public REST APIs asynchronously with `fetch()`, `async/await`, and `try/catch` error handling.
- Implementing accessible client-side form validation, keyboard focus management, and deploying static web apps via GitHub Pages.