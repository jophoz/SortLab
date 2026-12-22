/* ---------- arquivos ---------- */
function loadMedia(file){
  return new Promise((ok, fail) => {
    const video = file.type.startsWith('video/'), el = document.createElement(video ? 'video' : 'img');
    el.onerror = () => fail(file.name);
    if(video){ el.muted = true; el.loop = true; el.playsInline = true; el.preload = 'auto'; el.onloadeddata = () => ok({ el, video, name: file.name }); }
    else el.onload = () => ok({ el, video, name: file.name });
    el.src = URL.createObjectURL(file);
  });
}
async function videoAudio(file){
  try{ return await ac.decodeAudioData(await file.arrayBuffer()); }
  catch{ return null; }                        // vídeo sem som ou formato não suportado
}
function mediaChanged(){
  $('mediaInfo').textContent = media.length ? tr('mediaCount', media.length) : tr('noMedia');
  $('clearMedia').hidden = !media.length;
}
function dropMedia(){ media.forEach(m => { if(m.video) m.el.pause(); URL.revokeObjectURL(m.el.src); }); media = []; mi = 0; }
$('media').onchange = async e => {
  const files = [...e.target.files];
  if(!files.length) return;
  if(files.some(f => f.type.startsWith('video/'))) ensureAudio();
  const loaded = await Promise.allSettled(files.map(async f => {
    const m = await loadMedia(f);
    if(m.video) m.audio = await videoAudio(f);
    return m;
  }));
  setPlaying(false); dropMedia();
  media = loaded.filter(r => r.status === 'fulfilled').map(r => r.value);
  const bad = loaded.filter(r => r.status === 'rejected').map(r => r.reason);
  say(bad.length ? 'openFailed' : '', bad.join(', '));
  if(media.some(m => m.audio) && !bad.length){
    // o áudio escolhido tem prioridade; o som do vídeo só entra sem ele
    if(fileBuffer){ if($('wave').value === 'file') say('fileWins'); }
    else { $('wave').value = 'file'; labels(); persist(); say('videoAudio'); }
  }
  mediaChanged(); rebuild();
  e.target.value = '';
};
$('clearMedia').onclick = () => { setPlaying(false); dropMedia(); mediaChanged(); rebuild(); };
$('logo').onchange = e => {
  const f = e.target.files[0];
  if(!f) return;
  loadMedia(f).then(m => { if(!m.video) logo = m.el; }).catch(() => say('logoFailed'));
};
$('audio').onchange = async e => {
  const f = e.target.files[0];
  if(!f) return;
  ensureAudio();
  try{ fileBuffer = await ac.decodeAudioData(await f.arrayBuffer()); stopSliced(); labels(); say('audioLoaded', f.name); }
  catch{ say('audioFailed'); }
  e.target.value = '';
};
$('clearAudio').onclick = () => {
  fileBuffer = null; stopSliced(); labels();
  say(media[mi]?.audio ? 'videoAudio' : '');
};
