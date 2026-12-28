# <img src="icons/icon.svg" width="32" height="32" alt=""> FlashFwd

A Chrome extension to control video speed and fullscreen from your keyboard, and hide Shorts on YouTube.

- **Video speed:** faster, slower or straight to a fixed speed, with one key
- **Time left:** see how long the video will take at the speed you choose
- **Fullscreen:** enter and leave with one key
- **Hide YouTube Shorts:** optional, off by default
- **Your settings:** change the keys, values, language and theme

[Website](https://brunoshi.github.io/FlashFwd/) · [Português](#português)

![A video playing at 2× with the FlashFwd settings window open](store/imagens/captura-2-en.png)

## Shortcuts

| Key | Action |
|---|---|
| `+` | Increase speed by 0.25 |
| `-` | Decrease speed by 0.25 |
| `F` | Enter or leave fullscreen |
| `I` | Show the time left, without changing the speed |
| Not set | Jump to a fixed speed (2×), press again to go back to 1× |

Click the extension icon to change the keys, the step and the fixed speed. You can also choose the language (English or Portuguese) and the theme (automatic, light or dark).

When you change the speed, the indicator also shows the time left at that speed, such as “12 min left”. You can turn this off in the extension window and still press `I` to see it. It doesn't appear on live streams or during YouTube ads.

Speed ranges from 0.25× to 16×. Shortcuts are ignored while you type in text fields.

## Hide YouTube Shorts

Click the extension icon and turn on **Hide Shorts**. Open YouTube tabs change right away, and Shorts disappear from:

- the side menu
- the home page and subscriptions
- search results
- channel pages, including the Shorts tab
- suggestions next to a video

Direct links to a Short still open. If YouTube changes its pages, Shorts may show up again until the extension is updated.

## Install

Requires Chrome 123 or later.

1. [Download the ZIP](https://github.com/brunoshi/FlashFwd/raw/main/docs/flashfwd.zip) and extract it to a folder you'll keep.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the extracted folder.
4. Refresh any tabs you already had open.

## Known limitations

- On YouTube, `I` replaces the site's own miniplayer shortcut. Change or clear the key in the extension window to get it back.
- If a video is embedded from another site, click the player before using the shortcuts.
- In fullscreen, some sites' own subtitles may not appear. YouTube uses its own player button, to keep subtitles and controls.

## Privacy

FlashFwd makes no network requests and collects no data. It only stores your settings, using Chrome's extension storage. See the [privacy policy](https://brunoshi.github.io/FlashFwd/privacy.html).

## Development

Plain JavaScript with no dependencies or build step. Load this folder with **Load unpacked**, and reload the extension after each change.

To build the ZIP for the Chrome Web Store and the website:

```sh
store/package.sh
```

The website is in `docs/`, and the store listing material is in `store/`.

## Português

Extensão para o Chrome que controla a velocidade e o ecrã inteiro dos vídeos com o teclado: `+` acelera, `-` abranda e `F` entra e sai do ecrã inteiro. Podes mudar as teclas, os valores, o idioma e o tema ao clicar no ícone da extensão.

**Tempo restante:** ao mudares a velocidade, vês quanto falta para o vídeo acabar a essa velocidade. Podes desligar esta informação, e a tecla `I` mostra-a sem mudar nada.

**Esconder os Shorts do YouTube:** clica no ícone da extensão e ativa **Esconder Shorts**. Deixam de aparecer no menu, no início, nas subscrições, na pesquisa, nos canais e nas sugestões. A opção vem desligada, e os links diretos para um Short continuam a abrir.

Para instalar, [descarrega o ZIP](https://github.com/brunoshi/FlashFwd/raw/main/docs/flashfwd.zip), extrai-o, abre `chrome://extensions`, ativa o **Modo de programador** e escolhe a pasta em **Carregar expandida**.

## License

[MIT](LICENSE) © 2026 brunoshi

FlashFwd is an independent project, not affiliated with Google or YouTube.
