/* ---------- ajustes ---------- */
const SAVED = ['algo','rival','slices','mode','duration','wave','clip','volume','res','fps','format','fit','look','dir','speedBy','sps','pre','sweep','tail','glow','title','nextMedia','showCmp','lines','showInfo'];
const UNITS = { slices:'', duration:' s', volume:'%', clip:' s', sps:'', pre:' s', sweep:' s', tail:' s', glow:'%' };
function labels(){
  for(const [id, u] of Object.entries(UNITS)) $(id + 'Out').textContent = fmt(id === 'slices' ? count() : $(id).value) + u;
  $('bogoHint').hidden = !($('algo').value === 'bogo' || $('rival').value === 'bogo');
  $('audioBox').hidden = $('clipBox').hidden = $('wave').value !== 'file';
  $('clearAudio').hidden = $('wave').value !== 'file' || !fileBuffer;
}
function applySize(){
  const [w, h] = $('res').value.split('x').map(Number);
  cv.width = w; cv.height = h;
}
function restoreSettings(){
  try{
    const old = JSON.parse(localStorage.getItem('acl-sort') || '{}');
    for(const id of SAVED) if(id in old){
      const el = $(id);
      if(el.type === 'checkbox') el.checked = old[id]; else el.value = old[id];
    }
  }catch{}
}
function persist(){
  try{ localStorage.setItem('acl-sort', JSON.stringify(Object.fromEntries(SAVED.map(id => [id, $(id).type === 'checkbox' ? $(id).checked : $(id).value])))); }catch{}
}
function bindSettings(){
  for(const id of SAVED){
    $(id).addEventListener('input', () => {
      if(['algo','rival','slices','mode'].includes(id)){
        setPlaying(false); showMedia(0);
        if(id === 'mode' || base.length !== count()) reshuffle(); else rebuild();
      }
      if(id === 'res') applySize();
      labels(); persist();
    });
  }
}
