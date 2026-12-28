// Partilhado por content.js e popup.js (carregado antes de ambos).
const FlashFwdSettings = {
  DEFAULTS: {
    increaseKey: '+',
    decreaseKey: '-',
    fixedKey: '', // vazio = função desligada
    fullscreenKey: 'f',
    timeKey: 'i',
    step: 0.25,
    fixedRate: 2,
    showTimeLeft: true,
    hideShorts: false,
    language: 'en',
    theme: 'auto', // segue o sistema
  },
  MIN_RATE: 0.25,
  MAX_RATE: 16, // limite do Chrome

  // "f" e "F" contam como a mesma tecla, com ou sem Caps Lock.
  normalizeKey: (key) => (key.length === 1 ? key.toLowerCase() : key),

  round: (value) => Math.round(value * 100) / 100,
};
