/* =========================================================
   Dinuka Prabhath — Portfolio · main.js
   ========================================================= */
const GH = 'https://github.com/DinukaPrabhath';
const IMG = '/assets/img';

const PROJECTS = [
  {
    id: 'sprpta', title: 'SPRPTA Complaint System', accent: '#e11d48', cats: ['web', 'ai'],
    period: 'Nov 2026 — Present', type: 'Team project · 5 devs', url: 'SPRPTA · staff portal (local build)',
    tagline: 'AI-assisted complaint & recommendation management for the Southern Provincial Road Passenger Transport Authority.',
    points: [
      'Registers, routes, tracks and resolves public-transport complaints across <b>office staff, area directors, the chairman, admins and complainants</b>.',
      'Built the <b>complainant portal</b> — a “My activity” page with complaints &amp; suggestions tabs, plus a suggestion flow checked by Level 1 staff before it reaches the register.',
      'Own the <b>RAG document pipeline</b>: OCR (Sinhala + English) → clause extraction → bge-m3 embeddings → pgvector search over policy PDFs.',
      'Measured AI citation accuracy on <b>10 real policy PDFs</b> and improved it by embedding each clause with its document name.',
    ],
    role: '<b>My role:</b> client module + document-processing / RAG components (35+ commits).',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind 4', 'FastAPI', 'PostgreSQL', 'pgvector', 'LangChain', 'Ollama', 'Tesseract OCR'],
    links: [{ label: 'Source', href: `${GH}/sprpta-system` }],
    shots: [
      ['sprpta/login', 'Sign-in — email or phone'],
      ['sprpta/office-dashboard', 'Office staff dashboard — quick entry and items needing attention'],
      ['sprpta/chairman', 'Chairman overview with AI analyst panel'],
      ['sprpta/area-director', 'Area director dashboard — urgent cases waiting for a decision'],
      ['sprpta/complaints', 'Complaints register with status filters'],
      ['sprpta/admin', 'System admin — health and “one thing to watch”'],
      ['sprpta/statistics', 'Statistics &amp; reports'],
      ['sprpta/complainant', 'Complainant portal'],
      ['sprpta/permit-lookup', 'Bus &amp; permit lookup'],
    ],
  },
  {
    id: 'homehero', title: 'HomeHero', accent: '#10b981', cats: ['web'],
    period: 'Sep — Nov 2025', type: 'Team project · 5 devs', url: 'home-hero-version5-0.vercel.app',
    tagline: 'A full-stack platform connecting Sri Lankan households with verified home-service providers.',
    points: [
      'Customers discover gardening, cleaning, pet-care, plumbing and AC-repair providers and book them in minutes.',
      'Implemented <b>authentication, authorisation and location tracking</b> across the React frontend and Node/Express API.',
      'Smoothed the guest journey — <b>return-to-profile redirects</b> after login/sign-up and carrying the guest’s location into client sign-up.',
      'Added a clickable full-size <b>previous-work slideshow</b> on provider profiles and Contact-Us email notifications.',
    ],
    role: '<b>My role:</b> auth, authorisation, location features &amp; client UX (30+ commits).',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'REST API', 'Vercel'],
    links: [{ label: 'Live demo', href: 'https://home-hero-version5-0.vercel.app', live: true }, { label: 'Source', href: `${GH}/homeHeroVersion5.0` }],
    shots: [
      ['homehero/home', 'Landing page — glassmorphism hero'],
      ['homehero/login', 'Account login'],
      ['homehero/about', 'About — built for the way Sri Lankans care for their homes'],
    ],
  },
  {
    id: 'itrust-web', title: 'iTrust Mobile', accent: '#f5c451', cats: ['web'],
    period: 'May — Aug 2025', type: 'Individual project', url: 'itrust-mobile-shop-frontend.vercel.app',
    tagline: 'A marketplace for certified second-hand iPhones — browse, reserve with an advance, track the order.',
    points: [
      'Catalogue with search, <b>cart and advance-payment reservations</b>, order history with verification codes.',
      'Admin area: revenue/order/stock dashboard, phone CRUD with image upload, order approval — <b>guarded by middleware</b>.',
      'Fully responsive dark UI across shop, account and admin, with a dedicated mobile menu.',
      'Ships a <b>backend-free static build</b> (cart in localStorage) for Vercel, plus Docker &amp; Render configs for the full app.',
    ],
    stack: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Blade', 'Tailwind CSS', 'JavaScript', 'Docker'],
    links: [{ label: 'Live demo', href: 'https://itrust-mobile-shop-frontend.vercel.app', live: true }, { label: 'Source', href: `${GH}/itrust-mobile-shop` }],
    shots: [
      ['itrust-web/home', 'Home — “Premium iPhones. Honest prices.”'],
      ['itrust-web/login', 'Customer login'],
      ['itrust-web/products', 'Product catalogue'],
      ['itrust-web/features', 'Featured phones and why-choose-us'],
      ['itrust-web/cart', 'Cart with advance-payment summary'],
      ['itrust-web/admin', 'Admin dashboard — revenue, orders, stock'],
      ['itrust-web/orders', 'Order approval queue'],
      ['itrust-web/mobile-home', 'Mobile — home'],
      ['itrust-web/mobile-products', 'Mobile — products'],
    ],
  },
  {
    id: 'insightnow', title: 'InsightNow', accent: '#818cf8', cats: ['web'],
    period: 'May — Jun 2025', type: 'Individual project', url: 'insightnow-news.vercel.app',
    tagline: 'A glass-style global news app — React frontend with an Express proxy for NewsAPI.',
    points: [
      'Search global topics and browse by <b>category</b> — trending, technology, business, sports, science.',
      'Express backend <b>proxies NewsAPI</b> so the API key never reaches the browser.',
      'Saved articles, light/dark toggle and a cinematic video hero — fully responsive.',
    ],
    stack: ['React', 'Node.js', 'Express', 'Axios', 'NewsAPI', 'CSS'],
    links: [{ label: 'Live demo', href: 'https://insightnow-news.vercel.app', live: true }, { label: 'Source', href: `${GH}/news-app` }],
    shots: [
      ['insightnow/home', 'Home — glass search card'],
      ['insightnow/search', 'Search results'],
      ['insightnow/mobile-home', 'Mobile — home'],
      ['insightnow/mobile-search', 'Mobile — search'],
    ],
  },
  {
    id: 'itrust-desktop', title: 'iTrust Desktop', accent: '#6366f1', cats: ['desktop'],
    period: 'Jan — Apr 2025', type: 'Individual project', url: 'Java Swing · desktop app',
    tagline: 'A desktop shop-management system for a phone store — clean layered MVC in pure Java.',
    points: [
      'Role-based menus for <b>Admin, Manager, Shop Assistant and Technician</b>; catalogue, staff, pricing and POS billing.',
      'Bills and their items save in <b>one database transaction</b>; DB calls run off the Event Dispatch Thread so the UI never freezes.',
      'All SQL in parameterised DAOs; <b>salted PBKDF2</b> hashing with automatic upgrade of legacy plaintext passwords.',
      'A <b>custom modern UI kit written from scratch</b> in Swing — rounded inputs, shadowed cards, styled tables, sidebar shell.',
    ],
    stack: ['Java', 'Swing', 'JDBC', 'MySQL', 'MVC', 'PBKDF2'],
    links: [{ label: 'Source', href: `${GH}/iTrustDesktopMVC` }],
    shots: [
      ['itrust-desktop/login', 'Split-screen login'],
      ['itrust-desktop/dashboard', 'Admin dashboard with live shop statistics'],
      ['itrust-desktop/phones', 'Phone catalogue management'],
      ['itrust-desktop/billing', 'Point-of-sale billing'],
      ['itrust-desktop/pricing', 'Manager price assignment'],
      ['itrust-desktop/users', 'Staff account management'],
      ['itrust-desktop/billing-select', 'Selecting a phone for a bill'],
    ],
  },
  {
    id: 'iphone-shop', title: 'iPhone Shop System', accent: '#a855f7', cats: ['desktop'],
    period: 'Coursework', type: 'Individual project', url: 'C# WinForms · desktop app',
    tagline: 'A Windows Forms app for running an iPhone shop — stock, sales, billing and users.',
    points: [
      '<b>Admin, Manager and Cashier</b> dashboards — stock, today’s sales, low-stock alerts and user management.',
      'Cashier POS with cart and <b>all-or-nothing checkout</b> that can never sell more than the stock available; text invoices.',
      'Manager analytics with charts and <b>CSV export</b>; inventory with phone images and IMEI search.',
      'PBKDF2 password hashing with automatic upgrade on first login.',
    ],
    stack: ['C#', '.NET Framework 4.7.2', 'WinForms', 'Guna UI2', 'MySQL'],
    links: [{ label: 'Source', href: `${GH}/iphone-shop-system` }],
    shots: [
      ['iphone-shop/login', 'Login'],
      ['iphone-shop/manager', 'Manager dashboard with stock charts'],
      ['iphone-shop/admin', 'Admin dashboard'],
      ['iphone-shop/cashier', 'Cashier point of sale'],
      ['iphone-shop/inventory', 'Inventory management'],
      ['iphone-shop/analytics', 'Sales analytics with CSV export'],
    ],
  },
];

