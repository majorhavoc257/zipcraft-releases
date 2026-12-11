'use strict';
// Fills in the newest installer link, its version and size, and the changelog.
// Releases come from GitHub (cached by the server at /api/releases). A release's
// notes are the "- " bullet lines of its description; releases without bullets
// use the bundled changelog.json, which also covers versions from before the
// public releases page.
(function () {
  const RELEASES_PAGE = 'https://github.com/majorhavoc257/zipcraft-releases/releases';
  const box = document.getElementById('releases');
  document.getElementById('year').textContent = new Date().getFullYear();

  function el(tag, attrs, text) {
    const n = document.createElement(tag);
    for (const k in attrs || {}) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    return n;
  }

  const fmtSize = (b) => (b >= 1048576 ? `${Math.round(b / 1048576)} MB` : `${Math.round(b / 1024)} KB`);
  const fmtDate = (iso) => new Date(iso.length === 10 ? `${iso}T12:00:00` : iso)
    .toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  const cmpVer = (a, b) => {
    const pa = a.split('.').map(Number), pb = b.split('.').map(Number);
    for (let i = 0; i < 3; i++) if ((pa[i] || 0) !== (pb[i] || 0)) return (pb[i] || 0) - (pa[i] || 0);
    return 0;
  };

  function bullets(body) {
    return (body || '').split(/\r?\n/)
      .map((l) => l.trim().match(/^[-*]\s+(.*)$/))
      .filter(Boolean)
      .map((m) => m[1].replace(/\*\*/g, ''));
  }

  function getJson(url) {
    return fetch(url, { headers: { Accept: 'application/json' } }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
  }

  function showError() {
    const p = el('p', { class: 'muted' });
    p.append('Couldn\'t load the release list right now. See all versions on the ');
    p.appendChild(el('a', { href: RELEASES_PAGE }, 'releases page'));
    p.append('.');
    box.replaceChildren(p);
  }

  function render(entries) {
    box.replaceChildren();
    entries.forEach((e, i) => {
      const card = el('article', { class: 'release' });
      const head = el('header');
      head.appendChild(el('h3', null, `Version ${e.version}`));
      head.appendChild(el('time', { datetime: e.date }, fmtDate(e.date)));
      if (i === 0) head.appendChild(el('span', { class: 'tag' }, 'Latest'));
      card.appendChild(head);
      if (e.items.length) {
        const ul = el('ul');
        e.items.forEach((t) => ul.appendChild(el('li', null, t)));
        card.appendChild(ul);
      }
      box.appendChild(card);
    });
  }

  Promise.all([
    getJson('/api/releases').catch(() => []),
    getJson('/changelog.json').catch(() => []),
  ]).then(([releases, changelog]) => {
    releases = (Array.isArray(releases) ? releases : []).filter((r) => !r.draft && !r.prerelease);
    changelog = Array.isArray(changelog) ? changelog : [];
    const notes = new Map(changelog.map((c) => [c.version, c]));

    const latest = releases[0];
    if (latest) {
      const exe = latest.assets.find((a) => /\.exe$/i.test(a.name));
      if (exe) {
        document.querySelectorAll('.download-link').forEach((a) => { a.href = exe.browser_download_url; });
        document.querySelectorAll('.file-name').forEach((a) => { a.textContent = exe.name; });
        document.querySelectorAll('.size').forEach((s) => { s.textContent = `(${fmtSize(exe.size)})`; });
      }
      document.querySelectorAll('.version-label').forEach((s) => { s.textContent = `Version ${latest.tag_name.replace(/^v/, '')}`; });
    }

    const byVersion = new Map();
    for (const r of releases) {
      const v = r.tag_name.replace(/^v/, '');
      const items = bullets(r.body);
      byVersion.set(v, { version: v, date: r.published_at, items: items.length ? items : (notes.get(v) || { items: [] }).items });
    }
    for (const c of changelog) if (!byVersion.has(c.version)) byVersion.set(c.version, { version: c.version, date: c.date, items: c.items });

    const entries = [...byVersion.values()].sort((a, b) => cmpVer(a.version, b.version));
    entries.length ? render(entries) : showError();
  });
})();
