// A minimal script to populate the portfolio page with data from content.js.
// This version avoids complex DOM manipulation to reduce runtime errors.
import { DATA } from "./content.js";

// Utility to fetch an element by ID
const $ = id => document.getElementById(id);

// Populate hero section
const photoEl = $("photo");
if (photoEl) {
  photoEl.src = DATA.photo;
  photoEl.alt = `Profile photo of ${DATA.name}`;
}
$("name").textContent = DATA.name;
$("role").textContent = DATA.role;
$("about").textContent = DATA.about;
$("email").href = `mailto:${DATA.email}`;
$("email").textContent = DATA.email;
$("linkedin").href = DATA.linkedin;
$("github").href = DATA.github;
$("resume").href = DATA.resume;

// Simple helpers to create and append elements
const create = (parent, tag, text) => {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  const container = $(parent) || parent;
  container.appendChild(el);
  return el;
};

// Experience section
DATA.experience.forEach(entry => {
  const art = create("experience", "article");
  create(art, "h3", entry.title);
  const whenEl = create(art, "p", entry.when);
  whenEl.className = "when";
  create(art, "p", entry.text);
});

// Projects section – simple card layout
DATA.projects.forEach((proj, idx) => {
  const art = create("projects", "article", "");
  art.classList.add("project-card");
  if (proj.img) {
    const img = document.createElement("img");
    img.src = proj.img;
    img.alt = `${proj.title} screenshot`;
    art.appendChild(img);
  }
  create(art, "h3", proj.title);
  create(art, "p", proj.description);
  create(art, "p", proj.outcome);
});

// Skills section – definition list
Object.entries(DATA.skills).forEach(([skill, list]) => {
  const dt = create("skills", "dt", skill);
  create("skills", "dd", list);
});

// Achievements – list items
DATA.achievements.forEach((ach, idx) => {
  const li = create("achievements", "li", ach);
});

// Education section – simple paragraph
$("education").textContent = DATA.education;

// Simple modal for project details (optional – not fully implemented for brevity)
// For now, clicking a project card will alert its title.
DATA.projects.forEach((proj, idx) => {
  const art = $("projects").querySelectorAll("article")[idx];
  art.style.cursor = "pointer";
  art.onclick = () => alert(`Project: ${proj.title}`);
});
