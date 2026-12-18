import { cvData } from './data/cvData.js';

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

function renderRoleBlocks(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.replaceChildren(
    ...items.map((item) => {
      const article = document.createElement('article');
      article.className = 'cv-role pt-5 first:pt-0 border-t border-[#e4e4e7] first:border-t-0';

      const h3 = document.createElement('h3');
      h3.className = 'text-[15px] sm:text-base font-bold text-[#0c0c0e] leading-snug';
      h3.textContent = item.heading;

      const subline = document.createElement('p');
      subline.className = 'font-mono text-xs text-[#0f766e] mt-1 mb-2.5';
      subline.textContent = item.subline;

      const ul = document.createElement('ul');
      ul.className = 'list-disc list-outside pl-5 space-y-1.5 text-[13.5px] sm:text-sm text-[#52525b] leading-relaxed marker:text-[#0f766e]';

      item.bullets.forEach((b) => {
        const li = document.createElement('li');
        const strong = document.createElement('strong');
        strong.className = 'font-semibold text-[#0c0c0e]';
        strong.textContent = `${b.lead} `;
        li.append(strong, document.createTextNode(b.text));
        ul.appendChild(li);
      });

      article.append(h3, subline, ul);
      return article;
    })
  );
}

function renderSkills(categories) {
  const list = document.getElementById('cv-skills-list');
  if (!list) return;

  list.replaceChildren(
    ...categories.map((cat) => {
      const li = document.createElement('li');
      li.className = 'text-[13.5px] sm:text-sm text-[#52525b] leading-relaxed';

      const strong = document.createElement('strong');
      strong.className = 'font-semibold text-[#0c0c0e]';
      strong.textContent = `${cat.label}: `;

      li.append(strong, document.createTextNode(cat.items));
      return li;
    })
  );
}

function renderEducation(items) {
  const list = document.getElementById('cv-edu-list');
  if (!list) return;

  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      li.className = 'text-[13.5px] sm:text-sm text-[#52525b] leading-relaxed';

      const strong = document.createElement('strong');
      strong.className = 'font-semibold text-[#0c0c0e]';
      strong.textContent = `${item.lead} `;

      li.append(strong, document.createTextNode(item.text));
      return li;
    })
  );
}

function updateToggleButtons() {
  document.querySelectorAll('.cv-lang-btn').forEach((btn) => {
    const isActive = btn.getAttribute('data-lang-btn') === currentLang;
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    if (isActive) {
      btn.className = 'cv-lang-btn px-2.5 py-1 rounded-[3px] bg-white text-[#0c0c0e] font-semibold border border-[#e4e4e7]/80 transition-all cursor-pointer';
    } else {
      btn.className = 'cv-lang-btn px-2.5 py-1 rounded-[3px] text-[#52525b] hover:text-[#0c0c0e] font-medium transition-all cursor-pointer';
    }
  });
}

function renderCv() {
  const d = cvData[currentLang];

  document.title = d.metaTitle;
  const metaDesc = document.getElementById('cv-meta-description');
  if (metaDesc) metaDesc.setAttribute('content', d.metaDescription);

  setText('cv-back-link', d.ui.backLink);
  setText('cv-print-btn-text', d.ui.printBtn);
  setText('cv-static-pdf-text', d.ui.downloadPdf);

  setText('cv-name', d.header.name);
  setText('cv-role', d.header.role);
  setText('cv-contact-location', d.header.location);

  setText('cv-summary-title', d.summary.title);
  setText('cv-summary-text', d.summary.text);

  setText('cv-skills-title', d.skills.title);
  renderSkills(d.skills.categories);

  setText('cv-exp-title', d.experience.title);
  renderRoleBlocks('cv-experience-list', d.experience.roles);

  setText('cv-projects-title', d.projects.title);
  renderRoleBlocks('cv-projects-list', d.projects.items);

  setText('cv-edu-title', d.education.title);
  renderEducation(d.education.items);
}

function setLanguage(lang) {
  if (lang !== 'en' && lang !== 'es') return;
  currentLang = lang;
  localStorage.setItem('preferred_lang', lang);
  document.documentElement.lang = lang;
  renderCv();
  updateToggleButtons();
}

document.addEventListener('DOMContentLoaded', () => {
  currentLang = detectInitialLanguage();
  document.documentElement.lang = currentLang;
  renderCv();
  updateToggleButtons();

  document.querySelectorAll('.cv-lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setLanguage(btn.getAttribute('data-lang-btn'));
    });
  });

  const printBtn = document.getElementById('cv-print-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
});
