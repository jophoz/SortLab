/* ---------- arquivos ---------- */
function loadMedia(file){
  return new Promise((ok, fail) => {
    const video = file.type.startsWith('video/'), el = document.createElement(video ? 'video' : 'img');
    el.onerror = () => fail(file.name);
    if(video){ el.muted = true; el.loop = true; el.playsInline = true; el.preload = 'auto'; el.onloadeddata = () => ok({ el, video }); }
    else el.onload = () => ok({ el, video });
    el.src = URL.createObjectURL(file);
  });
}
function mediaChanged(){
  $('mediaInfo').textContent = media.length ? `${media.length} arquivo(s) carregado(s).` : 'Sem arquivo: mostrando barras coloridas.';
  $('clearMedia').hidden = !media.length;
}
function dropMedia(){ media.forEach(m => { if(m.video) m.el.pause(); URL.revokeObjectURL(m.el.src); }); media = []; mi = 0; }
$('media').onchange = async e => {
  const files = [...e.target.files];
  if(!files.length) return;
  const loaded = await Promise.allSettled(files.map(loadMedia));
  setPlaying(false); dropMedia();
  media = loaded.filter(r => r.status === 'fulfilled').map(r => r.value);
  const bad = loaded.filter(r => r.status === 'rejected').map(r => r.reason);
  say(bad.length ? `Não consegui abrir: ${bad.join(', ')}` : '');
  mediaChanged(); rebuild();
  e.target.value = '';
};
$('clearMedia').onclick = () => { setPlaying(false); dropMedia(); mediaChanged(); rebuild(); };
$('logo').onchange = e => {
  const f = e.target.files[0];
  if(!f) return;
  loadMedia(f).then(m => { if(!m.video) logo = m.el; }).catch(() => say('Não consegui abrir o logo.'));
};
$('audio').onchange = async e => {
  const f = e.target.files[0];
  if(!f) return;
  ensureAudio();
  try{ fileBuffer = await ac.decodeAudioData(await f.arrayBuffer()); stopFile(); say(`Áudio carregado: ${f.name}`); }
  catch{ say('Não consegui ler esse áudio. Tente MP3 ou WAV.'); }
};
