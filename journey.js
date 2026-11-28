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
    const line = innerHeight * .45;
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
