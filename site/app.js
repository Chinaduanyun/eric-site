const tracker = document.currentScript.dataset.tracker;
if (tracker && location.protocol !== 'file:') fetch(tracker).catch(() => {});

const select = (selector) => document.querySelector(selector);
const toggle = select('#toggle');
function menu(open) {
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', () => menu(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', (event) => {
  if (!toggle.contains(event.target)) menu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    menu(false);
    toggle.focus();
  }
});
document.documentElement.classList.add('interactive');
const locale = select('#locale');
function syncAnchor() {
  locale.hash = location.hash;
}
syncAnchor();
window.addEventListener('hashchange', syncAnchor);

const dialog = select('dialog');
const frame = select('#frame');
const previous = select('#prev');
const next = select('#next');
const plates = [...document.querySelectorAll('[data-series]')];
let series, index, title, current;
function openWork(position) {
  current = position % plates.length;
  const plate = plates[current];
  series = plate.dataset.series.split(' ');
  title = plate.querySelector('img').alt;
  previous.hidden = next.hidden = series.length === 1;
  dialog.dataset.work = current + 1;
  select('.spread aside').replaceChildren(select(`#chapter-${current + 1}`).content.cloneNode(true));
  show(0);
  if (!dialog.open) dialog.showModal();
  else select('#close').focus({ preventScroll: true });
  dialog.scrollTop = 0;
}
select('#next-work').onclick = () => openWork(current + 1);
function show(position) {
  index = (position + series.length) % series.length;
  const image = new Image();
  const caption = document.querySelector(`[data-material="${series[index]}"]`)?.dataset.caption;
  image.alt = caption || `${select('.spread h2').textContent} — ${index + 1}`;
  select('#caption').textContent = caption || (index === 0 ? title : image.alt);
  image.src = `media/${series[index]}.webp`;
  image.addEventListener('click', () => image.classList.toggle('full'));
  frame.replaceChildren(image);
  frame.scrollTop = frame.scrollLeft = 0;
  select('output').textContent = `${index + 1} / ${series.length}`;
}
if (dialog.showModal) {
  plates.forEach((plate, position) => {
    plate.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openWork(position);
    });
  });
}
previous.onclick = () => show(index - 1);
next.onclick = () => show(index + 1);
select('#close').onclick = () => dialog.close();
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') show(index - 1);
  if (event.key === 'ArrowRight') show(index + 1);
});
