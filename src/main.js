import { ALL_REPOS, FEATURED_PROJECTS, PROFILE, REPO_CATEGORIES } from './data.js';
import { createAllCardCanvases, renderCardCanvas } from './cards.js';
import { OrbitalStage3D } from './stage3d.js';

const root = document.querySelector('.stage-root');
const pinEl = document.querySelector('.pin');
const webglStage = document.getElementById('webgl-stage');
const fallbackGallery = document.getElementById('fallback-gallery');
const themeMeta = document.querySelector('meta[name="theme-color"]');

const btnTheme = document.getElementById('btn-theme');
const btnProfile = document.getElementById('btn-profile');
const btnIndex = document.getElementById('btn-index');
const btnContact = document.getElementById('btn-contact');

const contactPopover = document.getElementById('contact-popover');
const btnCopyEmail = document.getElementById('btn-copy-email');
const copyLive = document.getElementById('copy-live');

const counterStrip = document.getElementById('counter-strip');
const metaStack = document.getElementById('meta-stack');
const titleStack = document.getElementById('title-stack');
const scrollHint = document.getElementById('scroll-hint');

const meterTicks = document.getElementById('meter-ticks');
const meterFill = document.getElementById('meter-fill');

const followPill = document.getElementById('follow-pill');
const followDot = document.getElementById('follow-dot');
const followName = document.getElementById('follow-name');

const caseDossier = document.getElementById('case-dossier');
const caseSlot = document.getElementById('case-slot');
const caseClose = document.getElementById('case-close');
const caseEyebrowText = document.getElementById('case-eyebrow-text');
const caseTitle = document.getElementById('case-title');
const caseOneliner = document.getElementById('case-oneliner');
const caseCopy = document.getElementById('case-copy');
const caseStat1Val = document.getElementById('case-stat-1-val');
const caseStat1Lbl = document.getElementById('case-stat-1-lbl');
const caseStat2Val = document.getElementById('case-stat-2-val');
const caseStat2Lbl = document.getElementById('case-stat-2-lbl');
const caseHighlights = document.getElementById('case-highlights');
const caseStack = document.getElementById('case-stack');
const caseLinks = document.getElementById('case-links');
const casePrev = document.getElementById('case-prev');
const caseNext = document.getElementById('case-next');

const profileDrawer = document.getElementById('profile-drawer');
const profileBody = document.getElementById('profile-body');

const indexDrawer = document.getElementById('index-drawer');
const indexBody = document.getElementById('index-body');
const tabFeatured = document.getElementById('tab-featured');
const tabArchive = document.getElementById('tab-archive');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouchOnly = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
const mobileQuery = window.matchMedia('(max-width: 760px)');

let stage3d = null;
let canvases = [];
let activeIndex = 0;
let openCaseIndex = -1;
let openOverlay = null; // 'profile' | 'index' | 'contact' | 'case' | null
let lastTriggerEl = null;
let activeIndexTab = 'featured';
let activeRepoFilter = 'all';
let hintDismissed = false;
let snapTimer = 0;
let statRafId = 0;

// Follow pill smooth position state
let hoveredIdx = -1;
let pillTargetX = -999;
let pillTargetY = -999;
let pillCurrX = -999;
let pillCurrY = -999;

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function getScrollProgress() {
  const mainRect = root.getBoundingClientRect();
  const maxTravel = root.offsetHeight - pinEl.offsetHeight;
  if (maxTravel <= 0) return 0;
  return clamp(-mainRect.top / maxTravel, 0, 1) * (FEATURED_PROJECTS.length - 1);
}

function scrollToSlot(index, behavior = 'smooth') {
  const clamped = clamp(index, 0, FEATURED_PROJECTS.length - 1);
  const maxTravel = root.offsetHeight - pinEl.offsetHeight;
  if (maxTravel <= 0) return;
  const targetY = (clamped / (FEATURED_PROJECTS.length - 1)) * maxTravel;
  window.scrollTo({
    top: targetY,
    behavior: reducedMotion ? 'auto' : behavior,
  });
}

