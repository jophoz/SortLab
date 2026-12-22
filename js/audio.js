/* ---------- som ---------- */
let ac = null, master, recOut, voices = [], fileBuffer = null;
/* áudio fatiado: pedaços fora de ordem durante a ordenação e o som inteiro no final */
const grains = new Set();
let nextGrain = 0, grainPos = 0, fullNode = null;
// o arquivo escolhido tem prioridade; sem ele, vale o áudio do próprio vídeo
const soundBuffer = () => $('wave').value === 'file' ? (fileBuffer || media[mi]?.audio || null) : null;
function ensureAudio(){
  if(!ac){
    ac = new AudioContext();
    master = ac.createGain(); recOut = ac.createMediaStreamDestination();
    master.connect(ac.destination); master.connect(recOut);
    voices = [0, 1].map(() => {
      const osc = ac.createOscillator(), gain = ac.createGain();
      gain.gain.value = 0; osc.connect(gain).connect(master); osc.start();
      return { osc, gain };
    });
  }
  ac.resume().catch(() => {});
}
function stopGrains(){ grains.forEach(g => g.stop()); grains.clear(); nextGrain = 0; grainPos = 0; }
function stopFull(){ if(fullNode){ fullNode.stop(); fullNode = null; } }
function stopSliced(){ stopGrains(); stopFull(); }

/* o áudio é cortado em tantos pedaços quantas são as fatias e tocado na ordem atual delas */
function playGrains(buf, arr){
  const n = arr.length, size = Math.min(buf.duration, num('clip')) / n, now = ac.currentTime;
  if(nextGrain < now) nextGrain = now + .01;
  while(nextGrain < now + .15){               // agenda um pouco à frente para não falhar
    const src = ac.createBufferSource(), gain = ac.createGain(), fade = Math.min(.004, size / 4);
    src.buffer = buf; src.connect(gain).connect(master);
    gain.gain.setValueAtTime(0, nextGrain);
    gain.gain.linearRampToValueAtTime(1, nextGrain + fade);
    gain.gain.setValueAtTime(1, nextGrain + size - fade);
    gain.gain.linearRampToValueAtTime(0, nextGrain + size);
    src.start(nextGrain, arr[grainPos++ % n] * size, size);
    src.onended = () => grains.delete(src);
    grains.add(src);
    nextGrain += size;
  }
}
function sound(){
  if(!ac) return;
  const wave = $('wave').value, now = ac.currentTime;
  master.gain.value = num('volume') / 100;
  const buf = playing ? soundBuffer() : null;
  if(buf && phase === 'sort' && lanes[0]) playGrains(buf, lanes[0].arr);
  else stopGrains();
  if(buf && (phase === 'sweep' || phase === 'tail')){
    if(!fullNode && fin < buf.duration){
      fullNode = ac.createBufferSource(); fullNode.buffer = buf; fullNode.connect(master); fullNode.start(0, fin);
    }
  } else stopFull();
  voices.forEach((v, i) => {
    const l = lanes[i];
    let level = null;
    if(playing && l && wave !== 'file' && wave !== 'none'){
      v.osc.type = wave;
      const n = l.arr.length;
      if(phase === 'sort' && l.p < l.ops.length && l.hl) level = l.arr[l.hl[1]] / n;
      else if(phase === 'sweep' && i === 0) level = t / num('sweep');
    }
    if(level !== null) v.osc.frequency.setTargetAtTime(140 + level * 1100, now, .005);
    v.gain.gain.setTargetAtTime(level === null ? 0 : (wave === 'square' ? .06 : .18), now, .01);
  });
}
