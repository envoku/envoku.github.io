interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

type ToastState = 'idle' | 'checking' | 'ready' | 'updating' | 'uptodate' | 'done' | 'error';

const TEXT = {
  en: {
    checking: 'Checking for updates',
    ready: 'New version ready (｡•̀ᴗ-)✧',
    updating: 'Updating app (ง •̀_•́)ง',
    uptodate: 'Already up to date (・ω・)',
    done: 'Updated (๑•̀ㅂ•́)و✧',
    error: 'Update check failed (´･ω･`)',
  },
  zh: {
    checking: '正在检查更新',
    ready: '发现新版本 (｡•̀ᴗ-)✧',
    updating: '正在更新应用 (ง •̀_•́)ง',
    uptodate: '已是最新版本 (・ω・)',
    done: '更新完成 (๑•̀ㅂ•́)و✧',
    error: '检查更新失败 (´･ω･`)',
  },
} as const;

function currentLang(): 'en' | 'zh' {
  return document.documentElement.lang === 'zh-CN' ? 'zh' : 'en';
}

export function initPwa(): void {
  const toast = document.getElementById('pwa-toast') as HTMLElement | null;
  const messageEl = document.getElementById('pwa-message');
  const applyBtn = document.getElementById('pwa-apply-btn') as HTMLButtonElement | null;
  const dismissBtn = document.getElementById('pwa-dismiss-btn') as HTMLButtonElement | null;
  const checkBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-pwa-check]'));
  const installBtn = document.getElementById('install-pwa-btn') as HTMLButtonElement | null;

  let hideTimer: number | undefined;
  let waitingWorker: ServiceWorker | null = null;
  let regRef: ServiceWorkerRegistration | null = null;
  let reloading = false;
  let manualCheckActive = false;

  const setToast = (state: ToastState, autoHideMs?: number): void => {
    if (!toast || !messageEl || !applyBtn) return;
    if (hideTimer) {
      window.clearTimeout(hideTimer);
      hideTimer = undefined;
    }

    if (state === 'idle') {
      toast.dataset.leaving = 'true';
      window.setTimeout(() => {
        if (toast.dataset.leaving === 'true') {
          toast.hidden = true;
          delete toast.dataset.leaving;
          toast.dataset.state = 'idle';
        }
      }, 200);
      return;
    }

    delete toast.dataset.leaving;
    toast.dataset.state = state;
    toast.hidden = false;
    messageEl.textContent = TEXT[currentLang()][state];
    applyBtn.hidden = state !== 'ready';
    if (dismissBtn) {
      dismissBtn.hidden = state === 'updating' || state === 'done';
    }

    if (autoHideMs) {
      hideTimer = window.setTimeout(() => setToast('idle'), autoHideMs);
    }
  };

  const setCheckBusy = (busy: boolean): void => {
    checkBtns.forEach((btn) => {
      btn.disabled = busy;
      if (busy) {
        btn.dataset.busy = 'true';
      } else {
        delete btn.dataset.busy;
      }
    });
  };

  const bindWaiting = (worker: ServiceWorker | null): void => {
    if (!worker) return;
    waitingWorker = worker;
    setToast('ready');
  };

  const watchInstalling = (worker: ServiceWorker): void => {
    worker.addEventListener('statechange', () => {
      if (worker.state === 'installed') {
        if (navigator.serviceWorker.controller) {
          bindWaiting(worker);
          manualCheckActive = false;
          setCheckBusy(false);
        } else if (manualCheckActive) {
          setToast('uptodate', 2400);
          manualCheckActive = false;
          setCheckBusy(false);
        }
      }
    });
  };

  const triggerApplyUpdate = (): void => {
    if (!waitingWorker) {
      window.location.reload();
      return;
    }
    setToast('updating');
    waitingWorker.postMessage({ type: 'SKIP_WAITING' });

    // Safety fallback if controllerchange does not fire quickly
    window.setTimeout(() => {
      if (!reloading) {
        reloading = true;
        setToast('done');
        window.setTimeout(() => window.location.reload(), 550);
      }
    }, 3500);
  };

  applyBtn?.addEventListener('click', triggerApplyUpdate);
  dismissBtn?.addEventListener('click', () => setToast('idle'));

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloading) return;
      // Only auto-reload when user initiated the update via our button
      if (toast?.dataset.state === 'updating') {
        reloading = true;
        setToast('done');
        window.setTimeout(() => window.location.reload(), 550);
      }
    });

    const register = (): void => {
      navigator.serviceWorker
        .register('/sw.js', { scope: '/' })
        .then((reg) => {
          regRef = reg;
          if (reg.waiting && navigator.serviceWorker.controller) {
            bindWaiting(reg.waiting);
          }
          if (reg.installing) {
            watchInstalling(reg.installing);
          }
          reg.addEventListener('updatefound', () => {
            if (reg.installing) {
              watchInstalling(reg.installing);
            }
          });
        })
        .catch(() => {
          // Ignore registration errors on unsupported origins.
        });
    };

    if (document.readyState === 'complete') {
      register();
    } else {
      window.addEventListener('load', register, { once: true });
    }

    const runManualCheck = async (): Promise<void> => {
      manualCheckActive = true;
      setCheckBusy(true);
      setToast('checking');

      try {
        const reg = regRef ?? (await navigator.serviceWorker.getRegistration('/'));
        if (!reg) {
          setToast('error', 2600);
          return;
        }
        regRef = reg;

        if (reg.waiting && navigator.serviceWorker.controller) {
          bindWaiting(reg.waiting);
          return;
        }

        await reg.update();

        // Give the browser a brief moment to move a newly found worker to installing/waiting
        await new Promise((resolve) => window.setTimeout(resolve, 650));

        if (reg.waiting && navigator.serviceWorker.controller) {
          bindWaiting(reg.waiting);
          return;
        }

        if (reg.installing) {
          watchInstalling(reg.installing);
          return;
        }

        setToast('uptodate', 2400);
      } catch {
        setToast('error', 2600);
      } finally {
        if (!regRef?.installing) {
          manualCheckActive = false;
          setCheckBusy(false);
        }
      }
    };

    checkBtns.forEach((btn) => {
      btn.hidden = false;
      btn.addEventListener('click', () => {
        void runManualCheck();
      });
    });
  }

  // Install prompt support
  if (installBtn) {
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
        // Ignore cancelled or consumed prompt.
      }
    });

    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      installBtn.hidden = true;
    });
  }
}
