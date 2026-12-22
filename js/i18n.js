/* ---------- idiomas ----------
   Textos da página: elementos com data-i18n (texto) ou data-i18n-aria (aria-label).
   Textos com valores variáveis são funções. */
const STRINGS = {
  pt: {
    locale: 'pt-BR', docTitle: 'Laboratório de Ordenação · Astro Cat Lab',
    h1: 'Laboratório de Ordenação',
    stageAria: 'Animação da ordenação', legendAria: 'O que cada cor significa',
    legCmp: 'Comparando', legMov: 'Trocando de lugar', legOk: 'Conferência final',
    play: 'Reproduzir', pause: 'Pausar', restart: 'Do início', shuffle: 'Embaralhar', full: 'Tela cheia',
    export: 'Exportar vídeo', cancel: 'Cancelar', save: 'Salvar vídeo',
    tabA: 'Básico', tabB: 'Avançado',
    gMaterial: 'Material', pickMedia: 'Escolher imagens ou vídeos',
    noMedia: 'Sem arquivo: mostrando barras coloridas.', mediaCount: n => `${n} arquivo(s) carregado(s).`,
    clearMedia: 'Remover arquivos', nextMedia: 'Passar para o próximo arquivo ao terminar',
    gSort: 'Ordenação', algo: 'Algoritmo', rival: 'Corrida contra', noRival: 'Ninguém (só um algoritmo)',
    slices: 'Quantidade de fatias', bogoHint: 'O Bogo Sort é sorteio puro, por isso fica limitado a 7 fatias.',
    mode: 'Embaralhamento', mRandom: 'Aleatório', mReverse: 'Invertido', mNearly: 'Quase ordenado', mSaw: 'Dente de serra',
    duration: 'Duração da ordenação',
    gSound: 'Som', wave: 'Tipo de som', wSquare: 'Onda quadrada', wTriangle: 'Onda triangular', wSine: 'Onda senoidal',
    wFile: 'Áudio fatiado (arquivo ou vídeo)', clip: 'Trecho usado no som picotado',
    videoAudio: 'Usando o som do próprio vídeo, fatiado.', wNone: 'Sem som', pickAudio: 'Escolher áudio', volume: 'Volume',
    gVideo: 'Arquivo de vídeo', res: 'Formato do vídeo', rH720: 'Horizontal 1280×720', rH1080: 'Horizontal 1920×1080',
    rV: 'Vertical 1080×1920 (Shorts, Reels)', rSq: 'Quadrado 1080×1080', fps: 'Quadros por segundo', format: 'Tipo de arquivo',
    gDraw: 'Desenho', fit: 'Ajuste da imagem', fContain: 'Encaixar inteira', fCover: 'Cortar para preencher', fStretch: 'Esticar',
    look: 'Desenho', lAuto: 'Automático (imagem, se houver)', lBars: 'Sempre barras',
    dir: 'Direção', dCols: 'Colunas', dRows: 'Linhas', glow: 'Força do destaque',
    showCmp: 'Animar as comparações', lines: 'Linhas entre as fatias',
    gTime: 'Tempo', speedBy: 'Controlar velocidade por', sDur: 'Duração total', sSps: 'Passos por segundo',
    sps: 'Passos por segundo', pre: 'Pausa antes de começar', sweep: 'Varredura final', tail: 'Pausa depois de terminar',
    gBrand: 'Marca do canal', showInfo: 'Nome e contadores no vídeo', titleField: 'Título no vídeo (apague para esconder)',
    pickLogo: 'Escolher logo do canal',
    noFullscreen: 'Tela cheia não está disponível aqui.',
    noRecorder: 'Este navegador não grava vídeo. Use Chrome ou Edge no computador.',
    needAudio: 'Escolha um arquivo de áudio, carregue um vídeo com som ou troque o tipo de som.',
    noSoundIn: names => `Sem som em: ${names}. Escolha um arquivo de áudio ou troque o tipo de som.`,
    fileWins: 'O áudio escolhido continua valendo. Clique em "Remover áudio" para usar o som do vídeo.',
    clearAudio: 'Remover áudio',
    onlyFormat: f => ` (o navegador só permitiu ${f})`,
    recording: note => `Gravando em tempo real${note}. Deixe esta janela visível até terminar.`,
    recFailed: 'A gravação falhou. Tente uma resolução menor ou WebM.',
    cancelled: 'Gravação cancelada.',
    ready: (mb, note) => `Vídeo pronto: ${mb} MB${note}. Clique em "Salvar vídeo".`,
    cantSaveHere: 'Não é possível salvar nesta visualização. Abra a página no navegador do computador.',
    saved: 'Vídeo salvo.', saveDeclined: 'Salvamento cancelado. O botão continua disponível.',
    saveFailed: 'Não consegui salvar aqui. Abra a página no navegador do computador e tente de novo.',
    openFailed: names => `Não consegui abrir: ${names}`, logoFailed: 'Não consegui abrir o logo.',
    audioLoaded: name => `Áudio carregado: ${name}`, audioFailed: 'Não consegui ler esse áudio. Tente MP3 ou WAV.',
    counters: (c, m) => `${c} comparações · ${m} movimentos`,
    algos: { quick: 'Quick Sort', merge: 'Merge Sort', heap: 'Heap Sort', shell: 'Shell Sort',
      insertion: 'Insertion Sort (inserção)', selection: 'Selection Sort (seleção)', bubble: 'Bubble Sort (bolha)',
      shaker: 'Shaker Sort (coqueteleira)', comb: 'Comb Sort (pente)', gnome: 'Gnome Sort (gnomo)',
      radix: 'Radix Sort', bogo: 'Bogo Sort (sorteio)' }
  },
  en: {
    locale: 'en-US', docTitle: 'Sorting Lab · Astro Cat Lab',
    h1: 'Sorting Lab',
    stageAria: 'Sorting animation', legendAria: 'What each color means',
    legCmp: 'Comparing', legMov: 'Swapping', legOk: 'Final check',
    play: 'Play', pause: 'Pause', restart: 'Restart', shuffle: 'Shuffle', full: 'Full screen',
    export: 'Export video', cancel: 'Cancel', save: 'Save video',
    tabA: 'Basic', tabB: 'Advanced',
    gMaterial: 'Source', pickMedia: 'Choose images or videos',
    noMedia: 'No file: showing colored bars.', mediaCount: n => `${n} file(s) loaded.`,
    clearMedia: 'Remove files', nextMedia: 'Move to the next file when done',
    gSort: 'Sorting', algo: 'Algorithm', rival: 'Race against', noRival: 'Nobody (one algorithm only)',
    slices: 'Number of slices', bogoHint: 'Bogo Sort is pure luck, so it is limited to 7 slices.',
    mode: 'Shuffle pattern', mRandom: 'Random', mReverse: 'Reversed', mNearly: 'Nearly sorted', mSaw: 'Sawtooth',
    duration: 'Sort duration',
    gSound: 'Sound', wave: 'Sound type', wSquare: 'Square wave', wTriangle: 'Triangle wave', wSine: 'Sine wave',
    wFile: 'Sliced audio (file or video)', clip: 'Excerpt used for the chopped sound',
    videoAudio: "Using the video's own sound, sliced.", wNone: 'No sound', pickAudio: 'Choose audio', volume: 'Volume',
    gVideo: 'Video file', res: 'Video format', rH720: 'Landscape 1280×720', rH1080: 'Landscape 1920×1080',
    rV: 'Portrait 1080×1920 (Shorts, Reels)', rSq: 'Square 1080×1080', fps: 'Frames per second', format: 'File type',
    gDraw: 'Drawing', fit: 'Image fit', fContain: 'Fit whole image', fCover: 'Crop to fill', fStretch: 'Stretch',
    look: 'Draw as', lAuto: 'Automatic (image, if any)', lBars: 'Always bars',
    dir: 'Direction', dCols: 'Columns', dRows: 'Rows', glow: 'Highlight strength',
    showCmp: 'Animate comparisons', lines: 'Lines between slices',
    gTime: 'Timing', speedBy: 'Set speed by', sDur: 'Total duration', sSps: 'Steps per second',
    sps: 'Steps per second', pre: 'Pause before start', sweep: 'Final sweep', tail: 'Pause after finish',
    gBrand: 'Channel branding', showInfo: 'Name and counters in the video', titleField: 'Title in the video (clear to hide)',
    pickLogo: 'Choose channel logo',
    noFullscreen: 'Full screen is not available here.',
    noRecorder: "This browser can't record video. Use Chrome or Edge on a computer.",
    needAudio: 'Choose an audio file, load a video with sound, or change the sound type.',
    noSoundIn: names => `No sound in: ${names}. Choose an audio file or change the sound type.`,
    fileWins: 'The chosen audio still applies. Click "Remove audio" to use the video\'s sound.',
    clearAudio: 'Remove audio',
    onlyFormat: f => ` (the browser only allowed ${f})`,
    recording: note => `Recording in real time${note}. Keep this window visible until it ends.`,
    recFailed: 'Recording failed. Try a smaller resolution or WebM.',
    cancelled: 'Recording cancelled.',
    ready: (mb, note) => `Video ready: ${mb} MB${note}. Click "Save video".`,
    cantSaveHere: "Saving isn't possible in this view. Open the page in a desktop browser.",
    saved: 'Video saved.', saveDeclined: 'Save cancelled. The button is still available.',
    saveFailed: "Couldn't save here. Open the page in a desktop browser and try again.",
    openFailed: names => `Couldn't open: ${names}`, logoFailed: "Couldn't open the logo.",
    audioLoaded: name => `Audio loaded: ${name}`, audioFailed: "Couldn't read that audio. Try MP3 or WAV.",
    counters: (c, m) => `${c} comparisons · ${m} moves`,
    algos: { quick: 'Quick Sort', merge: 'Merge Sort', heap: 'Heap Sort', shell: 'Shell Sort',
      insertion: 'Insertion Sort', selection: 'Selection Sort', bubble: 'Bubble Sort',
      shaker: 'Shaker Sort', comb: 'Comb Sort', gnome: 'Gnome Sort',
      radix: 'Radix Sort', bogo: 'Bogo Sort' }
  }
};

