// Liga ou desliga as regras de youtube.css conforme a definição hideShorts.
(() => {
  const { hideShorts: defaultValue } = FlashFwdSettings.DEFAULTS;

  function apply(hide) {
    document.documentElement.toggleAttribute('data-flashfwd-hide-shorts', hide);
  }

  chrome.storage.sync.get({ hideShorts: defaultValue }).then(({ hideShorts }) => apply(hideShorts));

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'sync' && changes.hideShorts) apply(changes.hideShorts.newValue ?? defaultValue);
  });
})();
