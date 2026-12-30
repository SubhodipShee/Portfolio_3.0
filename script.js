/*
  This file makes the pages work. You don't need to change it to edit content.
  Projects are in projects.js. Other text is in index.html.
*/

// ---------- Small helpers ----------

// Makes a link, or nothing if the address is empty
function makeLink(url, text, className) {
  if (!url) return "";
  return `<a class="${className}" href="${url}" target="_blank" rel="noopener">${text} <span aria-hidden="true">↗</span></a>`;
}

function makeTechList(tech) {
  return `<ul class="tech">${tech.map(item => `<li>${item}</li>`).join("")}</ul>`;
}

// ---------- Light / dark button ----------

const themeButton = document.getElementById("theme-button");

themeButton.addEventListener("click", () => {
  const page = document.documentElement;
  const newTheme = page.dataset.theme === "dark" ? "light" : "dark";
  page.dataset.theme = newTheme;
  localStorage.setItem("theme", newTheme);
});

// ---------- Year in the footer ----------

document.getElementById("year").textContent = new Date().getFullYear();

// ---------- Home page: large project rows ----------

const featuredBox = document.getElementById("featured-projects");

if (featuredBox) {
  featuredBox.innerHTML = projects.filter(project => project.featured).map(project => `
    <article class="feature">
      <img src="${project.image}" alt="Screenshot of ${project.name}">
      <div>
        <p class="project-name">${project.name}</p>
        <h3>${project.headline}</h3>
        <p>${project.summary}</p>
        ${makeTechList(project.tech)}
        <div class="links">
          ${project.caseStudy ? `<a class="button" href="project.html?id=${project.id}">Read case study</a>` : ""}
          ${makeLink(project.demo, "Live demo", "text-link")}
          ${makeLink(project.github, "Code", "text-link")}
        </div>
        ${project.demoNote ? `<p class="note">${project.demoNote}</p>` : ""}
      </div>
    </article>
  `).join("");
}

// ---------- Home page: small project cards ----------

const moreBox = document.getElementById("more-projects");

if (moreBox) {
  moreBox.innerHTML = projects.filter(project => !project.featured).map(project => `
    <article class="card">
      <img src="${project.image}" alt="Screenshot of ${project.name}" loading="lazy">
      <p class="project-name">${project.name}</p>
      <h3>${project.headline}</h3>
      <p>${project.summary}</p>
      ${makeTechList(project.tech)}
      <div class="links">
        ${project.caseStudy ? `<a class="text-link" href="project.html?id=${project.id}">Case study</a>` : ""}
        ${makeLink(project.demo, "Live demo", "text-link")}
        ${makeLink(project.github, "Code", "text-link")}
      </div>
      ${project.demoNote ? `<p class="note">${project.demoNote}</p>` : ""}
    </article>
  `).join("");
}

// ---------- Case study page (project.html) ----------

const caseStudyBox = document.getElementById("case-study");

if (caseStudyBox) {
  const id = new URLSearchParams(location.search).get("id");
  const project = projects.find(item => item.id === id);

  if (project && project.caseStudy) {
    const study = project.caseStudy;
    document.title = `${project.name} | Subhodip Shee`;

    caseStudyBox.innerHTML = `
      <p class="project-name">${project.name}</p>
      <h1>${project.headline}</h1>
      <p class="lead">${project.summary}</p>
      <div class="links">
        ${makeLink(project.demo, "Live demo", "button")}
        ${makeLink(project.github, "View code", "button button-quiet")}
      </div>
      ${project.demoNote ? `<p class="note">${project.demoNote}</p>` : ""}
      <img class="case-image" src="${project.image}" alt="Screenshot of ${project.name}">

      <section class="case-row">
        <h2>The problem</h2>
        <p class="lead">${study.problem}</p>
      </section>

      <section class="case-row">
        <h2>How it works</h2>
        <ol class="steps">${study.steps.map(step => `<li>${step}</li>`).join("")}</ol>
      </section>

      <section class="case-row">
        <h2>Key decisions</h2>
        <div>${study.decisions.map(item => `
          <div class="decision"><h3>${item.title}</h3><p>${item.text}</p></div>`).join("")}
        </div>
      </section>

      <section class="case-row">
        <h2>Built with</h2>
        ${makeTechList(project.tech)}
      </section>
    `;
  } else {
    caseStudyBox.innerHTML = `
      <h1>Project not found</h1>
      <p class="lead">This link may be old. You can see all my projects on the home page.</p>
      <div class="links"><a class="button" href="index.html#work">See my work</a></div>
    `;
  }
}
