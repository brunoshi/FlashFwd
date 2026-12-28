# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

FlashFwd is a Manifest V3 browser extension that controls the current video from the keyboard: change speed by a step, jump to a fixed speed, and toggle fullscreen. It can also hide Shorts on YouTube (off by default). Keys and values are configurable in the popup. Plain JavaScript, with no dependencies, build step, linter or test suite. The popup and site are in English (default) and European Portuguese; code comments are in Portuguese.

## Running

Open `chrome://extensions`, enable Developer mode, choose "Load unpacked" and select this directory. After editing, reload the extension there and then refresh the tab under test.

## Architecture

- `settings.js` defines the global `FlashFwdSettings` (defaults, rate limits, key normalisation). It must load before `content.js` (manifest) and `popup.js` (popup.html).
- `popup.js` writes to `chrome.storage.sync`; `content.js` picks changes up through `storage.onChanged`, so open tabs update without a refresh. There is no background worker or messaging.
- Popup strings live in `messages.js`, because the user picks the language and `chrome.i18n` always follows the browser. `_locales/` only translates the manifest description. Add new strings to both languages.
- The theme setting forces `color-scheme` on the popup root; `popup.css` colours use `light-dark()`.
- `youtube.js` only toggles an attribute on `<html>`; `youtube.css` does the hiding. It relies on `settings.js` from the first `content_scripts` entry, which shares its isolated world: listing `settings.js` twice would redeclare the global and throw. When Shorts reappear, YouTube has renamed elements and the selectors in `youtube.css` need updating.
- `content.js` is injected into every frame at `document_start`.

Non-obvious constraints:

- The `keydown` listener is on `window` in the capture phase and stops propagation, so it runs before site shortcuts. It only consumes the key when a video is found.
- Keys are matched by normalised `event.key`, not `event.code`, so they work across keyboard layouts and the numpad. An empty key means the action is off. Keys with Ctrl/Cmd/Alt, or typed into text fields, are ignored.
- Video lookup happens on each key press and descends into open shadow roots. Playing videos win, then the largest visible area.
- Only trusted events are handled, so pages cannot drive the extension with synthetic key presses. Tests must therefore send real input (e.g. CDP `Input.dispatchKeyEvent`).
- Pressing the fixed-speed key when already at that speed returns to 1×.
- Fullscreen is requested on the `<video>` itself, except on YouTube, where the player's own button is clicked to keep captions and controls.
- The indicator also shows the time left at the new speed. `timeLeft()` returns an empty string for live streams and YouTube ads. Its two strings live in `content.js`, so that `messages.js` isn't loaded on every page.
- Chrome caps popups at 600px high, and this one is close to it: check the height when adding rows.
- The speed indicator is a manual popover so that it renders in the top layer, above fullscreen videos.
- Each frame acts independently: a video in an iframe only responds when that iframe has focus.

## Chrome Web Store

- `store/package.sh` builds `dist/flashfwd-<version>.zip` from an explicit file list and copies it to `docs/flashfwd.zip`, the site's download; add new runtime files there. Bump `version` in `manifest.json` for each upload.
- `store/ficha.md` holds the listing text, permission justifications and submission checklist. `docs/` is a self-contained static site, published by GitHub Pages from `main` at https://brunoshi.github.io/FlashFwd/: landing page and privacy policy, in English at the root and Portuguese in `docs/pt/`. Keep both versions in step.
- The privacy policy, the listing and the code must agree: the extension makes no network requests and stores only its settings. Update all of them if permissions or data handling change.
- `icons/icon128.png` has 16px transparent padding around 96px artwork, as the store requires; the smaller sizes fill the canvas.
