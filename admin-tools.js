// Zusätzliche Admin-Werkzeuge – laufen vollständig lokal im Browser
(() => {
  const grid = document.querySelector('#interactive-tools .interactive-grid');
  if (!grid) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  grid.insertAdjacentHTML('beforeend', `
    <article class="interactive-tool-card" id="tool-password">
      <span class="tag">Interaktiv</span><h3>Passwort-Generator</h3>
      <p>Erzeugt starke Passwörter mit dem Zufallsgenerator des Browsers und zeigt die Entropie. Nichts verlässt dein Gerät.</p>
      <div class="tool-form">
        <label class="tool-field"><span>Länge: <b id="pw-len-out">20</b></span><input type="range" id="pw-len" min="8" max="64" value="20"></label>
        <div class="at-checks">
          <label><input type="checkbox" id="pw-upper" checked> A–Z</label>
          <label><input type="checkbox" id="pw-lower" checked> a–z</label>
          <label><input type="checkbox" id="pw-digit" checked> 0–9</label>
          <label><input type="checkbox" id="pw-symbol" checked> !#%…</label>
          <label><input type="checkbox" id="pw-ambig" checked> ohne I l 1 O 0</label>
        </div>
        <button type="button" class="btn primary" id="pw-run">[ ERZEUGEN ]</button>
      </div>
      <div class="tool-results" id="pw-out" hidden aria-live="polite">
        <div class="at-copyrow"><code id="pw-value"></code><button type="button" class="filter-chip" id="pw-copy">Kopieren</button></div>
        <p>> ENTROPIE: <strong id="pw-entropy">---</strong></p>
        <div class="at-meter"><span id="pw-meter"></span></div>
      </div>
    </article>

    <article class="interactive-tool-card" id="tool-chmod">
      <span class="tag">Interaktiv</span><h3>chmod-Rechner</h3>
      <p>Linux-Dateirechte in beide Richtungen: Häkchen setzen oder Oktalwert eingeben – inklusive SUID, SGID und Sticky-Bit.</p>
      <div class="at-chmod">
        <table>
          <thead><tr><th></th><th>Lesen</th><th>Schreiben</th><th>Ausführen</th></tr></thead>
          <tbody>
            ${['Besitzer', 'Gruppe', 'Andere'].map((who, i) => `<tr><th>${who}</th>${[4, 2, 1].map(b => `<td><input type="checkbox" data-who="${i}" data-bit="${b}" aria-label="${who} ${b === 4 ? 'lesen' : b === 2 ? 'schreiben' : 'ausführen'}"></td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
        <div class="at-checks">
          <label><input type="checkbox" data-special="4"> SUID</label>
          <label><input type="checkbox" data-special="2"> SGID</label>
          <label><input type="checkbox" data-special="1"> Sticky</label>
        </div>
      </div>
      <div class="tool-form"><label class="tool-field"><span>Oktal</span><input type="text" id="chmod-octal" value="755" maxlength="4" inputmode="numeric" autocomplete="off"></label></div>
      <div class="tool-results" aria-live="polite">
        <p>> BEFEHL: <strong id="chmod-cmd">chmod 755 datei</strong></p>
        <p>> SYMBOLISCH: <strong id="chmod-sym">-rwxr-xr-x</strong></p>
        <p>> ALTERNATIV: <strong id="chmod-ugo">u=rwx,g=rx,o=rx</strong></p>
        <p class="quiz-feedback" id="chmod-hint" hidden></p>
      </div>
    </article>

    <article class="interactive-tool-card" id="tool-cron">
      <span class="tag">Interaktiv</span><h3>Cron-Übersetzer</h3>
      <p>Übersetzt einen Cron-Ausdruck in Klartext und zeigt die nächsten fünf Ausführungen in deiner lokalen Zeit.</p>
      <div class="at-presets">
        <button type="button" class="filter-chip" data-cron="*/15 * * * *">alle 15 Min.</button>
        <button type="button" class="filter-chip" data-cron="0 2 * * *">täglich 02:00</button>
        <button type="button" class="filter-chip" data-cron="30 3 * * 0">So 03:30</button>
        <button type="button" class="filter-chip" data-cron="0 8-18 * * 1-5">Mo–Fr stündlich</button>
      </div>
      <div class="tool-form">
        <label class="tool-field at-grow"><span>Minute Stunde Tag Monat Wochentag</span><input type="text" id="cron-input" value="0 2 * * *" autocomplete="off" spellcheck="false"></label>
        <button type="button" class="btn primary" id="cron-run">[ ÜBERSETZEN ]</button>
      </div>
      <div class="tool-results" id="cron-out" hidden aria-live="polite"></div>
    </article>

    <article class="interactive-tool-card" id="tool-sla">
      <span class="tag">Interaktiv</span><h3>Verfügbarkeits-Rechner</h3>
      <p>Wie viel Ausfall erlaubt ein SLA wirklich? Rechnet eine Verfügbarkeit in Prozent in erlaubte Ausfallzeit um.</p>
      <div class="at-presets">
        ${['99', '99.5', '99.9', '99.95', '99.99'].map(v => `<button type="button" class="filter-chip" data-sla="${v}">${v.replace('.', ',')} %</button>`).join('')}
      </div>
      <div class="tool-form">
        <label class="tool-field"><span>Verfügbarkeit in %</span><input type="text" id="sla-input" value="99,9" inputmode="decimal" autocomplete="off"></label>
        <button type="button" class="btn primary" id="sla-run">[ BERECHNEN ]</button>
      </div>
      <div class="tool-results" id="sla-out" hidden aria-live="polite"></div>
    </article>`);

  const count = document.getElementById('tool-count');
  if (count) { const n = parseInt(count.textContent, 10); if (!isNaN(n)) count.textContent = `${n + 4} Einträge`; }

  /* ---------- Passwort-Generator ---------- */
  const sets = { upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', lower: 'abcdefghijklmnopqrstuvwxyz', digit: '0123456789', symbol: '!#$%&*+-=?@^_~.:;' };
  const randInt = max => { const buf = new Uint32Array(1); const lim = Math.floor(0x100000000 / max) * max; let x; do { crypto.getRandomValues(buf); x = buf[0]; } while (x >= lim); return x % max; };
  const lenIn = document.getElementById('pw-len');
  lenIn.addEventListener('input', () => { document.getElementById('pw-len-out').textContent = lenIn.value; });
  function makePassword() {
    const ambig = document.getElementById('pw-ambig').checked;
    const active = Object.keys(sets).filter(k => document.getElementById('pw-' + k).checked)
      .map(k => ambig ? [...sets[k]].filter(c => !'Il1O0o'.includes(c)).join('') : sets[k]);
    const out = document.getElementById('pw-out'); out.hidden = false;
    if (!active.length) { document.getElementById('pw-value').textContent = 'Bitte mindestens eine Zeichengruppe wählen.'; return; }
    const len = +lenIn.value, pool = active.join('');
    let chars;
    do { chars = Array.from({ length: len }, () => pool[randInt(pool.length)]); }
    while (!active.every(set => chars.some(c => set.includes(c)))); // jede gewählte Gruppe mindestens einmal
    document.getElementById('pw-value').textContent = chars.join('');
    const bits = Math.round(len * Math.log2(pool.length));
    const rating = bits < 60 ? 'schwach' : bits < 80 ? 'solide' : bits < 110 ? 'stark' : 'sehr stark';
    document.getElementById('pw-entropy').textContent = `≈ ${bits} Bit · ${rating}`;
    const m = document.getElementById('pw-meter');
    m.style.width = Math.min(100, bits / 1.3) + '%';
    m.dataset.level = bits < 60 ? 'low' : bits < 80 ? 'mid' : 'high';
  }
  document.getElementById('pw-run').addEventListener('click', makePassword);
  document.getElementById('pw-copy').addEventListener('click', async e => {
    const v = document.getElementById('pw-value').textContent;
    try { await navigator.clipboard.writeText(v); e.target.textContent = 'Kopiert ✓'; } catch { e.target.textContent = 'Bitte manuell kopieren'; }
    setTimeout(() => { e.target.textContent = 'Kopieren'; }, 1600);
  });

  /* ---------- chmod ---------- */
  const chmodBox = document.getElementById('tool-chmod');
  const octIn = document.getElementById('chmod-octal');
  function chmodFromBoxes() {
    const perm = [0, 0, 0];
    chmodBox.querySelectorAll('[data-who]').forEach(cb => { if (cb.checked) perm[cb.dataset.who] += +cb.dataset.bit; });
    let special = 0; chmodBox.querySelectorAll('[data-special]').forEach(cb => { if (cb.checked) special += +cb.dataset.special; });
    return { special, perm };
  }
  function renderChmod({ special, perm }, fromOctal) {
    const oct = (special ? String(special) : '') + perm.join('');
    if (!fromOctal) octIn.value = oct;
    chmodBox.querySelectorAll('[data-who]').forEach(cb => { cb.checked = (perm[cb.dataset.who] & cb.dataset.bit) > 0; });
    chmodBox.querySelectorAll('[data-special]').forEach(cb => { cb.checked = (special & cb.dataset.special) > 0; });
    const sym = perm.map((p, i) => {
      let r = (p & 4 ? 'r' : '-') + (p & 2 ? 'w' : '-');
      const x = p & 1, sp = [special & 4, special & 2, special & 1][i];
      r += sp ? (i === 2 ? (x ? 't' : 'T') : (x ? 's' : 'S')) : (x ? 'x' : '-');
      return r;
    }).join('');
    document.getElementById('chmod-cmd').textContent = `chmod ${oct} datei`;
    document.getElementById('chmod-sym').textContent = '-' + sym;
    document.getElementById('chmod-ugo').textContent = ['u', 'g', 'o'].map((w, i) => `${w}=${(perm[i] & 4 ? 'r' : '') + (perm[i] & 2 ? 'w' : '') + (perm[i] & 1 ? 'x' : '')}`).join(',');
    const hint = document.getElementById('chmod-hint');
    const warn = perm[2] & 2 ? 'Achtung: „Andere“ dürfen schreiben – das ist selten gewollt.' : (special & 4 ? 'Hinweis: SUID führt mit den Rechten des Besitzers aus – sparsam einsetzen.' : '');
    hint.hidden = !warn; hint.textContent = warn;
  }
  chmodBox.addEventListener('change', e => { if (e.target.matches('input[type=checkbox]')) renderChmod(chmodFromBoxes(), false); });
  octIn.addEventListener('input', () => {
    const v = octIn.value.trim();
    if (!/^[0-7]{3,4}$/.test(v)) return;
    const d = v.padStart(4, '0').split('').map(Number);
    renderChmod({ special: d[0], perm: d.slice(1) }, true);
  });
  renderChmod({ special: 0, perm: [7, 5, 5] }, false);

  /* ---------- Cron ---------- */
  const DOW = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const MON = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
  const names = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12, sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };
  const macros = { '@yearly': '0 0 1 1 *', '@annually': '0 0 1 1 *', '@monthly': '0 0 1 * *', '@weekly': '0 0 * * 0', '@daily': '0 0 * * *', '@midnight': '0 0 * * *', '@hourly': '0 * * * *' };
  function parseField(str, min, max, label) {
    const vals = new Set();
    for (const part of str.toLowerCase().split(',')) {
      const m = part.match(/^(\*|[a-z0-9]+(?:-[a-z0-9]+)?)(?:\/(\d+))?$/);
      if (!m) throw new Error(`${label}: „${part}“ ist ungültig.`);
      const num = t => { const n = t in names ? names[t] : Number(t); if (!Number.isInteger(n)) throw new Error(`${label}: „${t}“ ist ungültig.`); return n; };
      let lo = min, hi = max;
      if (m[1] !== '*') { const [a, b] = m[1].split('-'); lo = num(a); hi = b !== undefined ? num(b) : (m[2] ? max : lo); }
      const step = m[2] ? Number(m[2]) : 1;
      if (label === 'Wochentag' && hi === 7) hi = 7;
      if (lo < min || hi > (label === 'Wochentag' ? 7 : max) || lo > hi || step < 1) throw new Error(`${label}: Wert außerhalb von ${min}–${max}.`);
      for (let v = lo; v <= hi; v += step) vals.add(label === 'Wochentag' && v === 7 ? 0 : v);
    }
    return { vals, all: str === '*' };
  }
  const listText = (arr, fmt = v => v) => {
    const s = [...arr].sort((a, b) => a - b);
    // zusammenhängende Bereiche kürzen
    const out = []; let i = 0;
    while (i < s.length) { let j = i; while (j + 1 < s.length && s[j + 1] === s[j] + 1) j++; out.push(j - i >= 2 ? `${fmt(s[i])}–${fmt(s[j])}` : s.slice(i, j + 1).map(fmt).join(', ')); i = j + 1; }
    return out.join(', ');
  };
  function describe(f, raw) {
    const [mi, h, dom, mon, dow] = f, pad = n => String(n).padStart(2, '0');
    let time;
    const step = raw[0].match(/^\*\/(\d+)$/);
    if (mi.vals.size === 1 && h.vals.size === 1) time = `um ${pad([...h.vals][0])}:${pad([...mi.vals][0])} Uhr`;
    else if (mi.all && h.all) time = 'jede Minute';
    else if (step && h.all) time = `alle ${step[1]} Minuten`;
    else if (mi.vals.size === 1 && h.all) time = `stündlich zur Minute ${[...mi.vals][0]}`;
    else if (mi.vals.size === 1) time = `jeweils zur Minute ${[...mi.vals][0]} in den Stunden ${listText(h.vals)}`;
    else time = `zu den Minuten ${listText(mi.vals)}${h.all ? ' jeder Stunde' : ` in den Stunden ${listText(h.vals)}`}`;
    const parts = [time];
    if (!dow.all && !dom.all) parts.push(`am ${listText(dom.vals, v => v + '.')} des Monats oder an ${listText(dow.vals, v => DOW[v])}`);
    else if (!dow.all) parts.push(`an ${listText(dow.vals, v => DOW[v])}`);
    else if (!dom.all) parts.push(`am ${listText(dom.vals, v => v + '.')} des Monats`);
    else parts.push('an jedem Tag');
    if (!mon.all) parts.push(`im ${listText(mon.vals, v => MON[v - 1])}`);
    return parts.join(', ');
  }
  function nextRuns(f, n) {
    const [mi, h, dom, mon, dow] = f, runs = [];
    const d = new Date(); d.setSeconds(0, 0); d.setMinutes(d.getMinutes() + 1);
    const dayOk = x => (dom.all || dow.all) ? (dom.vals.has(x.getDate()) && dow.vals.has(x.getDay())) : (dom.vals.has(x.getDate()) || dow.vals.has(x.getDay()));
    for (let guard = 0; runs.length < n && guard < 200000; guard++) {
      if (!mon.vals.has(d.getMonth() + 1)) { d.setMonth(d.getMonth() + 1, 1); d.setHours(0, 0, 0, 0); continue; }
      if (!dayOk(d)) { d.setDate(d.getDate() + 1); d.setHours(0, 0, 0, 0); continue; }
      if (!h.vals.has(d.getHours())) { d.setHours(d.getHours() + 1, 0, 0, 0); continue; }
      if (!mi.vals.has(d.getMinutes())) { d.setMinutes(d.getMinutes() + 1); continue; }
      runs.push(new Date(d)); d.setMinutes(d.getMinutes() + 1);
    }
    return runs;
  }
  function runCron() {
    const out = document.getElementById('cron-out'); out.hidden = false;
    let raw = document.getElementById('cron-input').value.trim().replace(/\s+/g, ' ');
    try {
      if (raw === '@reboot') { out.innerHTML = '<p>> BEDEUTUNG: <strong>einmal bei jedem Systemstart</strong></p>'; return; }
      if (macros[raw.toLowerCase()]) raw = macros[raw.toLowerCase()];
      const fields = raw.split(' ');
      if (fields.length !== 5) throw new Error('Ein Cron-Ausdruck hat genau fünf Felder: Minute Stunde Tag Monat Wochentag.');
      const f = [parseField(fields[0], 0, 59, 'Minute'), parseField(fields[1], 0, 23, 'Stunde'), parseField(fields[2], 1, 31, 'Tag'), parseField(fields[3], 1, 12, 'Monat'), parseField(fields[4], 0, 6, 'Wochentag')];
      const runs = nextRuns(f, 5);
      const fmt = new Intl.DateTimeFormat('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
      out.innerHTML = `<p>> BEDEUTUNG: <strong>${esc(describe(f, fields))}</strong></p>
        <p>> NÄCHSTE LÄUFE:</p><ol class="at-runs">${runs.map(r => `<li>${esc(fmt.format(r))}</li>`).join('') || '<li>Kein Termin gefunden – Ausdruck prüfen (z. B. 31. Februar).</li>'}</ol>`;
    } catch (err) { out.innerHTML = `<p class="quiz-feedback"><strong>Eingabe prüfen:</strong> ${esc(err.message)}</p>`; }
  }
  document.getElementById('cron-run').addEventListener('click', runCron);
  document.getElementById('cron-input').addEventListener('keydown', e => { if (e.key === 'Enter') runCron(); });
  document.querySelectorAll('[data-cron]').forEach(b => b.addEventListener('click', () => { document.getElementById('cron-input').value = b.dataset.cron; runCron(); }));

  /* ---------- Verfügbarkeit ---------- */
  function duration(sec) {
    if (sec < 60) return `${sec.toFixed(sec < 10 ? 1 : 0).replace('.', ',')} Sek.`;
    const d = Math.floor(sec / 86400), h = Math.floor(sec % 86400 / 3600), m = Math.floor(sec % 3600 / 60), s = Math.round(sec % 60);
    return [d && `${d} T`, h && `${h} Std`, m && `${m} Min`, s && !d && `${s} Sek`].filter(Boolean).join(' ');
  }
  function runSla() {
    const out = document.getElementById('sla-out'); out.hidden = false;
    const v = parseFloat(document.getElementById('sla-input').value.replace(',', '.'));
    if (!(v > 0 && v < 100)) { out.innerHTML = '<p class="quiz-feedback"><strong>Eingabe prüfen:</strong> Bitte einen Wert zwischen 0 und 100 eingeben, z. B. 99,9.</p>'; return; }
    const down = 1 - v / 100;
    const rows = [['Tag', 86400], ['Woche', 604800], ['Monat (Ø)', 2629746], ['Jahr', 31556952]];
    out.innerHTML = `<p>> ERLAUBTE AUSFALLZEIT BEI <strong>${String(v).replace('.', ',')} %</strong></p>` +
      rows.map(([l, s]) => `<p>${l}: <strong>${duration(s * down)}</strong></p>`).join('') +
      `<p class="quiz-progress">Faustregel: Jede weitere „9“ teilt die erlaubte Ausfallzeit durch zehn.</p>`;
  }
  document.getElementById('sla-run').addEventListener('click', runSla);
  document.getElementById('sla-input').addEventListener('keydown', e => { if (e.key === 'Enter') runSla(); });
  document.querySelectorAll('[data-sla]').forEach(b => b.addEventListener('click', () => { document.getElementById('sla-input').value = b.dataset.sla.replace('.', ','); runSla(); }));
})();
