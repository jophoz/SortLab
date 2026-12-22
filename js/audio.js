/* ---------- som ---------- */
let ac = null, master, recOut, voices = [], fileBuffer = null, fileNode = null;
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
function stopFile(){ if(fileNode){ fileNode.stop(); fileNode = null; } }
function sound(){
  if(!ac) return;
  const wave = $('wave').value, now = ac.currentTime;
  master.gain.value = num('volume') / 100;
  if(wave === 'file' && playing && fileBuffer){
    if(!fileNode){ fileNode = ac.createBufferSource(); fileNode.buffer = fileBuffer; fileNode.loop = true; fileNode.connect(master); fileNode.start(); }
  } else stopFile();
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