const MINI = [
  { ico: 'SQL', title: 'Advanced Database Systems', text: 'Stored procedures, user-defined functions, triggers and views in PostgreSQL, with roles, privileges, COMMIT/ROLLBACK transactions and indexing.', stack: ['PostgreSQL', 'PL/pgSQL'], cat: 'ai' },
  { ico: 'NET', title: 'Networked Web App Deployment', text: 'Team project: a six-computer switched LAN serving a web app. I configured DHCP for addressing and DNS records for name resolution.', stack: ['DHCP', 'DNS', 'TCP/IP', 'Apache'], cat: 'web' },
  { ico: 'DSA', title: 'Data Structures & Algorithms', text: 'From-scratch Java implementations: AVL & BST trees, linked lists, circular queues, stacks, quick/merge/insertion sorts and Tower of Hanoi.', stack: ['Java', 'Algorithms'], href: `${GH}/DSA`, cat: 'desktop' },
];

const TIMELINE = [
  { when: 'Nov 2026 — Present', title: 'SPRPTA Complaint System', text: 'AI-assisted complaint platform — client module & RAG pipeline.', c: '#e11d48', id: 'sprpta' },
  { when: 'Sep — Nov 2025', title: 'HomeHero', text: 'Team full-stack services platform — auth & location features.', c: '#10b981', id: 'homehero' },
  { when: 'May — Aug 2025', title: 'iTrust Mobile (web)', text: 'Laravel marketplace for certified second-hand iPhones.', c: '#f5c451', id: 'itrust-web' },
  { when: 'May — Jun 2025', title: 'InsightNow', text: 'React + Express news app on NewsAPI.', c: '#818cf8', id: 'insightnow' },
  { when: 'Jan — Apr 2025', title: 'iTrust Desktop (Java)', text: 'Layered MVC shop system with a hand-made Swing UI kit.', c: '#6366f1', id: 'itrust-desktop' },
  { when: 'Aug 2024', title: 'Started at LNBTI', text: 'Began Software Engineering at LNBTI — Japanese IT University.', c: '#f05a22' },
];

