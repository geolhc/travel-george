// Anchors handle chapter navigation and history, including without scripting.
(() => {
  const header = document.querySelector('.journal-header');
  const chapterLinks = [...document.querySelectorAll('.chapter-map a')];
  const chapters = chapterLinks.map(link => document.getElementById(link.hash.slice(1)));
  let queued = false;

  function updateReadingPosition() {
    queued = false;
    const distance = document.documentElement.scrollHeight - innerHeight;
    header.style.setProperty('--read', distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0);
    // Use the reading position just below the sticky masthead at every viewport height.
    const line = header.getBoundingClientRect().bottom + 32;
    const active = chapters.findIndex(scene => {
      const bounds = scene.getBoundingClientRect();
      return bounds.top <= line && bounds.bottom >= line;
    });
    chapterLinks.forEach((link, i) => {
      if (i === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(updateReadingPosition);
  }
  addEventListener('scroll', schedule, {passive: true});
  addEventListener('resize', schedule);
  addEventListener('pageshow', schedule);
  document.addEventListener('toggle', schedule, true);
  function openLinkedDay() {
    const day = document.getElementById(location.hash.slice(1));
    if (day?.matches('details.day-plan')) day.open = true;
  }
  addEventListener('hashchange', openLinkedDay);
  openLinkedDay();

  for (const link of document.querySelectorAll('[data-enlarge]')) {
    if (!window.HTMLDialogElement?.prototype.showModal) break;
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const dialog = document.createElement('dialog');
      dialog.className = 'media-viewer';
      dialog.setAttribute('aria-label', link.getAttribute('aria-label'));
      const close = document.createElement('button');
      close.textContent = '關閉 ×';
      close.onclick = () => dialog.close();
      const image = link.querySelector('img').cloneNode();
      image.src = link.href;
      dialog.append(close, image, link.closest('figure').querySelector('figcaption').cloneNode(true));
      document.body.append(dialog);
      dialog.addEventListener('close', () => {
        dialog.remove();
        link.focus({preventScroll: true});
      }, {once: true});
      dialog.showModal();
    });
  }
})();

// The collection is readable before this enhancement initializes.
for (const collection of document.querySelectorAll('[data-selects]')) {
  const controls = collection.querySelector('[data-selects-controls]');
  const buttons = [...controls.querySelectorAll('[data-selects-filter]')];
  const region = controls.querySelector('[data-selects-region]');
  const count = controls.querySelector('[data-selects-count]');
  const empty = collection.querySelector('[data-selects-empty]');
  const cards = [...collection.querySelectorAll('[data-selects-tags]')];
  const all = buttons[0];
  let active = all;

  function showMatches(category) {
    active.setAttribute('aria-pressed', 'false');
    active = category;
    active.setAttribute('aria-pressed', 'true');
    const tag = active.dataset.selectsFilter;
    let matches = 0;
    for (const card of cards) {
      const matchesTag = tag === 'all' || card.dataset.selectsTags.split(' ').includes(tag);
      const matchesRegion = region.value === 'all' || card.dataset.selectsArea === region.value;
      card.hidden = !matchesTag || !matchesRegion;
      if (!card.hidden) matches++;
    }
    count.textContent = `顯示 ${matches} 項體驗`;
    empty.hidden = matches > 0;
  }

  for (const button of buttons) {
    button.addEventListener('click', () => showMatches(button));
  }
  region.addEventListener('change', () => showMatches(active));
  empty.querySelector('[data-selects-reset]').addEventListener('click', () => {
    region.value = 'all';
    showMatches(all);
    all.focus();
  });

  controls.hidden = false;
  showMatches(all);
}
