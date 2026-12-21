import { initPwa } from './pwa';

const STORAGE_KEY = 'envoku-lang';

function syncDynamicLabels(lang: 'en' | 'zh'): void {
  const shell = document.querySelector<HTMLElement>('[data-title-en]');
  if (shell) {
    const nextTitle = lang === 'zh' ? shell.dataset.titleZh : shell.dataset.titleEn;
    if (nextTitle) document.title = nextTitle;
  }

  document.querySelectorAll<HTMLButtonElement>('.code-block .copy-mini').forEach((btn) => {
    if (btn.dataset.copied === 'true') {
      btn.textContent = lang === 'zh' ? '已复制' : 'Copied';
    } else {
      btn.textContent = lang === 'zh' ? '复制' : 'Copy';
    }
  });
}

function applyLang(lang: 'en' | 'zh'): void {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.langBtn === lang));
  });
  syncDynamicLabels(lang);
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors.
  }
}

function initLangToggle(): void {
  const initial: 'en' | 'zh' = document.documentElement.lang === 'zh-CN' ? 'zh' : 'en';
  syncDynamicLabels(initial);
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

function enhanceTables(): void {
  document.querySelectorAll<HTMLTableElement>('.doc-md table').forEach((table) => {
    if (table.parentElement?.classList.contains('doc-table-wrap')) return;
    const wrap = document.createElement('div');
    wrap.className = 'doc-table-wrap';
    table.parentNode?.insertBefore(wrap, table);
    wrap.appendChild(table);
    table.classList.add('doc-table');
  });
}

function enhanceCodeBlocks(): void {
  document.querySelectorAll<HTMLPreElement>('.doc-md pre').forEach((pre) => {
    if (pre.parentElement?.classList.contains('code-block')) return;
    const wrap = document.createElement('div');
    wrap.className = 'code-block';
    pre.parentNode?.insertBefore(wrap, pre);
    wrap.appendChild(pre);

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

    wrap.appendChild(btn);
  });
}

enhanceTables();
enhanceCodeBlocks();
initLangToggle();
initMobileMenu();
initPwa();