// Theme management
function applyTheme(theme) {
  const isLight = theme === 'light';
  root.setAttribute('data-theme', theme);
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('rj-theme', theme);
  if (themeMeta) {
    themeMeta.setAttribute('content', isLight ? '#F3F4F6' : '#07090D');
  }
  btnTheme.setAttribute('aria-pressed', String(isLight));
  btnTheme.setAttribute(
    'aria-label',
    isLight ? 'Switch to Obsidian Lab dark theme' : 'Switch to Blueprint Paper light theme'
  );
  stage3d?.setTheme(isLight);
}

const savedTheme = localStorage.getItem('rj-theme');
applyTheme(savedTheme === 'light' ? 'light' : 'dark');

btnTheme.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
});

// Build Hero Caption & Meter DOM
function buildCaptionAndMeter() {
  FEATURED_PROJECTS.forEach((p, i) => {
    const numSpan = document.createElement('span');
    numSpan.textContent = p.num;
    counterStrip.appendChild(numSpan);

    const meta = document.createElement('div');
    meta.className = 'meta-item';
    meta.textContent = p.metaLine;
    metaStack.appendChild(meta);

    const h1 = document.createElement('h1');
    h1.className = 'title-item';
    h1.textContent = p.name;
    titleStack.appendChild(h1);

    const tickBtn = document.createElement('button');
    tickBtn.type = 'button';
    tickBtn.className = 'meter-tick';
    tickBtn.setAttribute('aria-label', `Jump to ${p.num} ${p.name}`);
    tickBtn.style.setProperty('--tick-accent', p.accent);

    const dash = document.createElement('span');
    dash.className = 'meter-dash';
    const tip = document.createElement('span');
    tip.className = 'meter-tip';
    tip.textContent = `${p.name} — ${p.domain}`;
    tickBtn.append(dash, tip);
    tickBtn.addEventListener('click', () => scrollToSlot(i));
    meterTicks.appendChild(tickBtn);
  });
}

function updateActiveUI(dispValue) {
  const nextIndex = clamp(Math.round(dispValue), 0, FEATURED_PROJECTS.length - 1);
  if (nextIndex !== activeIndex || !counterStrip.dataset.init) {
    counterStrip.dataset.init = '1';
    activeIndex = nextIndex;
    counterStrip.style.transform = `translateY(-${activeIndex * 1.35}em)`;

    const metas = metaStack.children;
    const titles = titleStack.children;
    const ticks = meterTicks.children;

    for (let i = 0; i < FEATURED_PROJECTS.length; i++) {
      const isAct = i === activeIndex;
      const isBefore = i < activeIndex;
      metas[i].classList.toggle('is-active', isAct);
      metas[i].classList.toggle('is-before', isBefore);
      titles[i].classList.toggle('is-active', isAct);
      titles[i].classList.toggle('is-before', isBefore);
      ticks[i].classList.toggle('is-active', isAct);
    }
  }

  const ratio = clamp(dispValue / (FEATURED_PROJECTS.length - 1), 0, 1);
  meterFill.style.transform = mobileQuery.matches ? `scaleX(${ratio})` : `scaleY(${ratio})`;
}

// Build Contact Popover Content
function buildContact() {
  contactPopover.querySelector('.contact-copy').textContent = PROFILE.contactCopy;
  const socialWrap = document.getElementById('contact-socials');
  PROFILE.socials.forEach((s) => {
    const a = document.createElement('a');
    a.href = s.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = s.label;
    socialWrap.appendChild(a);
  });
}

let copyTimer = 0;
btnCopyEmail.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(PROFILE.email);
  } catch {
    // Fallback copy via temporary input
    const inp = document.createElement('input');
    inp.value = PROFILE.email;
    document.body.appendChild(inp);
    inp.select();
    document.execCommand('copy');
    inp.remove();
  }
  btnCopyEmail.classList.add('is-copied');
  copyLive.textContent = 'Email copied';
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    btnCopyEmail.classList.remove('is-copied');
    copyLive.textContent = '';
  }, 1800);
});

