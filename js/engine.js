/* ---------- estado ---------- */
let media = [], mi = 0, logo = null;
let base = [], lanes = [], phase = 'pre', t = 0, playing = false, stepAcc = 0, last = performance.now(), fin = 0; // fin: segundos já tocados do som inteiro
let rec = null, chunks = [], result = null, cancelled = false;

const count = () => ($('algo').value === 'bogo' || $('rival').value === 'bogo') ? Math.min(7, num('slices')) : num('slices');

function makeShuffle(){
  const n = count(), a = [...Array(n).keys()], mode = $('mode').value;
  const rnd = m => Math.floor(Math.random() * m);
  const sw = (i, j) => { const x = a[i]; a[i] = a[j]; a[j] = x; };
  if(mode === 'reverse') a.reverse();
  else if(mode === 'nearly'){
    for(let k = 0; k < Math.max(1, n / 10); k++){ const i = rnd(n - 1); sw(i, Math.min(n - 1, i + 1 + rnd(4))); }
  } else if(mode === 'saw'){
    const out = [], teeth = Math.min(4, n >> 1);
    for(let k = 0; k < teeth; k++) for(let i = k; i < n; i += teeth) out.push(i);
    return out;
  } else {
    do { for(let i = n - 1; i > 0; i--) sw(i, rnd(i + 1)); } while(a.every((v, i) => v === i));
  }
  return a;
}
function rebuild(){
  const keys = [$('algo').value, $('rival').value].filter(Boolean);
  lanes = keys.map(k => ({ key: k, ops: record(base, ALGOS[k]), arr: base.slice(), p: 0, cmp: 0, mov: 0, hl: null }));
  phase = 'pre'; t = 0; stepAcc = 0; fin = 0; stopSliced();
}
function reshuffle(){ base = makeShuffle(); rebuild(); }

function laneCost(l){
  let c = 0;
  for(let i = 0; i < l.ops.length; i += 3) if($('showCmp').checked || l.ops[i]) c++;
  return c;
}
let rate = 1;
function startSort(){
  phase = 'sort'; t = 0; stepAcc = 0;
  rate = $('speedBy').value === 'sps' ? num('sps') : Math.max(1, ...lanes.map(laneCost)) / num('duration');
}
function advance(l, budget){
  const anim = $('showCmp').checked;
  while(l.p < l.ops.length){
    const k = l.ops[l.p], a = l.ops[l.p + 1], b = l.ops[l.p + 2];
    const cost = (k || anim) ? 1 : 0;
    if(cost > budget) return;
    budget -= cost; l.p += 3;
    if(k === 0){ l.cmp++; if(anim) l.hl = [0, a, b]; }
    else if(k === 1){ const x = l.arr[a]; l.arr[a] = l.arr[b]; l.arr[b] = x; l.mov++; l.hl = [1, a, b]; }
    else { l.arr[a] = b; l.mov++; l.hl = [1, a, a]; }
  }
}
function tick(dt){
  t += dt;
  if(phase === 'pre'){ if(t >= num('pre')) startSort(); }
  else if(phase === 'sort'){
    stepAcc += dt * rate;
    const steps = Math.floor(stepAcc); stepAcc -= steps;
    lanes.forEach(l => advance(l, steps));
    if(lanes.every(l => l.p >= l.ops.length)){ lanes.forEach(l => l.hl = null); phase = 'sweep'; t = 0; fin = 0;
      const m = media[mi];                      // vídeo volta ao começo junto com o próprio som
      if(m?.video && m.audio && soundBuffer() === m.audio) m.el.currentTime = 0;
    }
  }
  else if(phase === 'sweep'){ fin += dt; if(t >= num('sweep')){ phase = 'tail'; t = 0; } }
  else if(phase === 'tail'){
    fin += dt;
    const full = soundBuffer()?.duration || 0;  // espera o som inteiro terminar
    if(t < num('tail') || fin < full) return;
    if($('nextMedia').checked && mi < media.length - 1){ showMedia(mi + 1); reshuffle(); }
    else finish();
  }
}
function finish(){
  phase = 'done'; setPlaying(false);
  if(rec) setTimeout(() => rec && rec.state !== 'inactive' && rec.stop(), 150);
}
