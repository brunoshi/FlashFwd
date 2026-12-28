#!/bin/sh
# Cria o ZIP para enviar à Chrome Web Store, só com os ficheiros da extensão.
set -eu
cd "$(dirname "$0")/.."
version=$(python3 -c 'import json; print(json.load(open("manifest.json"))["version"])')
out="dist/flashfwd-$version.zip"
mkdir -p dist
rm -f "$out"
zip -X "$out" manifest.json settings.js content.js popup.html popup.css popup.js messages.js \
  youtube.js youtube.css \
  _locales/en/messages.json _locales/pt_PT/messages.json \
  icons/icon16.png icons/icon32.png icons/icon48.png icons/icon128.png
# Cópia para o botão de download do site.
cp "$out" docs/flashfwd.zip
echo "Criado: $out (e docs/flashfwd.zip)"