// Build Profile Drawer Content
function buildProfileDrawer() {
  const avatarWrap = document.createElement('div');
  avatarWrap.className = 'profile-id-header';

  const img = document.createElement('img');
  img.src = PROFILE.avatarUrl;
  img.alt = 'Ronak Jain';
  img.width = 64;
  img.height = 64;
  img.loading = 'lazy';
  img.decoding = 'async';
  img.className = 'profile-avatar';
  img.addEventListener('error', () => {
    const fallback = document.createElement('div');
    fallback.className = 'profile-avatar';
    fallback.textContent = 'RJ';
    img.replaceWith(fallback);
  });

  const idText = document.createElement('div');
  idText.innerHTML = `
    <h2 id="profile-heading" class="profile-name">${PROFILE.fullName}</h2>
    <p class="profile-edu">${PROFILE.education}</p>
  `;
  avatarWrap.append(img, idText);

  const counters = document.createElement('div');
  counters.className = 'profile-counters';
  PROFILE.counters.forEach((c) => {
    const chip = document.createElement('div');
    chip.className = 'counter-chip';
    chip.innerHTML = `<strong>${c.value}</strong><span>${c.label}</span>`;
    counters.appendChild(chip);
  });

  const aboutSec = document.createElement('section');
  aboutSec.className = 'drawer-section';
  aboutSec.innerHTML = `
    <h3 class="drawer-sec-title">About &amp; Currently Exploring</h3>
    <p class="profile-bio">${PROFILE.mediumBio}</p>
    <div class="exploring-grid">
      ${PROFILE.exploring
        .map(
          (item) => `
        <div class="explore-card">
          <h4>${item.title}</h4>
          <p>${item.detail}</p>
        </div>
      `
        )
        .join('')}
    </div>
  `;

  const hfSec = document.createElement('section');
  hfSec.className = 'drawer-section';
  hfSec.innerHTML = `
    <h3 class="drawer-sec-title">Hugging Face Research Spotlight (@${PROFILE.handles.huggingface})</h3>
    <div class="hf-grid">
      ${PROFILE.hfReleases
        .map(
          (rel) => `
        <div class="hf-card">
          <div class="hf-top">
            <span class="hf-id">${rel.id}</span>
            <span class="hf-badge">${rel.badge}</span>
          </div>
          <p class="hf-summary">${rel.summary}</p>
          <div class="hf-links">
            ${rel.links
              .map(
                (l) =>
                  `<a class="mini-link-pill" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`
              )
              .join('')}
          </div>
        </div>
      `
        )
        .join('')}
    </div>
  `;

  const stackSec = document.createElement('section');
  stackSec.className = 'drawer-section';
  stackSec.innerHTML = `
    <h3 class="drawer-sec-title">Technical Stack &amp; Published Packages</h3>
    <div class="stack-groups">
      ${PROFILE.stackGroups
        .map(
          (g) => `
        <div>
          <div class="stack-group-title">${g.group}</div>
          <div class="pill-list">
            ${g.items.map((item) => `<span class="tech-pill">${item}</span>`).join('')}
          </div>
        </div>
      `
        )
        .join('')}
    </div>
    <h3 class="drawer-sec-title" style="margin-top: 20px;">Published Packages &amp; Registries</h3>
    <div class="pkg-grid">
      ${PROFILE.packages
        .map(
          (pkg) => `
        <a class="pkg-card" href="${pkg.url}" target="_blank" rel="noopener noreferrer">
          <code>${pkg.name}</code>
          <span>${pkg.kind}</span>
        </a>
      `
        )
        .join('')}
    </div>
  `;

  profileBody.append(avatarWrap, counters, aboutSec, hfSec, stackSec);
}

