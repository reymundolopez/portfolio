import { translations } from './data/translations.js';

const PROOF_THEME_CLASSES = {
  lavender: {
    card: 'bg-[#efeefe]',
    quote: 'text-[#33365a]',
    body: 'text-[#33365a]'
  },
  mint: {
    card: 'bg-[#e6f6ee]',
    quote: 'text-[#23503b]',
    body: 'text-[#23503b]'
  },
  peach: {
    card: 'bg-[#fff0e8]',
    quote: 'text-[#5a3a2a]',
    body: 'text-[#5a3a2a]'
  },
  butter: {
    card: 'bg-[#fff7d9]',
    quote: 'text-[#54481a]',
    body: 'text-[#54481a]'
  }
};

let currentLang = 'en';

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
      btn.className = 'lang-btn px-2.5 py-1 rounded-full bg-white text-[#4f46e5] font-bold shadow-sm transition-all cursor-pointer';
    } else {
      btn.className = 'lang-btn px-2.5 py-1 rounded-full text-[#474a63] hover:text-[#14162b] font-semibold transition-all cursor-pointer';
    }
  });
}

function renderTrustStrip(trustStrip) {
  setText('trust-strip-label', trustStrip.label);
  const container = document.getElementById('trust-strip-orgs');
  if (!container) return;
  container.replaceChildren(
    ...trustStrip.orgs.map((name) => {
      const span = document.createElement('span');
      span.textContent = name;
      return span;
    })
  );
}

function renderProofGrid(proof) {
  setText('proof-heading', proof.heading);
  const grid = document.getElementById('proof-grid');
  if (!grid) return;

  grid.replaceChildren(
    ...proof.cards.map((card) => {
      const palette = PROOF_THEME_CLASSES[card.theme] || PROOF_THEME_CLASSES.lavender;
      const article = document.createElement('article');
      article.className = `proof-card rounded-[24px] ${palette.card} p-7 sm:p-9 flex flex-col justify-between gap-4`;

      const top = document.createElement('div');

      const quote = document.createElement('p');
      quote.className = `text-sm sm:text-[15px] font-medium ${palette.quote} mb-4`;
      quote.textContent = card.quote;

      const metric = document.createElement('div');
      metric.className = 'display-metric text-[#14162b] mb-3';
      metric.textContent = card.metric;

      const context = document.createElement('p');
      context.className = 'text-sm sm:text-[15px] font-bold text-[#14162b] mb-2.5';
      context.textContent = card.context;

      const body = document.createElement('p');
      body.className = `text-sm sm:text-[15px] ${palette.body} leading-relaxed`;
      body.textContent = card.body;

      top.append(quote, metric, context, body);
      article.appendChild(top);
      return article;
    })
  );
}

function renderExperience(experience) {
  setText('experience-heading', experience.heading);
  const rowsContainer = document.getElementById('experience-rows');
  if (rowsContainer) {
    rowsContainer.replaceChildren(
      ...experience.rows.map((row) => {
        const div = document.createElement('div');
        div.className = 'py-6 sm:py-7 border-b border-[#e6e6ef] grid grid-cols-1 md:grid-cols-[270px_1fr] gap-2 md:gap-8 items-baseline';

        const left = document.createElement('div');
        const company = document.createElement('h3');
        company.className = 'text-lg font-extrabold tracking-tight text-[#14162b]';
        company.textContent = row.company;

        const meta = document.createElement('p');
        meta.className = 'text-xs sm:text-sm font-semibold text-[#33308f] mt-0.5';
        meta.textContent = row.meta;

        left.append(company, meta);

        const summary = document.createElement('p');
        summary.className = 'text-sm sm:text-[15px] text-[#474a63] leading-relaxed';
        summary.textContent = row.summary;

        div.append(left, summary);
        return div;
      })
    );
  }

  setText('experience-earlier-label', experience.earlierLabel);
  setText('experience-earlier-list', experience.earlierList);
  setText('experience-cv-link', experience.cvLink);
  setText('experience-pdf-link', experience.pdfLink);
}

function renderBulletList(id, bullets, dotClass) {
  const ul = document.getElementById(id);
  if (!ul) return;

  ul.replaceChildren(
    ...bullets.map((text) => {
      const li = document.createElement('li');
      li.className = 'flex items-start gap-2.5';

      const dot = document.createElement('span');
      dot.className = `mt-2 w-1.5 h-1.5 rounded-full ${dotClass} shrink-0`;
      dot.setAttribute('aria-hidden', 'true');

      const span = document.createElement('span');
      span.textContent = text;

      li.append(dot, span);
      return li;
    })
  );
}