const SKILLS = [
  { ico: '{ }', title: 'Languages', note: 'What my repos are written in.', items: [['Java', 'iTrust Desktop · DSA'], ['C#', 'iPhone Shop System'], ['C++', 'Coursework & practice'], ['PHP', 'iTrust Mobile'], ['JavaScript', 'HomeHero · InsightNow · iTrust Mobile'], ['TypeScript', 'SPRPTA'], ['Python', 'SPRPTA backend & RAG'], ['SQL', 'Every project + Advanced DB']] },
  { ico: '◐', title: 'Frontend', note: 'Interfaces people enjoy using.', items: [['React', 'HomeHero · InsightNow · SPRPTA'], ['Next.js', 'SPRPTA'], ['Tailwind CSS', 'SPRPTA · iTrust Mobile'], ['Blade', 'iTrust Mobile'], ['HTML & CSS', 'Everywhere — including this site'], ['Responsive design', 'iTrust Mobile · InsightNow']] },
  { ico: '⇄', title: 'Backend & APIs', note: 'Logic, auth and data flow.', items: [['Node.js', 'HomeHero · InsightNow'], ['Express', 'HomeHero · InsightNow'], ['Laravel', 'iTrust Mobile'], ['FastAPI', 'SPRPTA'], ['REST APIs', 'HomeHero · SPRPTA · InsightNow'], ['Auth & RBAC', 'Every multi-role system I built']] },
  { ico: '▦', title: 'Desktop', note: 'Line-of-business apps.', items: [['Java Swing', 'iTrust Desktop'], ['JDBC', 'iTrust Desktop'], ['WinForms', 'iPhone Shop System'], ['.NET Framework', 'iPhone Shop System'], ['MVC architecture', 'iTrust Desktop · iTrust Mobile']] },
  { ico: '✦', title: 'Data & AI', note: 'Storing it, finding it, reasoning over it.', items: [['PostgreSQL', 'SPRPTA · HomeHero · Advanced DB'], ['MySQL', 'iTrust · iPhone Shop'], ['pgvector', 'SPRPTA policy search'], ['LangChain', 'SPRPTA'], ['Embeddings (bge-m3)', 'SPRPTA via Ollama'], ['OCR (Tesseract)', 'SPRPTA — Sinhala + English PDFs']] },
  { ico: '⚙', title: 'Tools & practice', note: 'How the work gets done.', items: [['Git & GitHub', 'All projects'], ['Docker', 'iTrust Mobile'], ['Vercel', 'HomeHero · InsightNow · iTrust · this site'], ['OOP', 'Java & C# projects'], ['UML', 'iPhone Shop System'], ['Networking (DHCP/DNS)', 'Networked deployment project']] },
];

const MARQUEE = ['React', 'Next.js', 'TypeScript', 'Laravel', 'FastAPI', 'Node.js', 'Java', 'C++', 'C# / .NET', 'PostgreSQL', 'pgvector', 'LangChain', 'MySQL', 'Tailwind CSS', 'Express', 'Docker', 'Python'];

const ROLES = ['full-stack web platforms', 'AI-powered document search', 'role-based desktop systems', 'clean, fast dashboards', 'secure, tested backends'];

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LAZY = document.documentElement.classList.contains('static') ? 'eager' : 'lazy';
const reduce = document.documentElement.classList.contains('calm');
const ICON = {
  gh: '<svg viewBox="0 0 24 24" class="fill"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>',
  ext: '<svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  zoom: '<svg viewBox="0 0 24 24"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',
};


