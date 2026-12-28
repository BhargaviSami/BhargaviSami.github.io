import { DATA } from './content.js';

// Helper utilities
const $ = id => document.getElementById(id);
const add = (parent, tag, text) => {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  const container = $(parent) || parent;
  container.appendChild(el);
  return el;
};

// Populate basic hero info (photo, name, role, about, links)
const hero = $('#hero');
if (hero) {
  // Photo already has id "photo" in the HTML
  const photoEl = $('#photo');
  if (photoEl) {
    photoEl.src = DATA.photo;
    photoEl.alt = `Profile photo of ${DATA.name}`;
    photoEl.onerror = () => { photoEl.style.display = 'none'; };
  }
  $('#name').textContent = DATA.name;
  $('#role').textContent = DATA.role;
  $('#about').textContent = DATA.about;
  $('#email').href = `mailto:${DATA.email}`;
  $('#email').textContent = DATA.email;
  $('#linkedin').href = DATA.linkedin;
  $('#github').href = DATA.github;
  $('#resume').href = DATA.resume;
  // The following line was a leftover from an earlier refactor and caused a reference error.
  // It attempted to use an undefined variable `githubEl`.
  // The GitHub link is already set above, so we simply remove the stray code.
// Build sections
DATA.experience.forEach(x => {
  const art = add('experience', 'article', '');
  add(art, 'h3', x.title);
  add(art, 'p', x.when).className = 'when';
  add(art, 'p', x.text);
});

DATA.projects.forEach((x, idx) => {
  const art = add('projects', 'article', '');
  art.classList.add('project-card');
  art.setAttribute('data-aos', 'zoom-in');
  art.setAttribute('data-aos-delay', idx * 100);
  art.style.cursor = 'pointer';
  art.onclick = () => openProjectModal(idx);
  if (x.img) {
    const img = document.createElement('img');
    img.src = x.img;
    img.alt = `${x.title} screenshot`;
    art.appendChild(img);
  }
  add(art, 'h3', x.title);
  const desc = add(art, 'p', x.description);
  desc.classList.add('description');
  const outcome = add(art, 'p', x.outcome);
  outcome.classList.add('outcome');
});

Object.entries(DATA.skills).forEach(([k, v]) => {
  const dt = add('skills', 'dt', k);
  dt.setAttribute('data-aos', 'fade-left');
  dt.setAttribute('data-aos-delay', '100');
  add('skills', 'dd', v);
});

// Modal logic
const modal = document.createElement('div');
modal.id = 'project-modal';
modal.style.position = 'fixed';
modal.style.top = '0';
modal.style.left = '0';
modal.style.width = '100%';
modal.style.height = '100%';
modal.style.backgroundColor = 'rgba(0,0,0,0.8)';
modal.style.display = 'none';
modal.style.justifyContent = 'center';
modal.style.alignItems = 'center';
modal.style.padding = '20px';
modal.style.boxSizing = 'border-box';
modal.style.zIndex = '1000';
const modalContent = document.createElement('div');
modalContent.style.background = '#fff';
modalContent.style.padding = '20px';
modalContent.style.maxWidth = '800px';
modalContent.style.width = '100%';
modalContent.style.borderRadius = '8px';
modalContent.style.position = 'relative';
const closeBtn = document.createElement('button');
closeBtn.textContent = '×';
closeBtn.style.position = 'absolute';
closeBtn.style.top = '10px';
closeBtn.style.right = '10px';
closeBtn.style.fontSize = '24px';
closeBtn.style.background = 'transparent';
closeBtn.style.border = 'none';
closeBtn.style.cursor = 'pointer';
closeBtn.onclick = () => { modal.style.display = 'none'; };
modalContent.appendChild(closeBtn);
modal.appendChild(modalContent);
document.body.appendChild(modal);

function openProjectModal(index) {
  const proj = DATA.projects[index];
  modalContent.innerHTML = '';
  modalContent.appendChild(closeBtn);
  const titleEl = document.createElement('h2');
  titleEl.textContent = proj.title;
  modalContent.appendChild(titleEl);
  if (proj.img) {
    const img = document.createElement('img');
    img.src = proj.img;
    img.alt = `${proj.title} screenshot`;
    img.style.maxWidth = '100%';
    img.style.marginBottom = '15px';
    modalContent.appendChild(img);
  }
  const desc = document.createElement('p');
  desc.textContent = proj.description;
  modalContent.appendChild(desc);
  const outcome = document.createElement('p');
  outcome.textContent = proj.outcome;
  outcome.style.fontStyle = 'italic';
  modalContent.appendChild(outcome);
  modal.style.display = 'flex';
}

DATA.achievements.forEach((x, idx) => {
  const li = add('achievements', 'li', x);
  li.setAttribute('data-aos', 'fade-right');
  li.setAttribute('data-aos-delay', idx * 100);
});