function renderWorkWithMe(workWithMe) {
  setText('work-heading', workWithMe.heading);

  const ft = workWithMe.fullTime;
  setText('work-ft-eyebrow', ft.eyebrow);
  setText('work-ft-title', ft.title);
  setText('work-ft-subtitle', ft.subtitle);
  renderBulletList('work-ft-bullets', ft.bullets, 'bg-white/70');
  setText('work-ft-cta', ft.cta);
  const ftCta = document.getElementById('work-ft-cta');
  if (ftCta) {
    ftCta.setAttribute(
      'href',
      `mailto:me@reymundolopez.com?subject=${encodeURIComponent(ft.mailSubject)}&body=${encodeURIComponent(ft.mailBody)}`
    );
  }

  const con = workWithMe.consulting;
  setText('work-con-eyebrow', con.eyebrow);
  setText('work-con-title', con.title);
  setText('work-con-subtitle', con.subtitle);
  renderBulletList('work-con-bullets', con.bullets, 'bg-[#4f46e5]');
  setText('work-con-cta', con.cta);
  const conCta = document.getElementById('work-con-cta');
  if (conCta) {
    conCta.setAttribute(
      'href',
      `mailto:me@reymundolopez.com?subject=${encodeURIComponent(con.mailSubject)}&body=${encodeURIComponent(con.mailBody)}`
    );
  }
}

function renderPageContent() {
  const t = translations[currentLang];

  document.title = t.meta.title;
  const metaDesc = document.getElementById('meta-description');
  if (metaDesc) {
    metaDesc.setAttribute('content', t.meta.description);
  }

  // Header & Drawer Navigation
  setText('nav-brand', t.nav.brand);
  setText('nav-link-proof', t.nav.proof);
  setText('nav-link-experience', t.nav.experience);
  setText('nav-link-work', t.nav.workWithMe);
  setText('nav-link-cv', t.nav.cv);
  setText('nav-cta', t.nav.letsTalk);

  setText('drawer-link-proof', t.nav.proof);
  setText('drawer-link-experience', t.nav.experience);
  setText('drawer-link-work', t.nav.workWithMe);
  setText('drawer-link-cv', t.nav.cv);
  setText('drawer-lang-label', t.nav.languageLabel);
  setText('drawer-cta', t.nav.letsTalk);

  const openBtn = document.getElementById('mobile-menu-open');
  if (openBtn) openBtn.setAttribute('aria-label', t.nav.menuOpen);
  const closeBtn = document.getElementById('mobile-menu-close');
  if (closeBtn) closeBtn.setAttribute('aria-label', t.nav.menuClose);

  // WhatsApp direct URL with localized message
  const waHref = `https://wa.me/524767280600?text=${encodeURIComponent(t.hero.waPrefilled)}`;
  ['nav-cta', 'drawer-cta', 'hero-cta-primary', 'contact-card-whatsapp'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('href', waHref);
  });

  // Hero
  const portrait = document.getElementById('hero-portrait');
  if (portrait) portrait.setAttribute('alt', t.hero.portraitAlt);
  setText('hero-role-pill', t.hero.rolePill);
  setText('hero-title', t.hero.title);
  setText('hero-lead', t.hero.lead);
  setText('hero-cta-primary', t.hero.ctaPrimary);
  setText('hero-cta-linkedin', t.hero.ctaLinkedIn);
  setText('hero-cta-cv', t.hero.ctaCv);

  // Trust strip
  renderTrustStrip(t.trustStrip);

  // Spotlight (AakPay MX)
  setText('spotlight-eyebrow', t.spotlight.eyebrow);
  setText('spotlight-partners', t.spotlight.partners);
  setText('spotlight-title', t.spotlight.title);
  setText('spotlight-lead', t.spotlight.lead);
  setText('spotlight-biz-label', `${t.spotlight.bizLabel}:`);
  setText('spotlight-biz-text', t.spotlight.bizText);
  setText('spotlight-dev-label', `${t.spotlight.devLabel}:`);
  setText('spotlight-dev-text', t.spotlight.devText);
  setText('spotlight-try-live', t.spotlight.tryLive);
  setText('spotlight-watch-demo', t.spotlight.watchDemo);
  setText('spotlight-terminal-label', t.spotlight.terminalLabel);
  setText('spotlight-terminal-tag', t.spotlight.terminalTag);

  // Proof grid
  renderProofGrid(t.proof);

  // Experience
  renderExperience(t.experience);

  // Work with me
  renderWorkWithMe(t.workWithMe);

  // Contact Banner
  setText('contact-heading', t.contact.heading);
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

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'language_switch', { language: lang });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  currentLang = detectInitialLanguage();
  document.documentElement.lang = currentLang;
  renderPageContent();
  updateToggleButtons();

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang-btn');
      setLanguage(lang);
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

    // Light-dismiss when tapping outside the sheet panel (on the dialog backdrop)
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