// Build Index & Archive Drawer
function renderIndexBody() {
  indexBody.innerHTML = '';

  if (activeIndexTab === 'featured') {
    const list = document.createElement('div');
    list.id = 'panel-featured';
    list.className = 'featured-list';
    list.setAttribute('role', 'tabpanel');

    FEATURED_PROJECTS.forEach((p, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'featured-row';
      btn.style.setProperty('--row-i', idx);
      btn.innerHTML = `
        <span class="row-num">${p.num}</span>
        <span class="row-dot" style="background:${p.accent}"></span>
        <span class="row-main">
          <strong>${p.name}</strong>
          <span>${p.domain} — ${p.stats[0].raw}</span>
        </span>
        <span class="row-arch">${p.archetype}</span>
      `;
      const preview = () => scrollToSlot(idx);
      btn.addEventListener('mouseenter', preview);
      btn.addEventListener('focus', preview);
      btn.addEventListener('click', () => openCaseStudy(idx));
      list.appendChild(btn);
    });

    indexBody.appendChild(list);
  } else {
    const wrap = document.createElement('div');
    wrap.id = 'panel-archive';
    wrap.setAttribute('role', 'tabpanel');

    const filters = document.createElement('div');
    filters.className = 'archive-filters';
    REPO_CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-pill${activeRepoFilter === cat.id ? ' is-active' : ''}`;
      btn.textContent = cat.label;
      btn.addEventListener('click', () => {
        activeRepoFilter = cat.id;
        renderIndexBody();
      });
      filters.appendChild(btn);
    });
    wrap.appendChild(filters);

    const filtered =
      activeRepoFilter === 'all'
        ? ALL_REPOS
        : ALL_REPOS.filter((r) => r.filter === activeRepoFilter);

    const bySection = new Map();
    filtered.forEach((r) => {
      if (!bySection.has(r.section)) bySection.set(r.section, []);
      bySection.get(r.section).push(r);
    });

    for (const [secTitle, repos] of bySection.entries()) {
      const grp = document.createElement('div');
      grp.className = 'archive-group';
      grp.innerHTML = `<h3 class="archive-group-title">${secTitle} (${repos.length})</h3>`;

      repos.forEach((r) => {
        const card = document.createElement('div');
        card.className = 'archive-row';
        const liveHtml = r.liveUrl
          ? `<a href="${r.liveUrl}" target="_blank" rel="noopener noreferrer">Live</a>`
          : '';
        card.innerHTML = `
          <div class="archive-row-top">
            <strong>${r.name}</strong>
            <div class="archive-row-links">
              <a href="${r.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub</a>
              ${liveHtml}
            </div>
          </div>
          <p class="archive-row-desc">${r.desc}</p>
          <div class="archive-row-stack">${r.stack}</div>
        `;
        grp.appendChild(card);
      });

      wrap.appendChild(grp);
    }

    const note = document.createElement('p');
    note.className = 'archive-footnote';
    note.textContent = `${ALL_REPOS.length} documented public repositories from profile.md (44 public repos on GitHub, 4 private excluded).`;
    wrap.appendChild(note);

    indexBody.appendChild(wrap);
  }
}

tabFeatured.addEventListener('click', () => {
  activeIndexTab = 'featured';
  tabFeatured.classList.add('is-active');
  tabFeatured.setAttribute('aria-selected', 'true');
  tabArchive.classList.remove('is-active');
  tabArchive.setAttribute('aria-selected', 'false');
  renderIndexBody();
});

tabArchive.addEventListener('click', () => {
  activeIndexTab = 'archive';
  tabArchive.classList.add('is-active');
  tabArchive.setAttribute('aria-selected', 'true');
  tabFeatured.classList.remove('is-active');
  tabFeatured.setAttribute('aria-selected', 'false');
  renderIndexBody();
});

// Case-Study Stat Count-Up
function animateCaseStats(stats) {
  cancelAnimationFrame(statRafId);
  const targets = [
    { el: caseStat1Val, stat: stats[0] },
    { el: caseStat2Val, stat: stats[1] },
  ];

  if (reducedMotion) {
    targets.forEach(({ el, stat }) => {
      el.textContent = stat.raw;
    });
    return;
  }

  targets.forEach(({ el, stat }) => {
    el.textContent = `${stat.prefix}${(0).toFixed(stat.decimals)}${stat.suffix}`;
  });

  const startAt = performance.now() + 420;
  const duration = 900;

  const step = (now) => {
    if (now < startAt) {
      statRafId = requestAnimationFrame(step);
      return;
    }
    const t = clamp((now - startAt) / duration, 0, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    targets.forEach(({ el, stat }) => {
      const val = stat.target * eased;
      el.textContent = `${stat.prefix}${val.toFixed(stat.decimals)}${stat.suffix}`;
    });
    if (t < 1) {
      statRafId = requestAnimationFrame(step);
    } else {
      targets.forEach(({ el, stat }) => {
        el.textContent = stat.raw;
      });
    }
  };
  statRafId = requestAnimationFrame(step);
}

// Overlay Mutual Exclusion & Management
function closeAllOverlays({ restoreFocus = true } = {}) {
  const hadOverlay = openOverlay !== null;
  openOverlay = null;
  openCaseIndex = -1;

  root.classList.remove('has-case');
  caseDossier.classList.remove('is-open');
  caseDossier.setAttribute('aria-hidden', 'true');
  caseDossier.setAttribute('inert', '');

  profileDrawer.classList.remove('is-open');
  profileDrawer.setAttribute('aria-hidden', 'true');
  profileDrawer.setAttribute('inert', '');
  btnProfile.setAttribute('aria-expanded', 'false');

  indexDrawer.classList.remove('is-open');
  indexDrawer.setAttribute('aria-hidden', 'true');
  indexDrawer.setAttribute('inert', '');
  btnIndex.setAttribute('aria-expanded', 'false');

  contactPopover.classList.remove('is-open');
  contactPopover.setAttribute('aria-hidden', 'true');
  contactPopover.setAttribute('inert', '');
  btnContact.setAttribute('aria-expanded', 'false');

  stage3d?.setOpenCase(-1);

  if (hadOverlay && restoreFocus && lastTriggerEl) {
    lastTriggerEl.focus({ preventScroll: true });
    lastTriggerEl = null;
  }
}

function openCaseStudy(idx, triggerEl = null) {
  const i = ((idx % FEATURED_PROJECTS.length) + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length;
  if (!openOverlay && triggerEl) lastTriggerEl = triggerEl;

  closeAllOverlays({ restoreFocus: false });
  openOverlay = 'case';
  openCaseIndex = i;

  scrollToSlot(i);

  const p = FEATURED_PROJECTS[i];
  caseEyebrowText.textContent = `Case ${p.num} / 12 — ${p.category}`;
  caseTitle.textContent = p.fullTitle;
  caseTitle.classList.toggle('is-long', p.fullTitle.length > 16);
  caseOneliner.textContent = p.oneLiner;
  caseCopy.textContent = p.copy;
  caseStat1Lbl.textContent = p.stats[0].label;
  caseStat2Lbl.textContent = p.stats[1].label;
  caseHighlights.textContent = p.highlights;
  caseStack.textContent = p.stack;

  caseLinks.innerHTML = '';
  p.links.forEach((l) => {
    const a = document.createElement('a');
    a.href = l.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = l.primary ? 'action-primary' : 'action-secondary';
    a.textContent = l.label;
    caseLinks.appendChild(a);
  });

  root.classList.add('has-case');
  caseDossier.classList.add('is-open');
  caseDossier.setAttribute('aria-hidden', 'false');
  caseDossier.removeAttribute('inert');

  stage3d?.setOpenCase(i);
  animateCaseStats(p.stats);

  // Re-trigger stagger animation cleanly on case switch
  caseDossier.querySelectorAll('.case-stagger').forEach((el) => {
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = '';
  });

  requestAnimationFrame(() => caseClose.focus({ preventScroll: true }));
}

function toggleDrawer(type, triggerEl) {
  if (openOverlay === type) {
    closeAllOverlays();
    return;
  }
  lastTriggerEl = triggerEl;
  closeAllOverlays({ restoreFocus: false });
  openOverlay = type;

  if (type === 'profile') {
    profileDrawer.classList.add('is-open');
    profileDrawer.setAttribute('aria-hidden', 'false');
    profileDrawer.removeAttribute('inert');
    btnProfile.setAttribute('aria-expanded', 'true');
    profileDrawer.querySelector('.drawer-close').focus({ preventScroll: true });
  } else if (type === 'index') {
    renderIndexBody();
    indexDrawer.classList.add('is-open');
    indexDrawer.setAttribute('aria-hidden', 'false');
    indexDrawer.removeAttribute('inert');
    btnIndex.setAttribute('aria-expanded', 'true');
    tabFeatured.focus({ preventScroll: true });
  } else if (type === 'contact') {
    contactPopover.classList.add('is-open');
    contactPopover.setAttribute('aria-hidden', 'false');
    contactPopover.removeAttribute('inert');
    btnContact.setAttribute('aria-expanded', 'true');
    btnCopyEmail.focus({ preventScroll: true });
  }
}

btnProfile.addEventListener('click', () => toggleDrawer('profile', btnProfile));
btnIndex.addEventListener('click', () => toggleDrawer('index', btnIndex));
btnContact.addEventListener('click', () => toggleDrawer('contact', btnContact));

caseClose.addEventListener('click', () => closeAllOverlays());
caseDossier.querySelector('[data-close-case]').addEventListener('click', () => closeAllOverlays());

document.querySelectorAll('[data-close-overlay]').forEach((el) => {
  el.addEventListener('click', () => closeAllOverlays());
});

casePrev.addEventListener('click', () => {
  if (openCaseIndex >= 0) openCaseStudy(openCaseIndex - 1);
});
caseNext.addEventListener('click', () => {
  if (openCaseIndex >= 0) openCaseStudy(openCaseIndex + 1);
});

// Close contact popover when clicking outside
document.addEventListener('pointerdown', (e) => {
  if (openOverlay === 'contact' && !contactPopover.contains(e.target) && !btnContact.contains(e.target)) {
    closeAllOverlays();
  }
});

// Scroll Lock in Modals
function blockBackgroundScroll(e) {
  if (!openOverlay || openOverlay === 'contact') return;
  const scrollable = e.target.closest('.drawer-scroll, .case-panel');
  if (!scrollable) {
    e.preventDefault();
  }
}

window.addEventListener('wheel', blockBackgroundScroll, { passive: false });
window.addEventListener('touchmove', blockBackgroundScroll, { passive: false });

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && openOverlay) {
    e.preventDefault();
    closeAllOverlays();
    return;
  }

  if (openOverlay === 'case') {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      openCaseStudy(openCaseIndex + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      openCaseStudy(openCaseIndex - 1);
    }
    return;
  }

  if (!openOverlay && (document.activeElement === webglStage || document.activeElement === document.body)) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
      e.preventDefault();
      scrollToSlot(activeIndex + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      scrollToSlot(activeIndex - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      scrollToSlot(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      scrollToSlot(FEATURED_PROJECTS.length - 1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openCaseStudy(activeIndex, webglStage);
    }
  }
});

// Stage Drag-to-Scroll & Card Click
let dragDown = false;
let dragMoved = false;
let dragLastX = 0;
let dragLastY = 0;

webglStage.addEventListener('pointerdown', (e) => {
  if (openOverlay || e.button !== 0) return;
  dragDown = true;
  dragMoved = false;
  dragLastX = e.clientX;
  dragLastY = e.clientY;
});

window.addEventListener('pointermove', (e) => {
  if (!isTouchOnly) {
    pillTargetX = e.clientX + 18;
    pillTargetY = e.clientY + 18;
  }
  if (!dragDown) return;
  const dx = e.clientX - dragLastX;
  const dy = e.clientY - dragLastY;
  if (Math.hypot(dx, dy) > 5) {
    dragMoved = true;
    webglStage.classList.add('is-dragging');
  }
  if (dragMoved) {
    window.scrollBy(0, -(dy * 2.2 + dx * 1.4));
    dragLastX = e.clientX;
    dragLastY = e.clientY;
  }
});

window.addEventListener('pointerup', (e) => {
  if (!dragDown) return;
  const wasDragged = dragMoved;
  dragDown = false;
  dragMoved = false;
  webglStage.classList.remove('is-dragging');

  if (!wasDragged && !openOverlay && stage3d) {
    const hitIdx = stage3d.hitTestClientPoint(e.clientX, e.clientY);
    if (hitIdx >= 0) {
      openCaseStudy(hitIdx, webglStage);
    }
  }
});

// Scroll Sync & 170ms Snap
window.addEventListener(
  'scroll',
  () => {
    const p = getScrollProgress();
    stage3d?.setTarget(p);

    if (!hintDismissed && p > 0.05) {
      hintDismissed = true;
      scrollHint.classList.add('is-gone');
    }

    clearTimeout(snapTimer);
    snapTimer = setTimeout(() => {
      if (openOverlay) return;
      const rootRect = root.getBoundingClientRect();
      const isPinned = rootRect.top <= 0 && rootRect.bottom >= window.innerHeight - 2;
      const curP = getScrollProgress();
      if (isPinned && Math.abs(curP - Math.round(curP)) > 0.01) {
        scrollToSlot(Math.round(curP));
      }
    }, 170);
  },
  { passive: true }
);

// UI Loop syncing damped 3D disp + Follow Pill
function uiSyncTick() {
  requestAnimationFrame(uiSyncTick);

  const disp = stage3d ? stage3d.getDisp() : getScrollProgress();
  updateActiveUI(disp);

  if (!isTouchOnly) {
    const showPill = hoveredIdx >= 0 && !openOverlay && !dragDown;
    followPill.classList.toggle('is-visible', showPill);
    if (showPill) {
      if (pillCurrX < -500) {
        pillCurrX = pillTargetX;
        pillCurrY = pillTargetY;
      } else {
        pillCurrX += (pillTargetX - pillCurrX) * 0.22;
        pillCurrY += (pillTargetY - pillCurrY) * 0.22;
      }
      followPill.style.transform = `translate3d(${pillCurrX.toFixed(1)}px, ${pillCurrY.toFixed(1)}px, 0) scale(1)`;
    } else {
      followPill.style.transform = `translate3d(${pillCurrX.toFixed(1)}px, ${pillCurrY.toFixed(1)}px, 0) scale(0.6)`;
    }
  }
}

// Initialize Stage & Fonts
async function init() {
  buildCaptionAndMeter();
  buildContact();
  buildProfileDrawer();
  renderIndexBody();

  // First immediate canvas pass so textures exist immediately
  canvases = createAllCardCanvases(FEATURED_PROJECTS);

  try {
    stage3d = new OrbitalStage3D({
      container: webglStage,
      projects: FEATURED_PROJECTS,
      canvases,
      getTargetSlotRect: () => caseSlot.getBoundingClientRect(),
      onHoverChange: (idx) => {
        hoveredIdx = idx;
        webglStage.classList.toggle('is-hovering', idx >= 0 && !openOverlay);
        if (idx >= 0) {
          const p = FEATURED_PROJECTS[idx];
          followDot.style.background = p.accent;
          followName.textContent = p.name;
        }
      },
      onCardClick: (idx) => openCaseStudy(idx, webglStage),
    });
    stage3d.setTheme(root.getAttribute('data-theme') === 'light');
    stage3d.setTarget(getScrollProgress());
  } catch (err) {
    // Non-WebGL accessible fallback
    console.warn('WebGL unavailable, activating scroll-snap fallback:', err);
    root.classList.add('no-webgl');
    webglStage.hidden = true;
    fallbackGallery.hidden = false;

    canvases.forEach((canvas, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fallback-card';
      btn.setAttribute('aria-label', `Inspect ${FEATURED_PROJECTS[idx].name}`);
      btn.appendChild(canvas);
      btn.addEventListener('click', () => openCaseStudy(idx, btn));
      fallbackGallery.appendChild(btn);
    });
  }

  requestAnimationFrame(uiSyncTick);

  // Re-upload card textures once Space Grotesk & JetBrains Mono resolve
  try {
    await Promise.all([
      document.fonts.ready,
      document.fonts.load('700 64px "Space Grotesk"'),
      document.fonts.load('600 28px "JetBrains Mono"'),
    ]);
    FEATURED_PROJECTS.forEach((p, idx) => {
      renderCardCanvas(p, canvases[idx]);
    });
    stage3d?.refreshTextures();
  } catch {
    // Fallback font already drawn
  }
}

init();
