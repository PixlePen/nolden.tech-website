(() => {
  'use strict';

  const root = document.documentElement;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let motionDisabled = prefersReduced.matches;
  const motionButton = document.querySelector('.motion-toggle');
  const finePointer = window.matchMedia('(pointer:fine)').matches;

  function syncMotionUI() {
    root.classList.toggle('no-motion', motionDisabled);
    document.body.classList.toggle('custom-cursor', finePointer && !motionDisabled);
    if (motionButton) {
      motionButton.textContent = motionDisabled ? 'Animationen: Aus' : 'Animationen: An';
      motionButton.setAttribute('aria-pressed', String(motionDisabled));
    }
  }
  syncMotionUI();
  prefersReduced.addEventListener?.('change', e => {
    motionDisabled = e.matches;
    syncMotionUI();
  });
  motionButton?.addEventListener('click', () => {
    motionDisabled = !motionDisabled;
    syncMotionUI();
  });

  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    if (dot && !motionDisabled && finePointer) dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
  }, {passive:true});
  function cursorLoop() {
    if (ring && !motionDisabled && finePointer) {
      rx += (mx - rx) * .18; ry += (my - ry) * .18;
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
    }
    requestAnimationFrame(cursorLoop);
  }
  cursorLoop();

  const canvas = document.getElementById('matrix');
  const ctx = canvas?.getContext('2d');
  let drops = [];
  const chars = '01ITDNSLINUXPVEZABBIXMAILBACKUP';
  function resizeMatrix() {
    if (!canvas) return;
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.floor(innerWidth * scale);
    canvas.height = Math.floor(innerHeight * scale);
    canvas.style.width = `${innerWidth}px`;
    canvas.style.height = `${innerHeight}px`;
    ctx?.setTransform(scale, 0, 0, scale, 0, 0);
    drops = Array(Math.ceil(innerWidth / 18)).fill(0).map(() => Math.random() * innerHeight / 18);
  }
  resizeMatrix();
  addEventListener('resize', resizeMatrix, {passive:true});
  function matrixLoop() {
    if (ctx && canvas && !motionDisabled) {
      ctx.fillStyle = 'rgba(2,7,4,.12)';
      ctx.fillRect(0, 0, innerWidth, innerHeight);
      ctx.fillStyle = 'rgba(65,255,138,.42)';
      ctx.font = '14px monospace';
      drops.forEach((y, i) => {
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * 18, y * 18);
        if (y * 18 > innerHeight && Math.random() > .975) drops[i] = 0;
        drops[i] += .32;
      });
    }
    requestAnimationFrame(matrixLoop);
  }
  matrixLoop();

  const terminal = document.getElementById('typed-terminal');
  const terminalText = `$ init dennis.nolden\n> [2024-2026] Fachinformatiker Systemintegration\n> [2026] Abschluss: Systemintegration\n> Fokus: IT Operations · Support · Infrastruktur\n> Praxis: Proxmox · Linux · Netzwerk · Monitoring · Backup\n> Automatisierung: PowerShell · Bash · dokumentierte Abläufe\n\n> profile_status: praxisnah · strukturiert · lernbereit\n> ready_for: Infrastruktur · Operations · Automatisierung · Projekte`;
  function renderTerminal() {
    if (!terminal) return;
    if (motionDisabled) { terminal.textContent = terminalText; return; }
    terminal.textContent = '';
    let i = 0;
    const timer = setInterval(() => {
      if (motionDisabled) { terminal.textContent = terminalText; clearInterval(timer); return; }
      terminal.textContent = terminalText.slice(0, ++i);
      if (i >= terminalText.length) clearInterval(timer);
    }, 12);
  }
  renderTerminal();

  if ('IntersectionObserver' in window && !motionDisabled) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-animate');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:.12});
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
  }

  const esc = (s = '') => String(s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const stripHtml = (html = '') => {
    const t = document.createElement('template');
    t.innerHTML = html;
    return (t.content.textContent || '').replace(/\s+/g, ' ').trim();
  };
  const firstParagraph = (html = '') => {
    const t = document.createElement('template');
    t.innerHTML = html;
    return (t.content.querySelector('p')?.textContent || stripHtml(html)).replace(/\s+/g,' ').trim();
  };

  const guides = Array.isArray(window.NOLDEN_GUIDES) ? window.NOLDEN_GUIDES : [];
  const tools = Array.isArray(window.NOLDEN_TOOLS) ? window.NOLDEN_TOOLS : [];
  const certs = Array.isArray(window.NOLDEN_CERTS) ? window.NOLDEN_CERTS : [];
  const quiz = Array.isArray(window.NOLDEN_QUIZ) ? window.NOLDEN_QUIZ : [];
  const categoryLabel = {
    network:'Netzwerk', server:'Linux & Server', windows:'Windows', virtualization:'Virtualisierung',
    automation:'Automation', monitoring:'Monitoring', iot:'IoT', security:'Security', backup:'Backup'
  };

  const modal = document.getElementById('content-modal');
  const modalPanel = modal?.querySelector('.modal-panel');
  const modalTitle = document.getElementById('modal-title');
  const modalKicker = document.getElementById('modal-kicker');
  const modalBody = document.getElementById('modal-body');
  let lastFocused = null;

  function focusablesWithin(el) {
    return [...el.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')];
  }
  function openModal(title, kicker, html, meta = {}) {
    if (!modal || !modalTitle || !modalBody || !modalPanel) return;
    lastFocused = document.activeElement;
    modalTitle.textContent = title;
    if (modalKicker) modalKicker.textContent = kicker || 'Nolden.Tech';
    const reviewed = meta.reviewed || '04.10.2026';
    const metaHtml = `<div class="guide-meta"><span>Stand: ${esc(reviewed)}</span><span>Lern-/Praxisreferenz</span></div>`;
    const warning = `<div class="guide-warning"><strong>Vor produktivem Einsatz:</strong> Version, Pfade, Firewall, Rechte, Backups und Herstellerdokumentation prüfen. Befehle zuerst in einer Testumgebung oder mit ungefährlichen Prüfkommandos validieren.</div>`;
    modalBody.innerHTML = `${metaHtml}${warning}${html}`;
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => modalPanel.focus());
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocused instanceof HTMLElement) lastFocused.focus();
  }
  document.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
  addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Tab' && modal && !modal.hidden && modalPanel) {
      const items = focusablesWithin(modalPanel);
      if (!items.length) { e.preventDefault(); modalPanel.focus(); return; }
      const first = items[0], last = items.at(-1);
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  const guideFilters = document.getElementById('guide-filters');
  let activeGuideFilter = 'all';
  function renderGuideFilters() {
    if (!guideFilters) return;
    const cats = [...new Set(guides.map(g => g.category))].sort((a,b) => (categoryLabel[a] || a).localeCompare(categoryLabel[b] || b, 'de'));
    guideFilters.innerHTML = [`<button class="filter-chip active" type="button" data-guide-filter="all" aria-pressed="true">Alle</button>`, ...cats.map(c => `<button class="filter-chip" type="button" data-guide-filter="${esc(c)}" aria-pressed="false">${esc(categoryLabel[c] || c)}</button>`)].join('');
  }
  function renderGuides() {
    const grid = document.getElementById('guide-grid');
    if (!grid) return;
    const q = (document.getElementById('guide-search')?.value || '').toLowerCase().trim();
    const filtered = guides.filter(g => (activeGuideFilter === 'all' || g.category === activeGuideFilter) && (!q || `${g.title} ${g.id} ${g.category} ${stripHtml(g.content || '')}`.toLowerCase().includes(q)));
    grid.innerHTML = filtered.map(g => {
      const summary = g.summary || firstParagraph(g.content || '');
      return `<article class="resource-card guide-card-full"><span class="tag">${esc(categoryLabel[g.category] || g.category)}</span><h3>${esc(g.title)}</h3><p>${esc(summary.slice(0, 180))}${summary.length > 180 ? '…' : ''}</p><button class="open resource-open" type="button" data-open-guide="${esc(g.id)}">[ GUIDE ÖFFNEN ]</button></article>`;
    }).join('') || '<p class="muted">Keine Guides für diese Suche gefunden.</p>';
    const c = document.getElementById('guide-count');
    if (c) c.textContent = `${filtered.length}/${guides.length} Einträge`;
  }
  renderGuideFilters();
  guideFilters?.addEventListener('click', e => {
    const btn = e.target.closest('[data-guide-filter]');
    if (!btn) return;
    activeGuideFilter = btn.dataset.guideFilter || 'all';
    guideFilters.querySelectorAll('[data-guide-filter]').forEach(b => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    renderGuides();
  });
  document.getElementById('guide-search')?.addEventListener('input', renderGuides);
  document.getElementById('guide-grid')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-open-guide]');
    if (!btn) return;
    const guide = guides.find(g => g.id === btn.dataset.openGuide);
    if (guide) openModal(guide.title, `Wissensdatenbank · ${categoryLabel[guide.category] || guide.category}`, `<div class="guide-detail">${guide.content || '<p>Kein Inhalt vorhanden.</p>'}</div>`, guide);
  });
  renderGuides();

  function renderDownloadTools() {
    const toolGrid = document.getElementById('tool-grid');
    if (toolGrid) toolGrid.innerHTML = tools.map(t => `<a class="resource-card magnetic" href="${esc(t.url)}" target="_blank" rel="noopener noreferrer"><span class="tag">${esc(t.category)}</span><h3>${esc(t.name)}</h3><p>${esc(t.desc)}</p><span class="open">[ HERSTELLERSEITE ÖFFNEN ]</span></a>`).join('') || '<p class="muted">Keine Werkzeuge geladen.</p>';
    const tc = document.getElementById('tool-count');
    if (tc) tc.textContent = `${tools.length + 2} Einträge`;
  }

  function renderInteractiveTools() {
    const box = document.getElementById('interactive-tools');
    if (!box) return;
    box.innerHTML = `
      <div class="interactive-grid">
        <article class="interactive-tool-card">
          <span class="tag">Interaktiv</span><h3>Dual-Stack Subnetz-Rechner</h3>
          <p>Berechnet für IPv4 Netzwerk, Broadcast und nutzbaren Bereich; für IPv6 Präfixanfang und Präfixende. IPv6 besitzt keinen Broadcast.</p>
          <div class="tool-form subnet-form">
            <fieldset><legend>IP-Version</legend><label><input type="radio" name="ipvers" value="v4" checked> IPv4</label><label><input type="radio" name="ipvers" value="v6"> IPv6</label></fieldset>
            <label class="tool-field"><span>IP-Adresse</span><input type="text" id="ip-input" inputmode="text" autocomplete="off" placeholder="192.168.1.10"></label>
            <label class="tool-field"><span>CIDR</span><input type="number" id="mask-input" placeholder="24" min="0" max="32"></label>
            <button type="button" class="btn primary" id="run-subnet">[ BERECHNEN ]</button>
          </div>
          <div id="calc-results" class="tool-results" hidden aria-live="polite">
            <p>> NETWORK/PREFIX: <strong id="res-netid">---</strong></p>
            <p id="row-broadcast">> BROADCAST: <strong id="res-broadcast">---</strong></p>
            <p>> RANGE: <strong id="res-first">---</strong> – <strong id="res-last">---</strong></p>
            <p>> ADDRESSES: <strong id="res-hosts">---</strong></p>
          </div>
        </article>
        <article class="interactive-tool-card">
          <span class="tag">Interaktiv</span><h3>IT-Wissenstest</h3>
          <p>Fünf zufällige Fragen aus einem Pool zu Netzwerk, Security, Betriebssystemen und Systemintegration.</p>
          <button type="button" class="btn primary" id="start-quiz">[ QUIZ STARTEN ]</button>
          <div id="quiz-box" class="tool-results" hidden aria-live="polite"></div>
        </article>
      </div>`;
  }

  function ipToLong(ip) {
    const parts = ip.split('.').map(Number);
    if (parts.length !== 4 || parts.some(n => !Number.isInteger(n) || n < 0 || n > 255)) throw new Error('IPv4-Adresse ist ungültig.');
    return parts.reduce((acc, octet) => ((acc << 8) + octet) >>> 0, 0) >>> 0;
  }
  function longToIp(value) { return [24,16,8,0].map(shift => (value >>> shift) & 255).join('.'); }

  function parseIPv6(input) {
    let ip = input.trim().toLowerCase();
    if (!ip || ip.includes('%')) throw new Error('Bitte eine IPv6-Adresse ohne Zone-ID eingeben.');
    if ((ip.match(/::/g) || []).length > 1) throw new Error('IPv6-Adresse ist ungültig.');
    if (ip.includes('.')) {
      const lastColon = ip.lastIndexOf(':');
      if (lastColon < 0) throw new Error('IPv6-Adresse ist ungültig.');
      const v4 = ip.slice(lastColon + 1);
      const v4long = ipToLong(v4);
      ip = `${ip.slice(0, lastColon)}:${((v4long >>> 16) & 0xffff).toString(16)}:${(v4long & 0xffff).toString(16)}`;
    }
    let parts;
    if (ip.includes('::')) {
      const [leftRaw, rightRaw] = ip.split('::');
      const left = leftRaw ? leftRaw.split(':') : [];
      const right = rightRaw ? rightRaw.split(':') : [];
      const fill = 8 - left.length - right.length;
      if (fill < 1) throw new Error('IPv6-Adresse ist ungültig.');
      parts = [...left, ...Array(fill).fill('0'), ...right];
    } else {
      parts = ip.split(':');
      if (parts.length !== 8) throw new Error('IPv6-Adresse ist ungültig.');
    }
    if (parts.length !== 8 || parts.some(p => !/^[0-9a-f]{1,4}$/.test(p))) throw new Error('IPv6-Adresse ist ungültig.');
    return parts.reduce((acc, p) => (acc << 16n) | BigInt(parseInt(p, 16)), 0n);
  }
  function bigIntToIPv6(value) {
    const parts = [];
    for (let i = 7; i >= 0; i--) parts.push(Number((value >> BigInt(i * 16)) & 0xffffn).toString(16));
    let bestStart = -1, bestLen = 0, start = -1;
    for (let i = 0; i <= parts.length; i++) {
      if (i < parts.length && parts[i] === '0') { if (start === -1) start = i; }
      else if (start !== -1) {
        const len = i - start;
        if (len > bestLen) { bestStart = start; bestLen = len; }
        start = -1;
      }
    }
    if (bestLen >= 2) {
      const left = parts.slice(0, bestStart).join(':');
      const right = parts.slice(bestStart + bestLen).join(':');
      return `${left}::${right}` || '::';
    }
    return parts.join(':');
  }
  function addressCountLabel(bits) {
    if (bits <= 64) return `2^${bits} = ${(1n << BigInt(bits)).toLocaleString('de-DE')} Adressen`;
    return `2^${bits} Adressen (theoretischer Präfixraum)`;
  }
  function showCalcError(message) {
    const resultBox = document.getElementById('calc-results');
    if (!resultBox) return;
    resultBox.hidden = false;
    resultBox.innerHTML = `<p class="quiz-feedback"><strong>Eingabe prüfen:</strong> ${esc(message)}</p>`;
  }
  function restoreCalcResultMarkup() {
    const resultBox = document.getElementById('calc-results');
    if (!resultBox || document.getElementById('res-netid')) return;
    resultBox.innerHTML = `<p>> NETWORK/PREFIX: <strong id="res-netid">---</strong></p><p id="row-broadcast">> BROADCAST: <strong id="res-broadcast">---</strong></p><p>> RANGE: <strong id="res-first">---</strong> – <strong id="res-last">---</strong></p><p>> ADDRESSES: <strong id="res-hosts">---</strong></p>`;
  }
  function calculateSubnet() {
    restoreCalcResultMarkup();
    const isV4 = document.querySelector('input[name="ipvers"]:checked')?.value !== 'v6';
    const ipVal = document.getElementById('ip-input')?.value.trim();
    const cidrVal = Number(document.getElementById('mask-input')?.value);
    const resultBox = document.getElementById('calc-results');
    if (!ipVal || !Number.isInteger(cidrVal) || !resultBox) return showCalcError('Bitte IP-Adresse und CIDR vollständig eingeben.');
    try {
      if (isV4) {
        if (cidrVal < 0 || cidrVal > 32) throw new Error('IPv4-CIDR muss zwischen 0 und 32 liegen.');
        const maskLong = cidrVal === 0 ? 0 : (0xffffffff << (32 - cidrVal)) >>> 0;
        const netLong = (ipToLong(ipVal) & maskLong) >>> 0;
        const bcLong = (netLong | (~maskLong >>> 0)) >>> 0;
        const firstLong = cidrVal >= 31 ? netLong : (netLong + 1) >>> 0;
        const lastLong = cidrVal >= 31 ? bcLong : (bcLong - 1) >>> 0;
        const addresses = 2 ** (32 - cidrVal);
        const usable = cidrVal >= 31 ? addresses : Math.max(0, addresses - 2);
        document.getElementById('res-netid').textContent = `${longToIp(netLong)}/${cidrVal}`;
        document.getElementById('res-broadcast').textContent = longToIp(bcLong);
        document.getElementById('res-first').textContent = longToIp(firstLong);
        document.getElementById('res-last').textContent = longToIp(lastLong);
        document.getElementById('res-hosts').textContent = `${usable.toLocaleString('de-DE')} nutzbar / ${addresses.toLocaleString('de-DE')} gesamt`;
        document.getElementById('row-broadcast').hidden = false;
      } else {
        if (cidrVal < 0 || cidrVal > 128) throw new Error('IPv6-CIDR muss zwischen 0 und 128 liegen.');
        const value = parseIPv6(ipVal);
        const all = (1n << 128n) - 1n;
        const hostBits = 128 - cidrVal;
        const hostMask = hostBits === 0 ? 0n : (1n << BigInt(hostBits)) - 1n;
        const network = value & (all ^ hostMask);
        const end = network | hostMask;
        document.getElementById('res-netid').textContent = `${bigIntToIPv6(network)}/${cidrVal}`;
        document.getElementById('res-broadcast').textContent = 'nicht vorhanden';
        document.getElementById('res-first').textContent = bigIntToIPv6(network);
        document.getElementById('res-last').textContent = bigIntToIPv6(end);
        document.getElementById('res-hosts').textContent = addressCountLabel(hostBits);
        document.getElementById('row-broadcast').hidden = true;
      }
      resultBox.hidden = false;
    } catch (error) { showCalcError(error.message || 'Ungültige Eingabe.'); }
  }

  let quizSet = [], quizIndex = 0, quizScore = 0;
  function shuffled(input) {
    const a = [...input];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function startQuiz() {
    const box = document.getElementById('quiz-box'); if (!box) return;
    quizSet = shuffled(quiz).slice(0, 5); quizIndex = 0; quizScore = 0; box.hidden = false; renderQuizQuestion();
  }
  function renderQuizQuestion() {
    const box = document.getElementById('quiz-box'); if (!box) return;
    const q = quizSet[quizIndex];
    if (!q) {
      box.innerHTML = `<h4>[ QUIZ_ABGESCHLOSSEN ]</h4><p>Ergebnis: <strong>${quizScore}/${quizSet.length}</strong></p><button class="btn primary" type="button" id="restart-quiz">[ NEUSTART ]</button>`;
      return;
    }
    box.innerHTML = `<p class="quiz-progress">Frage ${quizIndex + 1}/${quizSet.length} · ${esc(q.difficulty || '')}</p><h4>${esc(q.question)}</h4><div class="quiz-options">${q.options.map(o => `<button type="button" data-answer="${esc(o)}">${esc(o)}</button>`).join('')}</div><p id="quiz-feedback" class="quiz-feedback"></p>`;
  }

  document.addEventListener('click', e => {
    if (e.target.id === 'run-subnet') calculateSubnet();
    if (e.target.id === 'start-quiz' || e.target.id === 'restart-quiz') startQuiz();
    const ans = e.target.closest('[data-answer]');
    if (ans) {
      const q = quizSet[quizIndex]; if (!q) return;
      const ok = ans.dataset.answer === q.correctAnswer;
      if (ok) quizScore++;
      document.querySelectorAll('[data-answer]').forEach(b => { b.disabled = true; if (b.dataset.answer === q.correctAnswer) b.classList.add('correct'); });
      if (!ok) ans.classList.add('wrong');
      const fb = document.getElementById('quiz-feedback');
      if (fb) fb.textContent = `${ok ? 'Richtig.' : 'Nicht ganz.'} ${q.feedback || ''}`;
      setTimeout(() => { quizIndex++; renderQuizQuestion(); }, motionDisabled ? 250 : 1200);
    }
  });
  document.addEventListener('change', e => {
    if (e.target.name === 'ipvers') {
      const isV4 = e.target.value === 'v4';
      const ip = document.getElementById('ip-input'), mask = document.getElementById('mask-input');
      if (ip) ip.placeholder = isV4 ? '192.168.1.10' : '2001:db8:1234::42';
      if (mask) { mask.placeholder = isV4 ? '24' : '64'; mask.max = isV4 ? 32 : 128; }
      const result = document.getElementById('calc-results'); if (result) result.hidden = true;
    }
  });

  renderDownloadTools();
  renderInteractiveTools();
  document.querySelectorAll('[data-tool-tab]').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('[data-tool-tab]').forEach(b => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    const showInteractive = btn.dataset.toolTab === 'interactive';
    const interactive = document.getElementById('interactive-tools');
    const downloads = document.getElementById('tool-grid');
    if (interactive) interactive.hidden = !showInteractive;
    if (downloads) downloads.hidden = showInteractive;
  }));

  const certGrid = document.getElementById('cert-grid');
  if (certGrid) certGrid.innerHTML = certs.map(c => c.url
    ? `<a class="resource-card magnetic" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer"><span class="tag">PDF Nachweis</span><h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p><span class="open">[ PDF ÖFFNEN ]</span></a>`
    : `<article class="resource-card"><span class="tag">Nachweis geschützt</span><h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p><span class="open">[ AUF ANFRAGE ]</span></article>`
  ).join('') || '<p class="muted">Keine Zertifikate geladen.</p>';
  const cc = document.getElementById('cert-count'); if (cc) cc.textContent = `${certs.length} Einträge`;

  if (finePointer) {
    document.addEventListener('mousemove', e => {
      if (motionDisabled) return;
      const el = e.target.closest('.magnetic');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .05}px,${(e.clientY - r.top - r.height / 2) * .05}px)`;
    });
    document.addEventListener('mouseout', e => {
      const el = e.target.closest?.('.magnetic');
      if (el && !el.contains(e.relatedTarget)) el.style.transform = '';
    });
  }

  function openHashAccordion() {
    const id = location.hash.slice(1); if (!id) return;
    const el = document.getElementById(id);
    if (el?.tagName === 'DETAILS') el.open = true;
  }
  addEventListener('hashchange', openHashAccordion);
  openHashAccordion();
})();
