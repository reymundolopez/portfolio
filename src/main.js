import { translations } from './data/translations.js';

let currentLang = 'en';
let activeAakPayTab = 'businesses';

function detectInitialLanguage() {
  const saved = localStorage.getItem('preferred_lang');
  if (saved === 'en' || saved === 'es') {
    return saved;
  }
  const browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
  return browserLang.startsWith('es') ? 'es' : 'en';
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el && text !== undefined) {
    el.textContent = text;
  }
}

function updateToggleButtons() {
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const isActive = btn.getAttribute('data-lang-btn') === currentLang;
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    if (isActive) {
      btn.className = 'lang-btn px-2.5 py-1 rounded-[3px] bg-white text-[#0c0c0e] font-semibold border border-[#e4e4e7]/80 transition-all cursor-pointer';
    } else {
      btn.className = 'lang-btn px-2.5 py-1 rounded-[3px] text-[#52525b] hover:text-[#0c0c0e] font-medium transition-all cursor-pointer';
    }
  });
}

function setAakPayTab(tabKey) {
  if (tabKey !== 'businesses' && tabKey !== 'developers') return;
  activeAakPayTab = tabKey;

  const bizBtn = document.getElementById('tab-btn-businesses');
  const devBtn = document.getElementById('tab-btn-developers');
  const bizPanel = document.getElementById('tab-panel-businesses');
  const devPanel = document.getElementById('tab-panel-developers');

  const isBiz = tabKey === 'businesses';

  if (bizBtn && devBtn) {
    bizBtn.setAttribute('aria-selected', isBiz ? 'true' : 'false');
    devBtn.setAttribute('aria-selected', isBiz ? 'false' : 'true');
    bizBtn.className = isBiz
      ? 'aakpay-tab px-3.5 py-2 rounded-[3px] text-xs font-medium transition-colors cursor-pointer bg-white text-[#0c0c0e]'
      : 'aakpay-tab px-3.5 py-2 rounded-[3px] text-xs font-medium transition-colors cursor-pointer text-white/75 hover:text-white';
    devBtn.className = !isBiz
      ? 'aakpay-tab px-3.5 py-2 rounded-[3px] text-xs font-medium transition-colors cursor-pointer bg-white text-[#0c0c0e]'
      : 'aakpay-tab px-3.5 py-2 rounded-[3px] text-xs font-medium transition-colors cursor-pointer text-white/75 hover:text-white';
  }

  if (bizPanel && devPanel) {
    bizPanel.hidden = !isBiz;
    devPanel.hidden = isBiz;
  }
}

function renderHeroMetrics(metrics) {
  const strip = document.getElementById('hero-metrics-strip');
  if (!strip) return;

  strip.replaceChildren(
    ...metrics.map((m) => {
      const cell = document.createElement('div');
      cell.className = 'bg-white p-5 sm:p-6';

      const val = document.createElement('div');
      val.className = 'swiss-strip-metric text-[#0c0c0e] mb-1';
      val.textContent = m.value;

      const label = document.createElement('div');
      label.className = 'text-xs sm:text-[13px] text-[#52525b]';
      label.textContent = m.label;

      cell.append(val, label);
      return cell;
    })
  );
}

function renderFeatured(featured) {
  setText('featured-index', featured.index);
  setText('featured-badge', featured.badge);
  setText('featured-title', featured.title);
  setText('featured-pitch', featured.pitch);
  setText('featured-try-live', featured.tryLive);
  setText('featured-watch-demo', featured.watchDemo);
  setText('tab-btn-businesses', featured.tabBusinesses);
  setText('tab-btn-developers', featured.tabDevelopers);
  setText('featured-biz-title', featured.bizPanelTitle);
  setText('featured-dev-summary', featured.devSummary);
  setText('featured-dev-caption', featured.devPanelCaption);

  const bizList = document.getElementById('featured-biz-bullets');
  if (bizList) {
    bizList.replaceChildren(
      ...featured.bizBullets.map((item) => {
        const li = document.createElement('li');
        li.className = 'flex items-start gap-2.5';

        const dot = document.createElement('span');
        dot.className = 'mt-2 w-1.5 h-1.5 rounded-full bg-[#5eead4] shrink-0';
        dot.setAttribute('aria-hidden', 'true');

        const wrap = document.createElement('span');
        const strong = document.createElement('strong');
        strong.className = 'font-semibold text-white';
        strong.textContent = `${item.label} `;

        wrap.append(strong, document.createTextNode(item.text));
        li.append(dot, wrap);
        return li;
      })
    );
  }
}

