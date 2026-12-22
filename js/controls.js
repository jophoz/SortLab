/* ---------- controle ---------- */
function setPlaying(on){
  playing = on; last = performance.now();
  $('play').textContent = on ? 'Pausar' : 'Reproduzir';
  const m = media[mi];
  if(m && m.video){ if(on) m.el.play().catch(() => {}); else m.el.pause(); }
}
function showMedia(i){
  const old = media[mi];
  if(old && old.video) old.el.pause();
  mi = i;
  const m = media[mi];
  if(m && m.video){ m.el.currentTime = 0; if(playing) m.el.play().catch(() => {}); }
}
function frame(now){
  const dt = Math.min((now - last) / 1000, .25);
  last = now;
  if(playing) tick(Math.max(0, dt));
  draw(); sound();
  requestAnimationFrame(frame);
}
function fromStart(){ showMedia(0); rebuild(); }

$('play').onclick = () => {
  if(playing) return setPlaying(false);
  ensureAudio();
  if(phase === 'done') fromStart();
  setPlaying(true);
};
$('restart').onclick = () => { setPlaying(false); fromStart(); };
$('shuffle').onclick = () => { setPlaying(false); showMedia(0); reshuffle(); };
$('full').onclick = () => cv.requestFullscreen?.().catch(() => say('Tela cheia não está disponível aqui.'));
addEventListener('keydown', e => {
  if(e.code === 'Space' && !/INPUT|SELECT|BUTTON/.test(e.target.tagName)){ e.preventDefault(); $('play').click(); }
});
for(const [tab, pane] of [['tabA', 'paneA'], ['tabB', 'paneB']]){
  $(tab).onclick = () => {
    for(const [x, p] of [['tabA', 'paneA'], ['tabB', 'paneB']]){ $(x).setAttribute('aria-selected', x === tab); $(p).hidden = p !== pane; }
  };
}
