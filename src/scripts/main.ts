import { COPY, INSTALL_CMD, type Lang } from '../data/site';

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

function renderList(el: HTMLElement | null, items: readonly string[]): void {
  if (!el) return;
  el.replaceChildren(
    ...items.map((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      return li;
    }),
  );
}

function renderLayers(el: HTMLElement | null, layers: readonly { name: string; desc: string }[]): void {
  if (!el) return;
  el.replaceChildren(
    ...layers.map((layer) => {
      const row = document.createElement('div');
      row.className = 'layer-row';
      const name = document.createElement('span');
      name.className = 'layer-name';
      name.textContent = layer.name;
      const desc = document.createElement('span');
      desc.className = 'layer-desc';
      desc.textContent = layer.desc;
      row.append(name, desc);
      return row;
    }),
  );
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

  renderLayers(document.getElementById('layer-list'), dict.layers);
  renderList(document.getElementById('interop-verified-list'), dict.interopVerified);
  renderList(document.getElementById('interop-limits-list'), dict.interopLimits);
  renderFocus(document.getElementById('focus-items'), dict.focusItems);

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

async function sha1Hex(bytes: Uint8Array): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-1', bytes as BufferSource);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function initHashDemo(): void {
  const input = document.getElementById('hash-input') as HTMLTextAreaElement | null;
  const headerEl = document.getElementById('hash-header');
  const digestEl = document.getElementById('hash-digest');
  if (!input || !headerEl || !digestEl) return;

  const encoder = new TextEncoder();
  let latestDigest = '';
  let reqId = 0;

  const update = async (): Promise<void> => {
    const id = ++reqId;
    const text = input.value;
    const body = encoder.encode(text);
    const headerStr = `blob ${body.byteLength}\0`;
    const headerBytes = encoder.encode(headerStr);
    const full = new Uint8Array(headerBytes.byteLength + body.byteLength);
    full.set(headerBytes, 0);
    full.set(body, headerBytes.byteLength);

    const preview = text.length > 48 ? `${text.slice(0, 48)}...` : text;
    headerEl.textContent = `blob ${body.byteLength}\\0${preview}`;

    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const hex = await sha1Hex(full);
      if (id !== reqId) return;
      latestDigest = hex;
      digestEl.textContent = hex;
    } else {
      digestEl.textContent = 'Web Crypto unavailable';
    }
  };

  input.addEventListener('input', () => {
    void update();
  });

  bindCopyButton(
    document.getElementById('copy-hash-btn'),
    () => latestDigest,
    () => COPY[currentLang].copied,
    () => COPY[currentLang].copy,
  );

  void update();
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
    btn.textContent = getCopiedLabel();
    if (timer) window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      delete btn.dataset.copied;
      btn.textContent = getIdleLabel();
    }, 1600);
  });
}

function initTabs(): void {
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  if (tabs.length === 0) return;

  const activate = (target: HTMLButtonElement): void => {
    for (const tab of tabs) {
      const selected = tab === target;
      tab.setAttribute('aria-selected', String(selected));
      const panelId = tab.getAttribute('aria-controls');
      if (panelId) {
        const panel = document.getElementById(panelId);
        if (panel) panel.hidden = !selected;
      }
    }
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        const next = tabs[(index + 1) % tabs.length];
        next.focus();
        activate(next);
      } else if (e.key === 'ArrowLeft') {
        const prev = tabs[(index - 1 + tabs.length) % tabs.length];
        prev.focus();
        activate(prev);
      }
    });
  });
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

function initPwa(): void {
  if ('serviceWorker' in navigator) {
    const register = (): void => {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
        // Ignore registration failure on unsupported or non-secure origins.
      });
    };

    if (document.readyState === 'complete') {
      register();
    } else {
      window.addEventListener('load', register, { once: true });
    }
  }

  const installBtn = document.getElementById('install-pwa-btn') as HTMLButtonElement | null;
  if (!installBtn) return;

  let deferredPrompt: BeforeInstallPromptEvent | null = null;

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e as BeforeInstallPromptEvent;
    installBtn.hidden = false;
  });

  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    const promptEvent = deferredPrompt;
    deferredPrompt = null;
    installBtn.hidden = true;
    try {
      await promptEvent.prompt();
      await promptEvent.userChoice;
    } catch {
      // Prompt may be rejected if already consumed or cancelled by the browser.
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    installBtn.hidden = true;
  });
}

initLangToggle();
initHashDemo();
initTabs();
initPwa();

bindCopyButton(
  document.getElementById('copy-install-btn'),
  () => INSTALL_CMD,
  () => COPY[currentLang].copied,
  () => COPY[currentLang].copy,
);

bindCopyButton(
  document.getElementById('copy-email-btn'),
  () => EMAIL,
  () => COPY[currentLang].footerEmailCopied,
  () => EMAIL,
);
