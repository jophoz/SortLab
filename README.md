# SortLab

Visualizador de algoritmos de ordenação em português, do canal Astro Cat Lab.
Transforma imagens, vídeos ou barras coloridas em animações com som e exporta em MP4 ou WebM.

## Como usar

Abra o arquivo `index.html` no Chrome ou no Edge. Não precisa instalar nada.

1. Escolha uma imagem ou um vídeo (ou use as barras coloridas).
2. Escolha o algoritmo e, se quiser, um rival para a corrida.
3. Clique em **Exportar vídeo** e deixe a janela visível até terminar.
4. Clique em **Salvar vídeo**.

## Som fatiado

Em **Tipo de som**, escolha **Áudio fatiado** e um arquivo (ou carregue um vídeo com som).
Durante a ordenação o áudio toca picotado, na ordem das fatias. Quando a imagem se completa, ele toca inteiro, do começo.

## Estrutura

```
index.html          estrutura da página (HTML)
css/style.css       visual
js/util.js          atalhos usados em todo lugar ($, num, canvas)
js/i18n.js          textos em português e inglês, troca de idioma
js/algorithms.js    os algoritmos de ordenação
js/engine.js        estado, embaralhamento e avanço da animação
js/render.js        desenho no canvas
js/audio.js         som
js/controls.js      botões, teclado, abas e loop de quadros
js/media.js         carregar imagens, vídeos, logo e áudio
js/settings.js      ajustes salvos no navegador
js/export.js        gravar e salvar o vídeo
js/main.js          inicialização (carregado por último)
```

Os scripts são comuns (não módulos ES) para a página continuar abrindo direto do arquivo, sem servidor.
A ordem das tags `<script>` no `index.html` importa: `main.js` precisa ser o último.
