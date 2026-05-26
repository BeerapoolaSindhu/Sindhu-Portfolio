const email = "sindhubeerapoola15@gmail.com";

const projects = [
    {
        title: "MetaGen Terminal",
        category: "Java Spring Boot Backend",
        description:
            "A modular trading backend that supports real-time market operations, order execution, risk management, trade tracking, and expert advisor signal handling.",
        highlights: [
            "Built with six Spring Boot services for users, orders, market data, risk, trades, and expert advisors.",
            "Uses JWT authentication, role-based access, REST APIs, and WebSocket market streams.",
            "Includes risk checks before execution and centralized trade history logging."
        ],
        tech: ["Java", "Spring Boot", "REST API", "WebSocket", "JWT", "MySQL"],
        repoUrl: "https://github.com/BeerapoolaSindhu/MataGen-Application",
        featured: true
    },
    {
        title: "Employee Directory",
        category: "SAPUI5 Fiori Application",
        description:
            "A responsive employee directory for browsing structured employee records through a clean SAPUI5 interface.",
        highlights: [
            "Implemented XML views, MVC controllers, JSONModel binding, and master-detail navigation.",
            "Added dynamic search, department and status filters, sorting, and favorites.",
            "Created custom formatters for status colors, experience text, and KPI-style updates."
        ],
        tech: ["SAPUI5", "XML Views", "MVC", "JSONModel", "Fiori Tools"],
        repoUrl: "https://github.com/BeerapoolaSindhu/Employee_Directory",
        featured: true
    },
    {
        title: "Helpdesk Ticket Tracker",
        category: "SAPUI5 Support Workflow",
        description:
            "A helpdesk application for managing support tickets with realistic mock data and ticket workflow views.",
        highlights: [
            "Built ticket listing, detail, create-ticket, login, and register flows.",
            "Modeled status, priority, category, assignment, SLA date, and comments count.",
            "Uses local session behavior and JSON mock data with 15 support ticket records."
        ],
        tech: ["SAPUI5", "JavaScript", "JSONModel", "Routing", "Fiori Tools"],
        repoUrl: "https://github.com/BeerapoolaSindhu/Helpdesk-Ticket-Tracker-SAPUI5",
        featured: false
    },
    {
        title: "Seed Tool",
        category: "SAPUI5 Enterprise UI",
        description:
            "An enterprise-style SAPUI5 interface with a structured dashboard layout, sidebar navigation, and Fiori tooling setup.",
        highlights: [
            "Designed a header, sidebar navigation, FCDB menu areas, and content workspace.",
            "Added a settings dropdown interaction for scoring models and subject groups.",
            "Generated with SAP Fiori tools, UI5 1.147.2, and ESLint configuration."
        ],
        tech: ["SAPUI5", "Fiori Tools", "JavaScript", "XML Views", "ESLint"],
        repoUrl: "https://github.com/BeerapoolaSindhu/Seed_Tool",
        featured: false
    }
];

const projectGrid = document.querySelector("#projectGrid");
const nav = document.querySelector("[data-nav]");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const menuToggle = document.querySelector("[data-menu-toggle]");
const copyEmailButton = document.querySelector("[data-copy-email]");

function icon(name) {
    return `<svg class="icon" aria-hidden="true"><use href="#${name}"></use></svg>`;
}

function renderProjects() {
    if (!projectGrid) return;

    projectGrid.innerHTML = projects
        .map(
            (project) => `
        <article class="project-card${project.featured ? " featured" : ""}">
          <span class="project-kicker">
            ${icon("icon-briefcase")}
            ${project.category}
          </span>
          <div>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
          </div>
          <ul class="project-highlights">
            ${project.highlights.map((item) => `<li>${item}</li>`).join("")}
          </ul>
          <div class="project-tech" aria-label="${project.title} technologies">
            ${project.tech.map((item) => `<span class="tech-pill">${item}</span>`).join("")}
          </div>
          <div class="project-footer">
            <a class="project-link" href="${project.repoUrl}" target="_blank" rel="noreferrer">
              View repository
              ${icon("icon-arrow")}
            </a>
          </div>
        </article>
      `
        )
        .join("");
}

function setMenu(open) {
    nav?.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    menuToggle?.setAttribute("aria-expanded", String(open));
    menuToggle?.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

function setupNavigation() {
    menuToggle?.addEventListener("click", () => {
        setMenu(!nav?.classList.contains("is-open"));
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => setMenu(false));
    });

    const sections = navLinks
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const activeLink = navLinks.find(
                    (link) => link.getAttribute("href") === `#${entry.target.id}`
                );

                navLinks.forEach((link) => link.classList.remove("is-active"));
                activeLink?.classList.add("is-active");
            });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
}

function setupRevealAnimations() {
    const revealItems = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    revealItems.forEach((item) => observer.observe(item));
}

async function copyEmail() {
    const originalText = copyEmailButton.innerHTML;

    try {
        await navigator.clipboard.writeText(email);
        copyEmailButton.innerHTML = `${icon("icon-copy")} Email copied`;
    } catch {
        window.location.href = `mailto:${email}`;
        copyEmailButton.innerHTML = `${icon("icon-mail")} Opening email`;
    }

    window.setTimeout(() => {
        copyEmailButton.innerHTML = originalText;
    }, 1800);
}

renderProjects();
setupNavigation();
setupRevealAnimations();
copyEmailButton?.addEventListener("click", copyEmail);