/* ---------- i18n (English <-> 日本語) ---------- */
let LANG = document.documentElement.lang === 'ja' ? 'ja' : 'en';
const J = () => (window.I18N && window.I18N.ja) || { ui: {}, projects: {}, mini: [], timeline: [], skills: [] };
const tr = (key, en) => (LANG === 'ja' && J().ui[key] != null ? J().ui[key] : en);
const loc = (p) => {
  if (LANG !== 'ja') return p;
  const t = J().projects[p.id]; if (!t) return p;
  return { ...p, ...t, shots: p.shots.map((s, i) => [s[0], (t.caps && t.caps[i]) || s[1]]), links: p.links.map((l) => ({ ...l, label: tr('link.' + l.label, l.label) })) };
};
const ORIG = new WeakMap();
const orig = (el, k, get) => { let m = ORIG.get(el); if (!m) ORIG.set(el, (m = {})); if (!(k in m)) m[k] = get(); return m[k]; };

function applyStatic() {
  const ja = LANG === 'ja', D = J().ui;
  $$('[data-i18n]').forEach((el) => { const en = orig(el, 't', () => el.textContent); const v = ja ? D[el.dataset.i18n] : null; el.textContent = v != null ? v : en; });
  $$('[data-i18n-html]').forEach((el) => { const en = orig(el, 'h', () => el.innerHTML); const v = ja ? D[el.dataset.i18nHtml] : null; el.innerHTML = v != null ? v : en; el.removeAttribute('aria-label'); });
  $$('[data-i18n-attr]').forEach((el) => el.dataset.i18nAttr.split(';').forEach((pair) => {
    const [attr, key] = pair.split(':'); const en = orig(el, 'a:' + attr, () => el.getAttribute(attr) || '');
    const v = ja ? D[key] : null; el.setAttribute(attr, v != null ? v : en);
  }));
  document.title = tr('meta.title', orig(document.documentElement, 'title', () => document.title));
}
let jaFontLoaded = false;
function loadJaFont() {
  if (jaFontLoaded) return; jaFontLoaded = true;
  const l = document.createElement('link'); l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&display=swap';
  document.head.append(l);
}
function syncMenuAria() {
  const b = $('#menuBtn'), m = $('#mobileMenu'); if (!b || !m) return;
  b.setAttribute('aria-label', m.hidden ? tr('menu.open', 'Open menu') : tr('menu.close', 'Close menu'));
}
function syncMotionBtn() {
  const b = $('#motionToggle'); if (!b) return; const off = document.documentElement.classList.contains('calm');
  b.textContent = off ? tr('motion.off', 'Animations: off') : tr('motion.on', 'Animations: on');
  b.setAttribute('aria-pressed', off); b.setAttribute('aria-label', tr('motion.aria', 'Toggle animations'));
}
function updateSwitch() { const s = $('#langSwitch'); if (!s) return; s.setAttribute('aria-checked', LANG === 'ja'); s.dataset.lang = LANG; }
function afterRender() {
  $$('.reveal').forEach((el) => el.classList.add('in'));
  const f = $('.filter.active'); if (f && f.dataset.filter !== 'all') applyFilter(f.dataset.filter);
  bindChipTips();
}
function applyLang() {
  const root = document.documentElement; root.lang = LANG; root.classList.toggle('is-ja', LANG === 'ja');
  if (LANG === 'ja') loadJaFont();
  applyStatic(); updateSwitch(); syncMotionBtn(); renderProjects(); renderRest(); afterRender(); syncMenuAria();
}
function setLang(next) {
  if (next === LANG) return; LANG = next;
  try { localStorage.setItem('dp-lang', next); } catch (e) {}
  if (reduce) { applyLang(); return; }
  document.body.classList.add('lang-swap');
  setTimeout(() => { applyLang(); requestAnimationFrame(() => document.body.classList.remove('lang-swap')); }, 220);
}

