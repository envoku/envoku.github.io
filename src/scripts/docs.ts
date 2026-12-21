const STORAGE_KEY = 'envoku-lang';

function applyLang(lang: 'en' | 'zh'): void {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.langBtn === lang));
  });
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors.
  }
}

function initLangToggle(): void {
  const initial: 'en' | 'zh' = document.documentElement.lang === 'zh-CN' ? 'zh' : 'en';
  document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.langBtn === initial));
    btn.addEventListener('click', () => {
      const lang = btn.dataset.langBtn;
      if (lang === 'en' || lang === 'zh') {
        applyLang(lang);
      }
    });
  });
}

function initMobileMenu(): void {
  const btn = document.getElementById('docs-menu-btn');
  const sidebar = document.getElementById('docs-sidebar');
  if (!btn || !sidebar) return;

  btn.addEventListener('click', () => {
    const open = sidebar.dataset.open === 'true';
    sidebar.dataset.open = String(!open);
    btn.setAttribute('aria-expanded', String(!open));
  });
}

function initCodeCopy(): void {
  document.querySelectorAll<HTMLElement>('.code-block').forEach((block) => {
    const pre = block.querySelector('pre');
    if (!pre) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-mini';
    btn.textContent = document.documentElement.lang === 'zh-CN' ? '复制' : 'Copy';

    let timer: number | undefined;
    btn.addEventListener('click', async () => {
      const text = pre.textContent ?? '';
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
      const isZh = document.documentElement.lang === 'zh-CN';
      btn.dataset.copied = 'true';
      btn.textContent = isZh ? '已复制' : 'Copied';
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        delete btn.dataset.copied;
        btn.textContent = document.documentElement.lang === 'zh-CN' ? '复制' : 'Copy';
      }, 1500);
    });

    block.appendChild(btn);
  });
}

function initCommandFilter(): void {
  const input = document.getElementById('cmd-filter') as HTMLInputElement | null;
  const countEl = document.getElementById('cmd-count');
  if (!input) return;

  const rows = Array.from(document.querySelectorAll<HTMLElement>('[data-cmd-row]'));
  const groups = Array.from(document.querySelectorAll<HTMLElement>('[data-cmd-group]'));

  const update = (): void => {
    const q = input.value.trim().toLowerCase();
    let visible = 0;

    rows.forEach((row) => {
      const match = !q || (row.dataset.search ?? '').includes(q);
      row.hidden = !match;
      if (match) visible++;
    });

    groups.forEach((group) => {
      const hasVisible = group.querySelectorAll('[data-cmd-row]:not([hidden])').length > 0;
      group.hidden = !hasVisible;
    });

    if (countEl) {
      countEl.textContent = `${visible} / ${rows.length}`;
    }
  };

  input.addEventListener('input', update);
  update();
}

function initSw(): void {
  if (!('serviceWorker' in navigator)) return;
  const register = (): void => {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
  };
  if (document.readyState === 'complete') {
    register();
  } else {
    window.addEventListener('load', register, { once: true });
  }
}

initLangToggle();
initMobileMenu();
initCodeCopy();
initCommandFilter();
initSw();
