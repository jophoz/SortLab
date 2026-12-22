/* ---------- exportação ---------- */
function pickMime(format, withAudio){
  const list = format === 'mp4'
    ? (withAudio ? ['video/mp4;codecs=avc1.64002A,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4'] : ['video/mp4;codecs=avc1.64002A', 'video/mp4'])
    : (withAudio ? ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'] : ['video/webm;codecs=vp9', 'video/webm']);
  return list.find(m => MediaRecorder.isTypeSupported(m));
}
function lock(on){
  $('panel').disabled = on;
  for(const id of ['play','restart','shuffle','export']) $(id).disabled = on;
  $('cancel').hidden = !on;
}
$('export').onclick = () => {
  if(!window.MediaRecorder || !cv.captureStream) return say('Este navegador não grava vídeo. Use Chrome ou Edge no computador.');
  const withAudio = $('wave').value !== 'none';
  if($('wave').value === 'file' && !fileBuffer) return say('Escolha o arquivo de áudio ou troque o tipo de som.');
  let format = $('format').value, mime = pickMime(format, withAudio), note = '';
  if(!mime){ format = format === 'mp4' ? 'webm' : 'mp4'; mime = pickMime(format, withAudio); note = ` (o navegador só permitiu ${format.toUpperCase()})`; }
  if(!mime) return say('Este navegador não grava vídeo. Use Chrome ou Edge no computador.');
  ensureAudio(); setPlaying(false); stopFile(); fromStart(); draw();
  const stream = cv.captureStream(num('fps'));
  if(withAudio) stream.addTrack(recOut.stream.getAudioTracks()[0]);
  chunks = []; result = null; cancelled = false; $('save').hidden = true;
  try{
    rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: Math.round(cv.width * cv.height * num('fps') * .12) });
    rec.ondataavailable = e => e.data.size && chunks.push(e.data);
    rec.onstop = () => {
      stream.getVideoTracks().forEach(x => x.stop());
      rec = null; lock(false);
      if(cancelled){ say('Gravação cancelada.'); return; }
      const blob = new Blob(chunks, { type: mime.split(';')[0] });
      result = { blob, name: `astro-cat-lab-${$('algo').value}-${Date.now()}.${format}` };
      $('save').hidden = false;
      say(`Vídeo pronto: ${(blob.size / 1048576).toFixed(1).replace('.', ',')} MB${note}. Clique em "Salvar vídeo".`);
    };
    rec.start(1000);
  }catch{
    rec = null; return say('A gravação falhou. Tente uma resolução menor ou WebM.');
  }
  lock(true);
  say(`Gravando em tempo real${note}. Deixe esta janela visível até terminar.`);
  setPlaying(true);
};
$('cancel').onclick = () => { cancelled = true; setPlaying(false); if(rec && rec.state !== 'inactive') rec.stop(); };
document.addEventListener('visibilitychange', () => {
  if(!rec) return;
  if(document.hidden && rec.state === 'recording') rec.pause();
  else if(!document.hidden && rec.state === 'paused'){ last = performance.now(); rec.resume(); }
});
$('save').onclick = async () => {
  if(!result) return;
  if(window.claude?.use){
    const downloads = await window.claude.use('downloads');
    if(!downloads) return say('Não é possível salvar nesta visualização. Abra a página no navegador do computador.');
    try{ await downloads.save({ filename: result.name, data: result.blob }); say('Vídeo salvo.'); }
    catch(err){
      say(err.code === 'declined' ? 'Salvamento cancelado. O botão continua disponível.' :
        'Não consegui salvar aqui. Abra a página no navegador do computador e tente de novo.');
    }
  } else {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(result.blob); a.download = result.name; a.click();
  }
};