/* ---------- render: projects ---------- */
function renderProjects() {
  $('#projects').innerHTML = PROJECTS.map((p0, i) => { const p = loc(p0); return `
    <article class="card spot project ${i % 2 ? 'alt' : ''} reveal" id="p-${p.id}" data-cats="${p.cats.join(' ')}" style="--pa:${p.accent};--spot:${p.accent}">
      <div class="p-body">
        <div class="p-meta"><span class="p-num">${String(i + 1).padStart(2, '0')}</span><span>/</span><span>${p.period}</span><span class="badge">${p.type}</span></div>
        <h3 class="p-title">${p.title}</h3>
        <p class="p-tag">${p.tagline}</p>
        <ul class="p-points">${p.points.map((x) => `<li>${x}</li>`).join('')}</ul>
        ${p.role ? `<div class="p-role">${p.role}</div>` : ''}
        <div class="stack">${p.stack.map((s) => `<span>${esc(s)}</span>`).join('')}</div>
        <div class="p-links">${p.links.map((l) => `<a class="p-link ${l.live ? 'live' : ''}" href="${l.href}" target="_blank" rel="noopener">${l.live ? ICON.ext : ICON.gh}${l.label}</a>`).join('')}</div>
      </div>
      <div class="p-media"><div class="p-media-in">
        <div class="browser" role="button" tabindex="0" aria-label="${esc(tr('open.shots', 'Open {t} screenshots').replace('{t}', p.title))}" data-open="${p.id}">
          <div class="browser-bar"><i></i><i></i><i></i><span>${p.url}</span></div>
          <div class="browser-shot"><img src="${IMG}/${p.shots[0][0]}.webp" alt="${esc(p.title)} — ${p.shots[0][1]}" loading="${LAZY}" decoding="async" /><span class="zoom-hint">${ICON.zoom} ${tr('view.screens', 'View {n} screens').replace('{n}', p.shots.length)}</span></div>
        </div>
        <div class="thumbs" role="tablist" aria-label="${esc(p.title)} screenshots">${p.shots.map((s, j) => `<button class="thumb ${j ? '' : 'active'}" data-p="${p.id}" data-i="${j}" aria-label="${s[1]}"><img src="${IMG}/${s[0]}.webp" alt="" loading="${LAZY}" decoding="async" /></button>`).join('')}</div>
        <p class="shot-cap">${p.shots[0][1]}</p>
      </div></div>
    </article>`; }).join('');

  $('#miniProjects').innerHTML = MINI.map((m0, mi) => { const m = LANG === 'ja' ? { ...m0, ...(J().mini[mi] || {}) } : m0; return `
    <article class="card spot mini reveal" data-cats="${m.cat}">
      <div class="mini-ico">${m.ico}</div>
      <h4>${esc(m.title)}</h4>
      <p>${esc(m.text)}</p>
      <div class="stack">${m.stack.map((s) => `<span>${esc(s)}</span>`).join('')}</div>
      ${m.href ? `<a class="more" href="${m.href}" target="_blank" rel="noopener">${tr('view.code', 'View code')} ${ICON.ext}</a>` : ''}
    </article>`; }).join('');

  // thumbnails
  $$('.thumb').forEach((t) => t.addEventListener('click', () => {
    const p = loc(PROJECTS.find((x) => x.id === t.dataset.p)); const i = +t.dataset.i;
    const card = $(`#p-${p.id}`); const img = $('.browser-shot img', card);
    $$('.thumb', card).forEach((b) => b.classList.toggle('active', b === t));
    img.style.opacity = 0;
    setTimeout(() => { img.src = `${IMG}/${p.shots[i][0]}.webp`; img.alt = `${p.title} — ${p.shots[i][1]}`; img.onload = () => (img.style.opacity = 1); }, 180);
    $('.shot-cap', card).innerHTML = p.shots[i][1];
    card.dataset.idx = i;
  }));
  $$('.browser').forEach((b) => {
    const open = () => { const card = b.closest('.project'); openLightbox(b.dataset.open, +(card.dataset.idx || 0)); };
    b.addEventListener('click', open);
    b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
}

/* ---------- filters ---------- */
function applyFilter(k) {
  $$('.project, .mini').forEach((el) => {
    const show = k === 'all' || el.dataset.cats.split(' ').includes(k);
    el.classList.toggle('hide', !show); el.style.display = show ? '' : 'none';
    if (show) el.classList.add('in');
  });
}
function initFilters() {
  $$('.filter').forEach((f) => f.addEventListener('click', () => {
    $$('.filter').forEach((x) => { x.classList.toggle('active', x === f); x.setAttribute('aria-selected', x === f); });
    applyFilter(f.dataset.filter);
  }));
}

/* ---------- timeline / skills / marquee ---------- */
function renderRest() {
  const ja = LANG === 'ja';
  $('#timeline').innerHTML = TIMELINE.map((t0, i) => { const t = ja ? { ...t0, ...(J().timeline[i] || {}) } : t0; return `
    <li class="tl reveal" style="--tc:${t.c}">
      <time>${t.when}</time>
      <h4>${t.id ? `<a href="#p-${t.id}">${t.title}</a>` : t.title}</h4>
      <p>${t.text}</p>
    </li>`; }).join('');

  const usedIn = tr('used.in', 'Used in:');
  $('#skillGroups').innerHTML = SKILLS.map((g0, i) => { const g = ja ? { ...g0, ...(J().skills[i] || {}) } : g0; return `
    <article class="card spot skill-group reveal">
      <h3><span class="sg-ico">${g.ico}</span>${g.title}</h3>
      <p>${g.note}</p>
      <div class="chips">${g.items.map(([n, used]) => `<span class="chip" tabindex="0">${esc(n)}<span class="tip">${usedIn} ${esc(used)}</span></span>`).join('')}</div>
    </article>`; }).join('');

  const words = MARQUEE.map((w) => `<span>${esc(w)}</span>`).join('');
  $('#marquee').innerHTML = words + words;
}

/* ---------- lightbox ---------- */
const lb = { el: null, p: null, i: 0 };
function openLightbox(id, i = 0) {
  lb.p = loc(PROJECTS.find((x) => x.id === id)); lb.i = i; showShot();
  if (!lb.el.open) lb.el.showModal();
}
function showShot() {
  const s = lb.p.shots[lb.i];
  $('#lbImg').src = `${IMG}/${s[0]}.webp`; $('#lbImg').alt = `${lb.p.title} — ${s[1]}`;
  $('#lbTitle').textContent = lb.p.title;
  $('#lbCount').textContent = `${lb.i + 1} / ${lb.p.shots.length}`;
  $('#lbCap').innerHTML = s[1];
  // preload next
  const n = lb.p.shots[(lb.i + 1) % lb.p.shots.length]; new Image().src = `${IMG}/${n[0]}.webp`;
}
function stepShot(d) { lb.i = (lb.i + d + lb.p.shots.length) % lb.p.shots.length; showShot(); }
function initLightbox() {
  lb.el = $('#lightbox');
  $('#lbClose').onclick = () => lb.el.close();
  $('#lbPrev').onclick = () => stepShot(-1);
  $('#lbNext').onclick = () => stepShot(1);
  lb.el.addEventListener('click', (e) => { if (e.target === lb.el) lb.el.close(); });
  lb.el.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') stepShot(-1); if (e.key === 'ArrowRight') stepShot(1); });
  let x0 = null;
  $('#lbImg').addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
  $('#lbImg').addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) stepShot(dx < 0 ? 1 : -1); x0 = null; });
}