STRINGS.pt.switchTo = 'Mudar para português';
STRINGS.en.switchTo = 'Switch to English';

/* bandeiras em SVG: o Windows não desenha emoji de bandeira */
const FLAGS = {
  pt: `<svg viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" fill="#009c3b"/><path d="M14 2.5 25.5 10 14 17.5 2.5 10z" fill="#ffdf00"/><circle cx="14" cy="10" r="4.6" fill="#002776"/><path d="M9.6 9.1c3-.9 6.2-.5 8.8 1" stroke="#fff" stroke-width=".9" fill="none"/></svg>`,
  en: `<svg viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" fill="#fff"/><path d="M0 0h28v1.54H0zm0 3.08h28v1.54H0zm0 3.08h28v1.54H0zm0 3.08h28v1.54H0zm0 3.08h28v1.54H0zm0 3.08h28v1.54H0zm0 3.08h28V20H0z" fill="#b22234"/><rect width="12" height="10.77" fill="#3c3b6e"/><g fill="#fff"><circle cx="2.5" cy="2.2" r=".7"/><circle cx="6" cy="2.2" r=".7"/><circle cx="9.5" cy="2.2" r=".7"/><circle cx="4.25" cy="4.4" r=".7"/><circle cx="7.75" cy="4.4" r=".7"/><circle cx="2.5" cy="6.6" r=".7"/><circle cx="6" cy="6.6" r=".7"/><circle cx="9.5" cy="6.6" r=".7"/><circle cx="4.25" cy="8.8" r=".7"/><circle cx="7.75" cy="8.8" r=".7"/></g></svg>`
};

