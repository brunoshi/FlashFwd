(() => {
  const { DEFAULTS, MIN_RATE, MAX_RATE, normalizeKey, round } = FlashFwdSettings;
  const NON_TEXT_INPUTS = new Set([
    'button', 'checkbox', 'color', 'file', 'image', 'radio', 'range', 'reset', 'submit',
  ]);

  let settings = { ...DEFAULTS };
  let indicator = null;
  let hideTimer = 0;

  function isTyping(event) {
    // Procura o elemento com foco real, mesmo dentro de shadow DOM fechado.
    let [el] = event.composedPath();
    while (el instanceof HTMLElement) {
      const focused = chrome.dom.openOrClosedShadowRoot(el)?.activeElement;
      if (!focused) break;
      el = focused;
    }
    if (!(el instanceof Element)) return false;
    if (el instanceof HTMLInputElement) return !NON_TEXT_INPUTS.has(el.type);
    return el instanceof HTMLTextAreaElement
      || el instanceof HTMLSelectElement
      || el.isContentEditable;
  }

  function findVideos(root, found = []) {
    for (const el of root.querySelectorAll('*')) {
      if (el instanceof HTMLVideoElement) found.push(el);
      if (el.shadowRoot) findVideos(el.shadowRoot, found);
    }
    return found;
  }

  function visibleArea(video) {
    const r = video.getBoundingClientRect();
    const width = Math.min(r.right, innerWidth) - Math.max(r.left, 0);
    const height = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
    return Math.max(0, width) * Math.max(0, height);
  }

  // Prefere vídeos em reprodução; em caso de empate, o maior no ecrã.
  function pickVideo() {
    return findVideos(document)
      .map((video) => ({
        video,
        playing: !video.paused && !video.ended,
        area: visibleArea(video),
      }))
      .filter(({ playing, area }) => playing || area > 0)
      .sort((a, b) => b.playing - a.playing || b.area - a.area)[0]?.video;
  }

  function showIndicator(video, rate) {
    clearTimeout(hideTimer);
    indicator?.remove();

    const rect = video.getBoundingClientRect();
    indicator = document.createElement('div');
    indicator.textContent = `${rate.toFixed(2)}×`;
    indicator.style.cssText = `
      all: initial;
      position: fixed;
      top: ${Math.max(rect.top, 0) + 16}px;
      left: ${Math.max(rect.left, 0) + 16}px;
      z-index: 2147483647;
      padding: 8px 14px;
      border-radius: 8px;
      background: rgba(0, 0, 0, 0.75);
      color: #fff;
      font: 600 20px system-ui, sans-serif;
      pointer-events: none;
    `;
    document.documentElement.append(indicator);

    // Um popover fica na top layer, visível também em ecrã inteiro.
    indicator.popover = 'manual';
    indicator.showPopover();

    hideTimer = setTimeout(() => indicator.remove(), 900);
  }

  function setRate(video, value) {
    const rate = Math.min(MAX_RATE, Math.max(MIN_RATE, round(value)));
    video.playbackRate = rate;
    showIndicator(video, rate);
  }

  // O botão do YouTube mantém as legendas e os controlos do próprio player.
  function youtubeFullscreenButton(video) {
    if (!/(^|\.)youtube(-nocookie)?\.com$/.test(location.hostname)) return null;
    const button = video.closest('.html5-video-player')?.querySelector('.ytp-fullscreen-button');
    return button?.getClientRects().length ? button : null;
  }

  async function toggleFullscreen(video) {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        return;
      }
      const button = youtubeFullscreenButton(video);
      if (button) button.click();
      else await video.requestFullscreen();
    } catch {
      // O site pode proibir ecrã inteiro (por exemplo, num iframe sem permissão).
    }
  }

  function findAction(key) {
    if (key === settings.increaseKey) {
      return { run: (video) => setRate(video, video.playbackRate + settings.step) };
    }
    if (key === settings.decreaseKey) {
      return { run: (video) => setRate(video, video.playbackRate - settings.step) };
    }
    if (key === settings.fixedKey) {
      const { fixedRate } = settings;
      return {
        once: true,
        run: (video) => setRate(video, video.playbackRate === fixedRate ? 1 : fixedRate),
      };
    }
    if (key === settings.fullscreenKey) return { once: true, run: toggleFullscreen };
    return null;
  }

  chrome.storage.sync.get(DEFAULTS).then((stored) => {
    settings = stored;
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'sync') return;
    for (const [name, { newValue }] of Object.entries(changes)) {
      settings[name] = newValue ?? DEFAULTS[name];
    }
  });

  window.addEventListener('keydown', (event) => {
    // Só teclas reais: ignora eventos simulados pela página.
    if (!event.isTrusted) return;
    // Ctrl/Cmd com + e - continuam a ser o zoom do browser.
    if (!event.key || event.ctrlKey || event.metaKey || event.altKey) return;

    const action = findAction(normalizeKey(event.key));
    if (!action || isTyping(event)) return;

    const video = pickVideo();
    if (!video) return;

    // Evita que atalhos do próprio site usem a mesma tecla.
    event.preventDefault();
    event.stopImmediatePropagation();

    // Tecla mantida premida: não alternar sem parar.
    if (action.once && event.repeat) return;
    action.run(video);
  }, true);
})();