function renderTrackRecord(track) {
  setText('track-index', track.index);
  setText('track-heading', track.heading);

  const grid = document.getElementById('track-grid');
  if (!grid) return;

  grid.replaceChildren(
    ...track.cards.map((card) => {
      const article = document.createElement('article');
      article.className = 'track-card rounded-2xl bg-white border border-[#e4e4e7] p-6 sm:p-8 flex flex-col justify-between gap-4';

      const top = document.createElement('div');

      const tag = document.createElement('p');
      tag.className = 'font-mono text-[11px] font-medium tracking-wider uppercase text-[#0f766e] mb-3';
      tag.textContent = card.tag;

      const metric = document.createElement('div');
      metric.className = 'swiss-metric text-[#0c0c0e] mb-3';
      metric.textContent = card.metric;

      const context = document.createElement('p');
      context.className = 'text-sm sm:text-[15px] font-semibold text-[#0c0c0e] mb-2';
      context.textContent = card.context;

      const body = document.createElement('p');
      body.className = 'text-sm text-[#52525b] leading-relaxed';
      body.textContent = card.body;

      top.append(tag, metric, context, body);
      article.appendChild(top);
      return article;
    })
  );
}

function renderExperience(exp) {
  setText('exp-index', exp.index);
  setText('exp-heading', exp.heading);
  setText('exp-intro', exp.intro);

  const rows = document.getElementById('exp-rows');
  if (rows) {
    rows.replaceChildren(
      ...exp.rows.map((row) => {
        const item = document.createElement('div');
        item.className = 'py-5 sm:py-6 border-b border-[#e4e4e7] space-y-2';

        const header = document.createElement('div');
        header.className = 'flex flex-col sm:flex-row sm:items-baseline justify-between gap-1';

        const left = document.createElement('div');
        left.className = 'flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5';

        const company = document.createElement('h3');
        company.className = 'text-base sm:text-lg font-bold tracking-tight text-[#0c0c0e]';
        company.textContent = row.company;

        const role = document.createElement('span');
        role.className = 'text-sm font-medium text-[#0f766e]';
        role.textContent = row.role;

        left.append(company, role);

        const period = document.createElement('span');
        period.className = 'font-mono text-xs text-[#52525b] shrink-0';
        period.textContent = row.period;

        header.append(left, period);

        const summary = document.createElement('p');
        summary.className = 'text-sm text-[#52525b] leading-relaxed';
        summary.textContent = row.summary;

        item.append(header, summary);
        return item;
      })
    );
  }

  setText('exp-earlier-label', exp.earlierLabel);
  setText('exp-earlier-text', exp.earlierText);
  setText('exp-cv-link', exp.cvLink);
  setText('exp-pdf-link', exp.pdfLink);
}

function renderBulletList(id, bullets) {
  const ul = document.getElementById(id);
  if (!ul) return;

  ul.replaceChildren(
    ...bullets.map((text) => {
      const li = document.createElement('li');
      li.className = 'flex items-start gap-2.5';

      const dash = document.createElement('span');
      dash.className = 'font-mono text-xs text-[#0f766e] mt-0.5 shrink-0';
      dash.setAttribute('aria-hidden', 'true');
      dash.textContent = '—';

      const span = document.createElement('span');
      span.textContent = text;

      li.append(dash, span);
      return li;
    })
  );
}

function renderEngagement(eng) {
  setText('eng-index', eng.index);
  setText('eng-heading', eng.heading);

  setText('eng-left-eyebrow', eng.left.eyebrow);
  setText('eng-left-title', eng.left.title);
  setText('eng-left-subtitle', eng.left.subtitle);
  renderBulletList('eng-left-bullets', eng.left.bullets);
  setText('eng-left-cta', eng.left.cta);
  const leftCta = document.getElementById('eng-left-cta');
  if (leftCta) {
    leftCta.setAttribute(
      'href',
      `mailto:me@reymundolopez.com?subject=${encodeURIComponent(eng.left.mailSubject)}&body=${encodeURIComponent(eng.left.mailBody)}`
    );
  }

  setText('eng-right-eyebrow', eng.right.eyebrow);
  setText('eng-right-title', eng.right.title);
  setText('eng-right-subtitle', eng.right.subtitle);
  renderBulletList('eng-right-bullets', eng.right.bullets);
  setText('eng-right-cta', eng.right.cta);
  const rightCta = document.getElementById('eng-right-cta');
  if (rightCta) {
    rightCta.setAttribute(
      'href',
      `mailto:me@reymundolopez.com?subject=${encodeURIComponent(eng.right.mailSubject)}&body=${encodeURIComponent(eng.right.mailBody)}`
    );
  }
}