let lang = 'pt', lastSay = [''];
const tr = (key, ...args) => { const s = STRINGS[lang][key] ?? STRINGS.pt[key] ?? key; return typeof s === 'function' ? s(...args) : s; };
const algoName = k => STRINGS[lang].algos[k];
const fmt = (x, digits) => Number(x).toLocaleString(STRINGS[lang].locale, digits == null ? {} : { minimumFractionDigits: digits, maximumFractionDigits: digits });

/* mensagem de status: guarda a chave para poder traduzir de novo ao trocar o idioma */
function say(key, ...args){ lastSay = [key, ...args]; $('status').textContent = key ? tr(key, ...args) : ''; }

function savedLang(){
  try{ const s = localStorage.getItem('acl-lang'); if(s in STRINGS) return s; }catch{}
  return /^pt/i.test(navigator.language) ? 'pt' : 'en';
}
function applyLang(code){
  lang = code in STRINGS ? code : 'pt';
  try{ localStorage.setItem('acl-lang', lang); }catch{}
  document.documentElement.lang = STRINGS[lang].locale;
  document.title = tr('docTitle');
  for(const el of document.querySelectorAll('[data-i18n]')) el.textContent = tr(el.dataset.i18n);
  for(const el of document.querySelectorAll('[data-i18n-aria]')) el.setAttribute('aria-label', tr(el.dataset.i18nAria));
  for(const sel of [$('algo'), $('rival')]) for(const o of sel.options) o.textContent = o.value ? algoName(o.value) : tr('noRival');
  // o botão mostra a bandeira do idioma para o qual ele troca
  const next = lang === 'pt' ? 'en' : 'pt';
  $('lang').innerHTML = FLAGS[next] + `<span>${next.toUpperCase()}</span>`;
  $('lang').setAttribute('aria-label', STRINGS[next].switchTo);
  $('lang').title = STRINGS[next].switchTo;
  $('play').textContent = tr(playing ? 'pause' : 'play');
  mediaChanged(); labels(); say(...lastSay);
}
