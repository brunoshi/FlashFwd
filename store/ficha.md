# Ficha para a Chrome Web Store

Textos prontos a copiar para o [painel de programador](https://chrome.google.com/webstore/devconsole). Baseado nas políticas consultadas a 28 de dezembro de 2026.

## Ficha da loja (Store listing)

- **Nome:** FlashFwd (vem do manifesto)
- **Resumo:** vem do campo `description` do manifesto
- **Idiomas:** Inglês (predefinido) e Português (Portugal). O painel tem um seletor para preencher a descrição e as capturas de cada um.
- **Categoria sugerida:** Ferramentas
- **Conteúdo para adultos:** não
- **Ícone:** `icons/icon128.png`
- **Capturas de ecrã:** `captura-1-en.png` e `captura-2-en.png` para inglês, `captura-1-pt.png` e `captura-2-pt.png` para português, em `store/imagens/` (1280×800)
- **Mosaico promocional pequeno:** `store/imagens/promo-440x280.png`
- **Página inicial:** https://brunoshi.github.io/FlashFwd/

**Descrição (inglês):**

> Control video speed from your keyboard.
>
> With FlashFwd, you speed up or slow down the video you are watching with a single key:
>
> • + increases the speed by 0.25
> • - decreases the speed by 0.25
> • F enters and leaves fullscreen
> • A key of your choice jumps to a fixed speed, such as 2×, and goes back to 1× when you press it again
>
> When you change the speed, you also see how long is left at that speed. Press I to see it at any time, or turn it off.
>
> On YouTube, you can also turn on an option to hide Shorts, so only regular videos are left. It is off by default.
>
> Click the extension icon to change the keys, the step and the fixed speed. Speed ranges from 0.25× to 16×. The settings window is available in English and Portuguese, with light and dark themes.
>
> The keys don't interfere while you type in text fields. If the video is embedded from another site, click the player first. In fullscreen, some sites' own subtitles may not appear.
>
> Privacy: the extension does not collect or send data. It only stores your settings.
>
> Independent project, not affiliated with Google or YouTube.

**Descrição (português):**

> Controla a velocidade dos vídeos com o teclado.
>
> Com a FlashFwd, aceleras ou abrandas o vídeo que estás a ver com uma só tecla:
>
> • + aumenta a velocidade em 0.25
> • - reduz a velocidade em 0.25
> • F entra e sai do ecrã inteiro
> • Uma tecla à tua escolha salta para uma velocidade fixa, como 2×, e volta a 1× quando a premes outra vez
>
> Ao mudares a velocidade, vês também quanto falta a essa velocidade. Carrega em I para a ver a qualquer momento, ou desliga-a.
>
> No YouTube, podes também ativar uma opção para esconder os Shorts e ficar só com os vídeos normais. Vem desligada.
>
> Clica no ícone da extensão para mudar as teclas, o passo e a velocidade fixa. A velocidade vai de 0.25× a 16×. A janela de definições está disponível em inglês e português, com tema claro e escuro.
>
> As teclas não interferem quando escreves em campos de texto. Se o vídeo estiver incorporado de outro site, clica primeiro no player. Em ecrã inteiro, as legendas próprias de alguns sites podem não aparecer.
>
> Privacidade: a extensão não recolhe nem envia dados. Guarda apenas as tuas definições.
>
> Projeto independente, sem ligação à Google nem ao YouTube.

## Privacidade (Privacy practices)

Textos em inglês, para a equipa de revisão.

**Finalidade única:**

> Control playback of the current page's video from the keyboard: change its speed and enter or leave fullscreen. An optional setting, off by default, hides Shorts on YouTube so that the user is left with the regular videos these controls are made for.

**Justificação de `storage`:**

> Stores the user's preferences: shortcut keys, speed step, fixed speed, whether to show the time left, whether to hide YouTube Shorts, language and theme. No other data is stored.

**Justificação do acesso a sites (`http://*/*` e `https://*/*`):**

> Users watch videos on any site, including inside iframes, and shortcuts must work as soon as a key is pressed. The script checks key presses against the configured shortcuts and, when one matches, finds the video element to change its speed or fullscreen state. It does not collect or transmit page content, key presses or browsing history.

**Código remoto:** Não. Todo o código está no pacote.

**Utilização de dados:** não assinalar nenhuma categoria de recolha, porque nada é registado nem transmitido. Ler e confirmar as três certificações.

**Política de privacidade:** https://brunoshi.github.io/FlashFwd/privacy.html.

## Instruções de teste (Test instructions)

> No account needed. Open a page with an HTML5 video and play it. Press + and - to change the speed, and F to enter and leave fullscreen. Click the extension icon, assign a key to "Fixed speed" and press it on the video page.

## Antes de enviar

- [ ] Registar a conta de programador e pagar a taxa de registo.
- [ ] Ativar a verificação em dois passos na conta Google.
- [ ] Verificar o email de contacto no painel (fica visível para os utilizadores).
- [ ] Indicar o estatuto de comerciante ou não comerciante, se for pedido.
- [ ] Preencher os dois URL do site (página inicial e política de privacidade).
- [ ] Testar no YouTube e em pelo menos mais um site.
- [ ] Avaliar a regra da finalidade única: a Google pode considerar que esconder Shorts é uma função à parte do controlo por teclado.
- [ ] Decidir se o ícone deve afastar-se mais do YouTube (vermelho com símbolo branco de reprodução).
- [ ] Correr `store/package.sh` e enviar o ZIP criado em `dist/`.
- [ ] Depois de publicada, trocar em `docs/index.html` e `docs/pt/index.html` o download e as instruções de instalação pela ligação à loja.

Em cada atualização, aumentar `version` em `manifest.json`.
