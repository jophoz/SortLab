/* ---------- utilidades compartilhadas ---------- */
const $ = id => document.getElementById(id);
const cv = $('cv'), ctx = cv.getContext('2d');

const num = id => +$(id).value;
const say = msg => { $('status').textContent = msg; };