/* ---------- command palette ---------- */
function initPalette() {
  const pal = $('#palette'), input = $('#palInput'), list = $('#palList');
  const go = (h) => () => { pal.close(); location.hash = h; };
  const getCmds = () => {
    const secs = [['nav.home', 'Home', '#home', '⌂'], ['nav.about', 'About', '#about', '◎'], ['nav.work', 'Work', '#work', '▤'], ['nav.journey', 'Journey', '#journey', '↗'], ['nav.skills', 'Skills', '#skills', '✦'], ['nav.contact', 'Contact', '#contact', '✉']];
    const gA = tr('pal.actions', 'Actions');
    return [
      ...secs.map(([k, en, h, i]) => ({ g: tr('pal.sections', 'Sections'), t: tr(k, en), i, run: go(h) })),
      ...PROJECTS.map((p0) => { const p = loc(p0); return { g: tr('pal.projects', 'Projects'), t: p.title, i: '◆', hint: p.stack.slice(0, 2).join(' · '), k: p.stack.join(' ') + ' ' + p.cats.join(' '), run: go(`#p-${p.id}`) }; }),
      ...PROJECTS.map((p0) => { const p = loc(p0); return { g: tr('pal.screens', 'Screenshots'), t: tr('pal.view', 'View {t} screens').replace('{t}', p.title), i: '▣', run: () => { pal.close(); openLightbox(p.id); } }; }),
      { g: gA, t: tr('pal.copy', 'Copy email address'), i: '⧉', run: () => { pal.close(); copyEmail(); } },
      { g: gA, t: tr('pal.theme', 'Toggle light / dark theme'), i: '◐', run: () => { pal.close(); toggleTheme(); } },
      { g: gA, t: tr('pal.gh', 'Open GitHub profile'), i: '↗', run: () => { pal.close(); window.open(GH, '_blank', 'noopener'); } },
      { g: gA, t: tr('pal.li', 'Open LinkedIn profile'), i: '↗', run: () => { pal.close(); window.open('https://www.linkedin.com/in/dinukaprabhath/', '_blank', 'noopener'); } },
    ];
  };
  let shown = [], sel = 0;
  const render = () => {
    const q = input.value.trim().toLowerCase();
    shown = getCmds().filter((c) => !q || (c.t + ' ' + c.g + ' ' + (c.hint || '') + ' ' + (c.k || '')).toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    if (!shown.length) { list.innerHTML = `<li class="pal-empty">${esc(tr('pal.empty', 'No results — try “java”, “ai” or “contact”.'))}</li>`; return; }
    let g = '', html = '';
    shown.forEach((c, i) => {
      if (c.g !== g) { g = c.g; html += `<li class="pal-group">${esc(g)}</li>`; }
      html += `<li class="pal-item" role="option" data-i="${i}" aria-selected="${i === sel}"><span class="pi">${c.i}</span>${esc(c.t)}${c.hint ? `<small>${esc(c.hint)}</small>` : ''}</li>`;
    });
    list.innerHTML = html;
    $('.pal-item[aria-selected="true"]', list)?.scrollIntoView({ block: 'nearest' });
  };
  const open = () => { input.value = ''; sel = 0; render(); pal.showModal(); input.focus(); };
  $('#openPalette').onclick = open;
  addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.open ? pal.close() : open(); }
    if (e.key === '/' && !pal.open && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); open(); }
  });
  input.addEventListener('input', () => { sel = 0; render(); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % shown.length; render(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + shown.length) % shown.length; render(); }
    if (e.key === 'Enter' && shown[sel]) shown[sel].run();
  });
  list.addEventListener('click', (e) => { const it = e.target.closest('.pal-item'); if (it) shown[+it.dataset.i].run(); });
  list.addEventListener('mousemove', (e) => { const it = e.target.closest('.pal-item'); if (it && +it.dataset.i !== sel) { sel = +it.dataset.i; $$('.pal-item', list).forEach((x) => x.setAttribute('aria-selected', +x.dataset.i === sel)); } });
  pal.addEventListener('click', (e) => { if (e.target === pal) pal.close(); });
}

/* ---------- theme ---------- */
function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  $('meta[name="theme-color"]').content = next === 'light' ? '#f5f4ef' : '#1c1c1c';
  try { localStorage.setItem('dp-theme', next); } catch (e) {}
}