function renderPageContent() {
  const t = translations[currentLang];

  document.title = t.meta.title;
  const metaDesc = document.getElementById('meta-description');
  if (metaDesc) metaDesc.setAttribute('content', t.meta.description);

  // Navigation & Drawer
  setText('nav-brand', t.nav.brand);
  setText('nav-link-work', t.nav.work);
  setText('nav-link-experience', t.nav.experience);
  setText('nav-link-engagement', t.nav.engagement);
  setText('nav-link-cv', t.nav.cv);
  setText('nav-cta', t.nav.letsTalk);

  setText('drawer-link-work', t.nav.work);
  setText('drawer-link-experience', t.nav.experience);
  setText('drawer-link-engagement', t.nav.engagement);
  setText('drawer-link-cv', t.nav.cv);
  setText('drawer-lang-label', t.nav.languageLabel);
  setText('drawer-cta', t.nav.letsTalk);

  const openBtn = document.getElementById('mobile-menu-open');
  if (openBtn) openBtn.setAttribute('aria-label', t.nav.menuOpen);
  const closeBtn = document.getElementById('mobile-menu-close');
  if (closeBtn) closeBtn.setAttribute('aria-label', t.nav.menuClose);

  // WhatsApp direct links
  const waHref = `https://wa.me/524767280600?text=${encodeURIComponent(t.hero.waPrefilled)}`;
  ['nav-cta', 'drawer-cta', 'hero-cta-whatsapp', 'contact-card-whatsapp'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('href', waHref);
  });

  // Hero
  const portrait = document.getElementById('hero-portrait');
  if (portrait) portrait.setAttribute('alt', t.hero.portraitAlt);
  setText('hero-identity-role', t.hero.identityRole);
  setText('hero-availability', t.hero.availability);
  setText('hero-headline-lead', t.hero.headlineLead);
  setText('hero-headline-accent', t.hero.headlineAccent);
  setText('hero-lead', t.hero.lead);
  setText('hero-cta-whatsapp', t.hero.ctaWhatsApp);
  setText('hero-cta-email', t.hero.ctaEmail);
  setText('hero-link-linkedin', t.hero.linkLinkedIn);
  setText('hero-link-github', t.hero.linkGitHub);
  setText('hero-link-cv', t.hero.linkCv);
  renderHeroMetrics(t.hero.metrics);

  // Sections
  renderFeatured(t.featured);
  renderTrackRecord(t.trackRecord);
  renderExperience(t.experience);
  renderEngagement(t.engagement);

  // Contact Card
  setText('contact-index', t.contact.index);
  setText('contact-heading-lead', t.contact.headingLead);
  setText('contact-heading-accent', t.contact.headingAccent);
  setText('contact-availability', t.contact.availability);
  setText('contact-wa-label', t.contact.whatsapp.label);
  setText('contact-wa-value', t.contact.whatsapp.value);
  setText('contact-email-label', t.contact.email.label);
  setText('contact-email-value', t.contact.email.value);
  setText('contact-li-label', t.contact.linkedin.label);
  setText('contact-li-value', t.contact.linkedin.value);
  setText('contact-gh-label', t.contact.github.label);
  setText('contact-gh-value', t.contact.github.value);
}

export function setLanguage(lang) {
  if (lang !== 'en' && lang !== 'es') return;
  currentLang = lang;
  localStorage.setItem('preferred_lang', lang);
  document.documentElement.lang = lang;
  renderPageContent();
  updateToggleButtons();
  setAakPayTab(activeAakPayTab);

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'language_switch', { language: lang });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  currentLang = detectInitialLanguage();
  document.documentElement.lang = currentLang;
  renderPageContent();
  updateToggleButtons();
  setAakPayTab(activeAakPayTab);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setLanguage(btn.getAttribute('data-lang-btn'));
    });
  });

  // Interactive AakPay MX 2-tab switcher
  const tabBtns = Array.from(document.querySelectorAll('.aakpay-tab'));
  tabBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      setAakPayTab(btn.getAttribute('data-aakpay-tab'));
    });
    btn.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        const nextIdx = (idx + 1) % tabBtns.length;
        const nextBtn = tabBtns[nextIdx];
        setAakPayTab(nextBtn.getAttribute('data-aakpay-tab'));
        nextBtn.focus();
      }
    });
  });

  // Native <dialog> mobile navigation sheet
  const dialog = document.getElementById('mobile-nav-dialog');
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');

  if (dialog && openBtn && closeBtn) {
    const openSheet = () => {
      if (!dialog.open) {
        dialog.showModal();
        openBtn.setAttribute('aria-expanded', 'true');
      }
    };

    const closeSheet = () => {
      if (dialog.open) {
        dialog.close();
      }
    };

    openBtn.addEventListener('click', openSheet);
    closeBtn.addEventListener('click', closeSheet);

    dialog.addEventListener('click', (event) => {
      const rect = dialog.getBoundingClientRect();
      const clickedOutside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;
      if (clickedOutside) {
        closeSheet();
      }
    });

    dialog.addEventListener('close', () => {
      openBtn.setAttribute('aria-expanded', 'false');
    });

    dialog.querySelectorAll('nav a, #drawer-cta').forEach((link) => {
      link.addEventListener('click', closeSheet);
    });
  }
});
