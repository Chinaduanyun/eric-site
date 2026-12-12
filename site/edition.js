(() => {
  const find = (selector) => document.querySelector(selector);
  const cover = find('#print');
  const turn = find('#focus-mode');
  const label = turn.textContent;
  turn.hidden = false;
  turn.addEventListener('click', () => {
    if (!cover.querySelector('.reverse')) cover.append(find('#verso').content.cloneNode(true));
    const back = cover.classList.toggle('turned');
    turn.setAttribute('aria-pressed', String(back));
    turn.textContent = back ? `${turn.dataset.alt} ↙` : label;
  });

  // Only update transforms in response to an input or a layout change.
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const shots = [...document.querySelectorAll('.book,.research h3,.game .plate,.farewell img')];
  let pending = false;
  function paint() {
    pending = false;
    const rect = cover.getBoundingClientRect();
    const positions = shots.map((shot) => shot.getBoundingClientRect().top);
    const progress = reduced?.matches ? 0 : Math.max(0, Math.min(1, -rect.top / rect.height));
    cover.style.setProperty('--exit', progress);
    shots.forEach((shot, i) => {
      const arrival = reduced?.matches
        ? 0
        : Math.max(0, Math.min(1, (positions[i] / innerHeight - 0.57) / 0.43));
      shot.style.setProperty('--arrival', arrival);
    });
  }
  function schedule() {
    if (!pending && window.requestAnimationFrame) {
      pending = true;
      window.requestAnimationFrame(paint);
    }
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  document.addEventListener('toggle', schedule, true);
  reduced?.addEventListener?.('change', schedule);
  schedule();
  cover.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch' || reduced?.matches) return;
    const rect = cover.getBoundingClientRect();
    cover.style.setProperty('--dx', (event.clientX - rect.left) / rect.width - 0.5);
    cover.style.setProperty('--dy', (event.clientY - rect.top) / rect.height - 0.5);
  });
  cover.addEventListener('pointerleave', () => {
    cover.style.removeProperty('--dx');
    cover.style.removeProperty('--dy');
  });

  const copy = find('#copy');
  const mail = find('.send');
  const status = find('.farewell small');
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const address = mail.getAttribute('href').slice(7);
    try {
      await navigator.clipboard.writeText(address);
      status.textContent = copy.dataset.done;
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.setStart(mail.firstChild, 0);
      range.setEnd(mail.firstChild, address.length);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = copy.dataset.manual;
    }
  });
})();
