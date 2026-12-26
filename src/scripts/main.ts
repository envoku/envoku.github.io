import { COPY, PROJECTS, type Lang } from '../data/site';
import { initPwa } from './pwa';

const STORAGE_KEY = 'envoku-lang';
const EMAIL = 'envoku@icloud.com';

let currentLang: Lang = 'en';

function getSavedLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'zh') return saved;
  } catch {
    // Ignore storage failures in restricted contexts.
  }
  return 'en';
}

function renderFocus(el: HTMLElement | null, items: readonly string[]): void {
  if (!el) return;
  el.replaceChildren(
    ...items.map((text) => {
      const item = document.createElement('div');
      item.className = 'focus-item';
      item.textContent = text;
      return item;
    }),
  );
}

function applyLang(lang: Lang): void {
  currentLang = lang;
  const dict = COPY[lang];
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = dict.pageTitle;

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n as keyof typeof dict | undefined;
    if (!key) return;
    const val = dict[key];
    if (typeof val === 'string') {
      el.textContent = val;
    }
  });

  renderFocus(document.getElementById('focus-items'), dict.focusItems);

  PROJECTS.forEach((project) => {
    const heroTagEl = document.querySelector<HTMLElement>(`[data-project-tag-hero="${project.id}"]`);
    if (heroTagEl) heroTagEl.textContent = project.tag[lang];
    const tagEl = document.querySelector<HTMLElement>(`[data-project-tag="${project.id}"]`);
    if (tagEl) tagEl.textContent = project.tag[lang];
    const summaryEl = document.querySelector<HTMLElement>(`[data-project-summary="${project.id}"]`);
    if (summaryEl) summaryEl.textContent = project.summary[lang];
  });

  document.querySelectorAll<HTMLElement>('[data-label-en]').forEach((el) => {
    const label = lang === 'zh' ? el.dataset.labelZh : el.dataset.labelEn;
    if (label) {
      el.setAttribute('aria-label', label);
      el.setAttribute('title', label);
    }
  });

  document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.langBtn === lang));
  });

  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage failures.
  }
}

function initLangToggle(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.langBtn;
      if (lang === 'en' || lang === 'zh') {
        applyLang(lang);
      }
    });
  });

  const saved = getSavedLang();
  if (saved !== 'en') {
    applyLang(saved);
  }
}

function bindCopyButton(
  btn: HTMLElement | null,
  getText: () => string,
  getCopiedLabel: () => string,
  getIdleLabel: () => string,
): void {
  if (!btn) return;
  let timer: number | undefined;

  btn.addEventListener('click', async () => {
    const text = getText();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }

    btn.dataset.copied = 'true';
    const copiedLabel = getCopiedLabel();
    btn.setAttribute('aria-label', copiedLabel);
    btn.setAttribute('title', copiedLabel);
    if (timer) window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      delete btn.dataset.copied;
      const idleLabel = getIdleLabel();
      btn.setAttribute('aria-label', idleLabel);
      btn.setAttribute('title', idleLabel);
    }, 1600);
  });
}

initLangToggle();
initPwa();

bindCopyButton(
  document.getElementById('copy-email-btn'),
  () => EMAIL,
  () => COPY[currentLang].footerEmailCopied,
  () => EMAIL,
);