/* ---------- toast / email ---------- */
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200); }
async function copyEmail() {
  const email = $('#copyEmail').dataset.email;
  try { await navigator.clipboard.writeText(email); toast(tr('toast.copied', 'Email copied — talk soon!')); }
  catch { toast(email); }
}

/* ---------- effects ---------- */
/* skill tooltips: keep inside the screen (tap on touch, hover on desktop) */
function bindChipTips() {
  $$('.chip').forEach((c) => {
    const tip = $('.tip', c); if (!tip) return;
    const fit = () => {
      tip.style.marginLeft = '0px';
      const r = c.getBoundingClientRect(), w = Math.min(tip.offsetWidth, innerWidth - 24);
      const left = r.left + r.width / 2 - w / 2;
      const shift = Math.max(12 - left, 0) - Math.max(left + w - (innerWidth - 12), 0);
      tip.style.marginLeft = `${Math.round(shift)}px`;
    };
    c.addEventListener('pointerenter', fit); c.addEventListener('focus', fit);
  });
}


function initEffects() {
  // reveal on scroll - staggered per batch, delay cleared afterwards so hover stays snappy
  const io = new IntersectionObserver((es) => {
    es.filter((e) => e.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
      .forEach((e, i) => {
        const el = e.target; io.unobserve(el);
        el.style.transitionDelay = `${Math.min(i, 5) * 90}ms`;
        el.classList.add('in');
        setTimeout(() => (el.style.transitionDelay = ''), 1300);
      });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  bindChipTips();

  // spotlight cards
  addEventListener('pointermove', (e) => {
    const c = e.target.closest?.('.spot'); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });

  // scroll progress + nav state + active link
  const bar = $('.progress span'), nav = $('.nav');
  const links = $$('.nav-links a, .mm-links a');
  const hrefs = [...new Set(links.map((a) => a.getAttribute('href')))];
  const secs = hrefs.map((h) => $(h));
  let ticking = false;
  const onScroll = () => {
    const h = document.documentElement; const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
    bar.style.transform = `scaleX(${p})`;
    nav.classList.toggle('scrolled', h.scrollTop > 20);
    let cur = ''; hrefs.forEach((h, i) => { const s = secs[i]; if (s && s.getBoundingClientRect().top < innerHeight * 0.4) cur = h; });
    links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === cur));
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  // count-up stats
  const sio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; sio.unobserve(e.target);
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '';
    if (reduce) { el.textContent = end + suf; return; }
    const t0 = performance.now();
    const step = (t) => { const k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  $$('[data-count]').forEach((el) => sio.observe(el));

  // rotating role
  const w = $('#rotWord'); let ri = 0;
  if (w && !reduce) setInterval(() => { w.classList.add('out'); setTimeout(() => { ri = (ri + 1) % ROLES.length; w.textContent = ROLES[ri]; w.classList.remove('out'); }, 350); }, 2600);
}

/* ---------- nav / misc ---------- */
function initNav() {
  const btn = $('#menuBtn'), menu = $('#mobileMenu'), back = $('#mmBackdrop');
  let openY = 0;
  const setMenu = (open) => {
    menu.hidden = !open; back.hidden = !open;
    btn.setAttribute('aria-expanded', open); btn.classList.toggle('open', open);
    document.documentElement.classList.toggle('menu-open', open);
    openY = scrollY; syncMenuAria();
  };
  btn.onclick = (e) => { e.stopPropagation(); setMenu(menu.hidden); };
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  back.addEventListener('click', () => setMenu(false));
  document.addEventListener('click', (e) => { if (!menu.hidden && !menu.contains(e.target)) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });
  addEventListener('resize', () => { if (innerWidth > 900 && !menu.hidden) setMenu(false); });
  addEventListener('scroll', () => { if (!menu.hidden && Math.abs(scrollY - openY) > 90) setMenu(false); }, { passive: true });
  $('#themeToggle').onclick = toggleTheme;
  $('#langSwitch').onclick = () => setLang(LANG === 'ja' ? 'en' : 'ja');
  $('#copyEmail').onclick = copyEmail;
  $('#motionToggle').onclick = () => {
    const off = document.documentElement.classList.contains('calm');
    try { localStorage.setItem('dp-calm', off ? '' : '1'); } catch (e) {}
    location.reload();
  };
  // skill chips: tap to open / close the tooltip (iOS Safari doesn't focus non-buttons)
  document.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    $$('.chip.open').forEach((c) => { if (c !== chip) c.classList.remove('open'); });
    if (chip) chip.classList.toggle('open');
  });
  $('#year').textContent = new Date().getFullYear();
  if (document.documentElement.dataset.theme === 'light') $('meta[name="theme-color"]').content = '#f5f4ef';
}

/* ---------- motion layer: intro, parallax, magnetic, polish ---------- */
function initMotion() {
  const root = document.documentElement;
  const reduce = document.documentElement.classList.contains('calm');
  const fine = matchMedia('(pointer: fine)').matches;
  const isStatic = root.classList.contains('static');

  // 1) split section headings into masked words
  if (!isStatic && LANG !== 'ja') {
    let wi = 0;
    const wrap = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((t) => {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.append(' '); return; }
            const w = document.createElement('span'); w.className = 'w'; w.style.setProperty('--wi', wi++);
            const s = document.createElement('span'); s.textContent = t; w.append(s); frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') wrap(n);
      });
    };
    $$('.sec-head h2, .contact-title').forEach((h) => { wi = 0; h.setAttribute('aria-label', h.textContent.trim()); wrap(h); });
  }

  // 2) page intro (CSS does the choreography once `ready` is set)
  const go = () => root.classList.add('ready');
  Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 400))]).then(() => requestAnimationFrame(go));
  setTimeout(go, 2500); // safety net

  // nav: hide on scroll down, show on scroll up (works with reduced motion too)
  {
    const navEl = $('.nav'), menuEl = $('#mobileMenu');
    let last = scrollY, tk = false;
    const upd = () => {
      const y = scrollY, dy = y - last; tk = false;
      if (Math.abs(dy) < 6) return;
      last = y;
      if (!navEl) return;
      if (dy > 0 && y > 120 && menuEl?.hidden !== false) navEl.classList.add('hide');
      else if (dy < 0 || y < 80) navEl.classList.remove('hide');
    };
    addEventListener('scroll', () => { if (!tk) { tk = true; requestAnimationFrame(upd); } }, { passive: true });
    // keep it visible while keyboard-focusing inside it
    navEl?.addEventListener('focusin', () => navEl.classList.remove('hide'));
  }

  if (reduce) return;

  const photo = $('.hero-photo'), copy = $('.hero-copy');
  const track = $('#marquee');
  const mq = track?.getAnimations?.()[0];

  // 3) shared rAF loop (only runs while something is moving)
  const st = { lastY: scrollY, vel: 0, tx: 0, ty: 0, px: 0, py: 0, rate: 1, gx: -999, gy: -999, cx: -999, cy: -999, run: false };
  const glow = fine ? Object.assign(document.createElement('div'), { className: 'cursor-glow' }) : null;
  if (glow) document.body.append(glow);

  const kick = () => { if (!st.run) { st.run = true; requestAnimationFrame(tick); } };
  function tick() {
    st.run = false;
    st.px += (st.tx - st.px) * 0.07; st.py += (st.ty - st.py) * 0.07;
    if (photo) { photo.style.setProperty('--px', st.px.toFixed(4)); photo.style.setProperty('--py', st.py.toFixed(4)); }
    st.vel *= 0.9;
    const target = 1 + Math.min(Math.abs(st.vel) * 0.35, 7);
    st.rate += (target - st.rate) * 0.1;
    if (mq) mq.playbackRate = st.rate;
    if (glow) {
      st.cx += (st.gx - st.cx) * 0.12; st.cy += (st.gy - st.cy) * 0.12;
      glow.style.transform = `translate3d(${st.cx - 260}px, ${st.cy - 260}px, 0)`;
    }
    const moving = Math.abs(st.tx - st.px) > 0.001 || Math.abs(st.ty - st.py) > 0.001 || Math.abs(st.rate - 1) > 0.01
      || (glow && (Math.abs(st.gx - st.cx) > 0.5 || Math.abs(st.gy - st.cy) > 0.5));
    if (moving) kick();
  }

  if (fine) {
    addEventListener('pointermove', (e) => {
      st.tx = (e.clientX / innerWidth - 0.5) * 2; st.ty = (e.clientY / innerHeight - 0.5) * 2;
      st.gx = e.clientX; st.gy = e.clientY;
      if (st.cx === -999) { st.cx = st.gx; st.cy = st.gy; }
      glow?.classList.add('on'); kick();
    }, { passive: true });
    document.addEventListener('pointerleave', () => { st.tx = st.ty = 0; glow?.classList.remove('on'); kick(); });
  }

  // 4) scroll: hero fade/parallax, nav hide/show, marquee velocity
  let ticking = false;
  const onScroll = () => {
    const y = scrollY, dy = y - st.lastY; st.lastY = y; st.vel = dy;
    if (y < innerHeight * 1.1) {
      const k = Math.min(1, y / (innerHeight * 0.8));
      if (photo) photo.style.transform = `translate3d(0, ${y * 0.14}px, 0)`;
      if (copy) { copy.style.opacity = String(1 - k * 0.9); copy.style.transform = `translate3d(0, ${y * -0.12}px, 0)`; }
    }
    ticking = false; kick();
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  // 5) magnetic buttons
  if (fine) $$('.nav-cta, .round-btn, .to-top').forEach((el) => {
    el.classList.add('magnetic');
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.28, dy = (e.clientY - (r.top + r.height / 2)) * 0.34;
      el.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
    });
    el.addEventListener('pointerleave', () => { el.style.translate = ''; });
  });
}

if (LANG === 'ja') loadJaFont();
applyStatic();
updateSwitch();
syncMotionBtn();
syncMenuAria();
renderProjects();
renderRest();
initFilters();
initLightbox();
initPalette();
initNav();
initEffects();
initMotion();
console.log('%cHey there 👋  Like what you see? → dinukaprabhath53@gmail.com', 'font:600 14px system-ui;color:#f05a22;background:#1c1c1c;padding:8px 12px;border-radius:8px');
