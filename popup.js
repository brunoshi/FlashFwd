const { DEFAULTS, normalizeKey, round } = FlashFwdSettings;

const KEY_SETTINGS = ['increaseKey', 'decreaseKey', 'fixedKey', 'fullscreenKey', 'timeKey'];
const ARROWS = { ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→' };
const MODIFIER_KEYS = new Set(['Shift', 'Control', 'Alt', 'AltGraph', 'Meta']);
const REJECTED_KEYS = new Set([
  'Tab', 'CapsLock', 'NumLock', 'Fn', 'Dead', 'Process', 'Unidentified',
]);

const keyButtons = document.querySelectorAll('[data-key]');
const clearButtons = document.querySelectorAll('[data-clear]');
const numberInputs = document.querySelectorAll('[data-number]');
const toggles = document.querySelectorAll('[data-toggle]');
const selects = document.querySelectorAll('[data-select]');
const message = document.getElementById('message');

let settings = { ...DEFAULTS };
let messageTimer = 0;
let capturing = null; // nome da definição à espera de uma tecla

function text() {
  return FlashFwdMessages[settings.language] ?? FlashFwdMessages.en;
}

function keyLabel(key) {
  if (!key) return text().none;
  if (key === ' ') return text().space;
  return ARROWS[key] ?? (key.length === 1 ? key.toUpperCase() : key);
}

function render() {
  document.documentElement.lang = settings.language;
  document.documentElement.dataset.theme = settings.theme;
  for (const el of document.querySelectorAll('[data-i18n]')) {
    el.textContent = text()[el.dataset.i18n];
  }
  for (const el of document.querySelectorAll('[data-i18n-label]')) {
    el.ariaLabel = text()[el.dataset.i18nLabel];
  }
  for (const button of keyButtons) {
    const name = button.dataset.key;
    const active = capturing === name;
    button.textContent = active ? text().pressKey : keyLabel(settings[name]);
    button.classList.toggle('capturing', active);
    button.classList.toggle('unset', !active && !settings[name]);
  }
  for (const button of clearButtons) button.hidden = !settings[button.dataset.clear];
  for (const input of numberInputs) input.value = settings[input.dataset.number];
  for (const toggle of toggles) toggle.checked = settings[toggle.dataset.toggle];
  for (const select of selects) select.value = settings[select.dataset.select];
}

function showMessage(content, isError = false) {
  message.textContent = content;
  message.classList.toggle('error', isError);
  clearTimeout(messageTimer);
}

async function save(changes) {
  try {
    await chrome.storage.sync.set(changes);
    settings = { ...settings, ...changes };
    showMessage(text().saved);
    messageTimer = setTimeout(() => showMessage(''), 1500);
  } catch {
    showMessage(text().saveFailed, true);
  }
  render();
}

function stopCapture() {
  capturing = null;
  render();
}

for (const button of keyButtons) {
  button.addEventListener('click', () => {
    capturing = button.dataset.key;
    showMessage(text().pressKeyHelp);
    render();
  });
  button.addEventListener('blur', () => {
    if (capturing !== button.dataset.key) return;
    showMessage('');
    stopCapture();
  });
}

for (const button of clearButtons) {
  button.addEventListener('click', () => save({ [button.dataset.clear]: '' }));
}

for (const input of numberInputs) {
  input.addEventListener('change', () => {
    const value = round(input.valueAsNumber);
    const min = Number(input.min);
    const max = Number(input.max);
    if (!(value >= min && value <= max)) {
      render();
      showMessage(text().outOfRange(min, max), true);
      return;
    }
    save({ [input.dataset.number]: value });
  });
}

for (const toggle of toggles) {
  toggle.addEventListener('change', () => save({ [toggle.dataset.toggle]: toggle.checked }));
}

for (const select of selects) {
  select.addEventListener('change', () => save({ [select.dataset.select]: select.value }));
}

document.getElementById('reset').addEventListener('click', () => {
  // As outras opções não são repostas.
  const { showTimeLeft, hideShorts, language, theme, ...keysAndValues } = DEFAULTS;
  save(keysAndValues);
});

window.addEventListener('keydown', (event) => {
  if (!capturing) return;
  event.preventDefault();
  event.stopPropagation();
  if (event.repeat) return;

  if (event.key === 'Escape') {
    showMessage('');
    stopCapture();
    return;
  }
  // Uma modificadora sozinha pode ser o início de uma tecla como Shift + =.
  if (MODIFIER_KEYS.has(event.key)) return;
  if (REJECTED_KEYS.has(event.key) || event.ctrlKey || event.metaKey || event.altKey) {
    showMessage(text().keyRejected, true);
    return;
  }

  const key = normalizeKey(event.key);
  const usedBy = KEY_SETTINGS
    .find((name) => name !== capturing && settings[name] === key);
  if (usedBy) {
    showMessage(text().keyInUse(text()[usedBy]), true);
    return;
  }

  const name = capturing;
  capturing = null;
  save({ [name]: key });
}, true);

document.getElementById('version').textContent = `v${chrome.runtime.getManifest().version}`;

chrome.storage.sync.get(DEFAULTS).then((stored) => {
  settings = stored;
}).finally(() => {
  render();
  document.body.classList.remove('loading');
});
