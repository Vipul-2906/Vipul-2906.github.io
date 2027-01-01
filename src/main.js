import { projects, projectArt } from './projects.js?v=bcef7e9fd3eb';
import { enableSculpture } from './sculpture.js';

const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const grid = document.querySelector('#project-grid');
const dialog = document.querySelector('.project-dialog');
const filters = Array.from(document.querySelectorAll('[data-filter]'));
const filterStatus = document.querySelector('#filter-status');

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

function createArt(project) {
  const art = element('div', `project-art art-${project.id}`);
  art.setAttribute('aria-hidden', 'true');
  if (project.previewSteps) {
    const preview = element('div', 'flow-preview');
    const header = element('div', 'preview-bar', project.name);
    const steps = element('ol', 'flow-steps');
    steps.append(...project.previewSteps.map(step => element('li', 'flow-step', step)));
    preview.append(header, steps);
    art.append(element('div', 'art-grid'), preview);
  } else {
    art.innerHTML = projectArt[project.id];
  }
  return art;
}

function createTags(stack) {
  return stack.map(technology => element('li', 'tag', technology));
}

function createCard(project) {
  const article = element('article', 'project-card');
  const preview = element('div', 'project-button');
  const content = element('div', 'project-content');
  const info = element('div', 'project-info');
  const title = element('h3', 'project-name', project.name);
  const arrow = element('span', 'project-arrow arrow-out', '↗');
  const tags = element('ul', 'tags');
  const trigger = element('button', 'project-hit');

  arrow.setAttribute('aria-hidden', 'true');
  tags.setAttribute('aria-label', 'Technologies');
  tags.append(...createTags(project.stack));
  info.append(
    element('p', 'project-category', project.label),
    title,
    arrow,
    element('p', 'project-description', project.description),
    tags,
  );

  trigger.type = 'button';
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-label', `View ${project.name} case study`);
  trigger.addEventListener('click', () => openProject(project));
  content.append(createArt(project), info, trigger);
  preview.append(content);

  const links = createProjectLinks(project);
  if (links.length) {
    const actions = element('div', 'project-actions');
    actions.append(...links);
    preview.append(actions);
  }

  article.append(preview);
  return article;
}

function projectLink(project, label, href, primary = false) {
  const link = element('a', `button ${primary ? 'button-primary' : 'button-outline'}`, label);
  const arrow = element('span', 'arrow arrow-out', '↗');
  arrow.setAttribute('aria-hidden', 'true');
  link.append(arrow);
  link.setAttribute('aria-label', `${label} — ${project.name}`);
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function createProjectLinks(project, demoLabel = 'Live') {
  const links = [];
  if (project.demo) links.push(projectLink(project, demoLabel, project.demo, true));
  if (project.repository) links.push(projectLink(project, 'GitHub', project.repository, !project.demo));
  return links;
}

function openProject(project) {
  dialog.querySelector('.dialog-art').replaceChildren(createArt(project));
  dialog.querySelector('#dialog-category').textContent = project.label;
  dialog.querySelector('#dialog-title').textContent = project.name;
  dialog.querySelector('#dialog-summary').textContent = project.summary;
  dialog.querySelector('#dialog-highlights').replaceChildren(...project.highlights.map(highlight => element('li', '', highlight)));
  dialog.querySelector('#dialog-tags').replaceChildren(...createTags(project.stack));

  dialog.querySelector('#dialog-actions').replaceChildren(...createProjectLinks(project, project.demoLabel));
  dialog.showModal();
  dialog.scrollTop = 0;
}

const cards = projects.map(project => ({ project, card: createCard(project) }));
grid.append(...cards.map(({ card }) => card));

function matchesFilter(project, filter) {
  if (filter === 'all') return true;
  if (filter === 'featured') return project.featured === true;
  return project.categories.includes(filter);
}

function filterProjects(selected, animate = false) {
  filters.forEach(button => button.setAttribute('aria-pressed', String(button === selected)));
  const visibleCards = cards.filter(({ project, card }) => {
    card.hidden = !matchesFilter(project, selected.dataset.filter);
    return !card.hidden;
  });
  const count = visibleCards.length;
  filterStatus.textContent = `Showing ${count} ${count === 1 ? 'project' : 'projects'}`;
  if (!animate || motionPreference.matches) return;
  visibleCards.forEach(({ card }, index) => card.animate(
    [{ opacity: .6, transform: 'translateY(7px)' }, { opacity: 1, transform: 'none' }],
    { duration: 250, delay: index * 28, easing: 'ease-out' },
  ));
}

filterProjects(filters.find(button => button.getAttribute('aria-pressed') === 'true'));
filters.forEach(button => button.addEventListener('click', () => {
  if (button.getAttribute('aria-pressed') !== 'true') filterProjects(button, true);
}));

let pressedBackdrop = false;
dialog.addEventListener('pointerdown', event => { pressedBackdrop = event.target === dialog; });
dialog.addEventListener('click', event => {
  if (pressedBackdrop && event.target === dialog) dialog.close();
  pressedBackdrop = false;
});

const navigation = Array.from(document.querySelectorAll('.navigation a'));
const navigationSections = navigation.map(link => document.querySelector(link.hash));

function markSection() {
  const headerBottom = document.querySelector('.site-header').getBoundingClientRect().bottom;
  const atBottom = scrollY > 0 && Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight;
  const current = atBottom
    ? navigationSections.at(-1)
    : navigationSections.findLast(section => section.getBoundingClientRect().top <= headerBottom + 66);
  navigation.forEach(link => {
    if (current && link.hash === `#${current.id}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

let navigationFrame = 0;
function queueSectionUpdate() {
  if (navigationFrame) return;
  navigationFrame = requestAnimationFrame(() => {
    markSection();
    navigationFrame = 0;
  });
}

window.addEventListener('scroll', queueSectionUpdate, { passive: true });
window.addEventListener('resize', queueSectionUpdate);
markSection();
enableSculpture(document.querySelector('.hero-stage'), motionPreference);
