/* ---------- inicialização (carregado por último) ---------- */
function fillAlgoSelects(){
  for(const [k, [name]] of Object.entries(ALGOS)){
    $('algo').add(new Option(name, k));
    $('rival').add(new Option(name, k));
  }
  $('rival').add(new Option('Ninguém (só um algoritmo)', ''), 0);
  $('rival').value = '';
}

fillAlgoSelects();
restoreSettings();
bindSettings();
applySize(); labels(); reshuffle(); requestAnimationFrame(frame);
