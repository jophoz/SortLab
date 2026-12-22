/* ---------- inicialização (carregado por último) ---------- */
function fillAlgoSelects(){
  // os nomes são preenchidos por applyLang()
  for(const k of Object.keys(ALGOS)){
    $('algo').add(new Option('', k));
    $('rival').add(new Option('', k));
  }
  $('rival').add(new Option('', ''), 0);
  $('rival').value = '';
}

fillAlgoSelects();
restoreSettings();
bindSettings();
applyLang(savedLang());
$('lang').onclick = () => applyLang(lang === 'pt' ? 'en' : 'pt');
applySize(); reshuffle(); requestAnimationFrame(frame);
