(() => {
  const en = document.documentElement.lang === 'en';
  const t = (zh, english) => (en ? english : zh);
  const find = (selector) => document.querySelector(selector);

  const work = find('#vibe-coding');
  const folio = find('#folio');
  const button = find('#index-mode');
  const proof = find('#proof');
  const indexLabel = button.textContent;
  button.hidden = false;
  function switchView(indexed) {
    work.classList.toggle('index-view', indexed);
    folio.hidden = !indexed;
    button.setAttribute('aria-pressed', String(indexed));
    button.textContent = indexed ? t('回到画册　↙', 'Back to gallery　↙') : indexLabel;
    proof.replaceChildren();
  }
  button.addEventListener('click', () => switchView(folio.hidden));
  function revealCase(hash) {
    if (!/^#case-[1-6]$/.test(hash)) return;
    switchView(false);
    const target = find(hash);
    if (target.tagName === 'DETAILS') target.open = true;
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
  for (const link of folio.querySelectorAll('a')) {
    function preview() {
      if (window.matchMedia?.('(max-width:800px)').matches) return;
      const source = find(link.hash).querySelector('img');
      const thumbnail = source.cloneNode();
      thumbnail.loading = 'eager';
      proof.replaceChildren(thumbnail);
      proof.style.top = `${link.offsetTop + link.offsetHeight / 2}px`;
    }
    link.addEventListener('mouseenter', preview);
    link.addEventListener('focus', preview);
    link.addEventListener('click', (event) => {
      if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) revealCase(link.hash);
    });
  }
  window.addEventListener('hashchange', () => revealCase(location.hash));
  revealCase(location.hash);

  const lenses = find('.lenses');
  const options = lenses.querySelectorAll('button');
  const notes = document.querySelectorAll('.lens-note');
  const plate = find('.research .plate');
  const materials = plate.dataset.series.split(' ');
  function choose(index) {
    options.forEach((option, i) => option.setAttribute('aria-pressed', String(i === index)));
    notes.forEach((note, i) => (note.hidden = i !== index));
    plate.dataset.series = materials.slice(index).concat(materials.slice(0, index)).join(' ');
    plate.href = `media/${materials[index]}.webp`;
    const preview = plate.querySelector('img');
    preview.src = plate.href;
    preview.alt = options[index].dataset.caption;
  }
  lenses.hidden = false;
  options.forEach((option, i) => {
    option.dataset.material = materials[i];
    option.addEventListener('click', () => choose(i));
  });
  choose(0);
})();
