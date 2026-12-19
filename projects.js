// Projekte: Galerie-Umschaltung und Lightbox
(() => {
  const lightbox = document.getElementById('project-lightbox');
  const lbImg = lightbox?.querySelector('img');
  const lbCap = lightbox?.querySelector('figcaption');
  let lastFocus = null;

  document.querySelectorAll('.pa-gallery').forEach(gallery => {
    const main = gallery.querySelector('.pa-main img');
    const caption = gallery.querySelector('.pa-caption');
    gallery.querySelectorAll('.pa-thumbs button').forEach(btn => {
      btn.addEventListener('click', () => {
        gallery.querySelectorAll('.pa-thumbs button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        main.src = btn.dataset.full;
        main.alt = btn.dataset.caption || '';
        if (caption) caption.textContent = btn.dataset.caption || '';
      });
    });
    gallery.querySelector('[data-lightbox]')?.addEventListener('click', () => {
      if (!lightbox) return;
      lastFocus = document.activeElement;
      lbImg.src = main.src;
      lbImg.alt = main.alt;
      lbCap.textContent = caption ? caption.textContent : '';
      lightbox.hidden = false;
      document.body.classList.add('modal-open');
      lightbox.querySelector('[data-close-lightbox]').focus();
    });
  });

  const close = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove('modal-open');
    lastFocus?.focus();
  };
  lightbox?.addEventListener('click', e => { if (e.target === lightbox || e.target.closest('[data-close-lightbox]')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  // Beim Öffnen: Projekt in den Blick holen (andere schließen sich automatisch)
  document.querySelectorAll('.project-acc').forEach(acc => {
    acc.addEventListener('toggle', () => {
      if (!acc.open) return;
      const top = acc.getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.6) {
        acc.scrollIntoView({ behavior: document.body.classList.contains('no-motion') ? 'auto' : 'smooth', block: 'start' });
      }
    });
  });

  // Direktlink (#projekt-neacon usw.) öffnet das passende Projekt
  const openFromHash = () => {
    const el = location.hash && document.querySelector(location.hash);
    if (el && el.classList.contains('project-acc')) { el.open = true; el.scrollIntoView({ block: 'start' }); }
  };
  openFromHash();
  window.addEventListener('hashchange', openFromHash);
})();
