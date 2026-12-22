/* ---------- exportação ---------- */
function pickMime(format, withAudio){
  const list = format === 'mp4'
    ? (withAudio ? ['video/mp4;codecs=avc1.64002A,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4'] : ['video/mp4;codecs=avc1.64002A', 'video/mp4'])
    : (withAudio ? ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'] : ['video/webm;codecs=vp9', 'video/webm']);
  return list.find(m => MediaRecorder.isTypeSupported(m));
}
// aviso quando o navegador não aceitou o formato escolhido (note = formato usado)
const onlyNote = f => f ? tr('onlyFormat', f) : '';
function lock(on){
  $('panel').disabled = on;
  for(const id of ['play','restart','shuffle','export']) $(id).disabled = on;
  $('cancel').hidden = !on;
}
$('export').onclick = () => {
  if(!window.MediaRecorder || !cv.captureStream) return say('noRecorder');
  const withAudio = $('wave').value !== 'none';
  if($('wave').value === 'file' && !fileBuffer){
    // só contam os arquivos que vão aparecer no vídeo: o primeiro, ou todos se passar para o próximo
    const shown = $('nextMedia').checked ? media : media.slice(0, 1);
    const mute = shown.filter(m => !m.audio).map(m => m.name);
    if(!shown.length) return say('needAudio');
    if(mute.length) return say('noSoundIn', mute.join(', '));
  }
  let format = $('format').value, mime = pickMime(format, withAudio), note = '';
  if(!mime){ format = format === 'mp4' ? 'webm' : 'mp4'; mime = pickMime(format, withAudio); note = format.toUpperCase(); }
  if(!mime) return say('noRecorder');
  ensureAudio(); setPlaying(false); fromStart(); draw();
  const stream = cv.captureStream(num('fps'));
  if(withAudio) stream.addTrack(recOut.stream.getAudioTracks()[0]);
  chunks = []; result = null; cancelled = false; $('save').hidden = true;
  try{
    rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: Math.round(cv.width * cv.height * num('fps') * .12) });
    rec.ondataavailable = e => e.data.size && chunks.push(e.data);
    rec.onstop = () => {
      stream.getVideoTracks().forEach(x => x.stop());
      rec = null; lock(false);
      if(cancelled){ say('cancelled'); return; }
      const blob = new Blob(chunks, { type: mime.split(';')[0] });
      result = { blob, name: `astro-cat-lab-${$('algo').value}-${Date.now()}.${format}` };
      $('save').hidden = false;
      say('ready', fmt(blob.size / 1048576, 1), onlyNote(note));
    };
    rec.start(1000);
  }catch{
    rec = null; return say('recFailed');
  }
  lock(true);
  say('recording', onlyNote(note));
  setPlaying(true);
};
$('cancel').onclick = () => { cancelled = true; setPlaying(false); if(rec && rec.state !== 'inactive') rec.stop(); };
document.addEventListener('visibilitychange', () => {
  if(document.hidden) stopSliced();             // o áudio não pode seguir com a tela parada
  if(!rec) return;
  if(document.hidden && rec.state === 'recording') rec.pause();
  else if(!document.hidden && rec.state === 'paused'){ last = performance.now(); rec.resume(); }
});
$('save').onclick = async () => {
  if(!result) return;
  if(window.claude?.use){
    const downloads = await window.claude.use('downloads');
    if(!downloads) return say('cantSaveHere');
    try{ await downloads.save({ filename: result.name, data: result.blob }); say('saved'); }
    catch(err){
      say(err.code === 'declined' ? 'saveDeclined' : 'saveFailed');
    }
  } else {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(result.blob); a.download = result.name; a.click();
  }
};
