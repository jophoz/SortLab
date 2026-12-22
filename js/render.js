/* ---------- desenho ---------- */
const FONT = '"Space Grotesk",system-ui,sans-serif';
function sourceFor(){
  if($('look').value === 'bars') return null;
  const m = media[mi];
  if(!m) return null;
  const w = m.video ? m.el.videoWidth : m.el.naturalWidth, h = m.video ? m.el.videoHeight : m.el.naturalHeight;
  return w && h ? { el: m.el, w, h } : null;
}
function fitRects(src, x, y, w, h){
  const fit = $('fit').value;
  let s = [0, 0, src.w, src.h], d = [x, y, w, h];
  if(fit === 'contain'){
    const k = Math.min(w / src.w, h / src.h);
    d = [x + (w - src.w * k) / 2, y + (h - src.h * k) / 2, src.w * k, src.h * k];
  } else if(fit === 'cover'){
    const k = Math.max(w / src.w, h / src.h);
    s = [(src.w - w / k) / 2, (src.h - h / k) / 2, w / k, h / k];
  }
  return { s, d };
}
function drawLane(l, x, y, w, h){
  const n = l.arr.length, src = sourceFor(), rows = $('dir').value === 'rows';
  const unit = Math.min(cv.width, cv.height) / 720;
  if($('showInfo').checked){
    const head = 54 * unit;
    ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
    ctx.fillStyle = '#eef0ff'; ctx.font = `700 ${22 * unit}px ${FONT}`;
    ctx.fillText(l.name, x, y + 22 * unit, w);
    ctx.fillStyle = '#9aa0c6'; ctx.font = `500 ${16 * unit}px ${FONT}`;
    ctx.fillText(`${l.cmp.toLocaleString('pt-BR')} comparações · ${l.mov.toLocaleString('pt-BR')} movimentos`, x, y + 44 * unit, w);
    y += head; h -= head;
  }
  let s, d = [x, y, w, h];
  if(src) ({ s, d } = fitRects(src, x, y, w, h));
  const [dx, dy, dw, dh] = d;
  const edge = k => rows ? Math.round(dy + k * dh / n) : Math.round(dx + k * dw / n);
  const box = k => rows ? [dx, edge(k), dw, edge(k + 1) - edge(k)] : [edge(k), dy, edge(k + 1) - edge(k), dh];
  const shape = k => {                       // área ocupada pela fatia na posição k
    if(src) return box(k);
    const [bx, by, bw, bh] = box(k), size = (l.arr[k] + 1) / n, gap = Math.min(2 * unit, (rows ? bh : bw) * .2);
    return rows ? [bx, by, bw * size, Math.max(1, bh - gap)] : [bx, by + bh * (1 - size), Math.max(1, bw - gap), bh * size];
  };
  for(let k = 0; k < n; k++){
    const v = l.arr[k];
    if(src){
      const [sx, sy, sw, sh] = s;
      if(rows) ctx.drawImage(src.el, sx, sy + v * sh / n, sw, sh / n, ...box(k));
      else ctx.drawImage(src.el, sx + v * sw / n, sy, sw / n, sh, ...box(k));
    } else {
      ctx.fillStyle = `hsl(${(250 + v / n * 145) % 360} 85% 63%)`;
      ctx.fillRect(...shape(k));
    }
  }
  if($('lines').checked && src){
    ctx.fillStyle = 'rgba(0,0,0,.65)';
    for(let k = 1; k < n; k++){
      if(rows) ctx.fillRect(dx, edge(k), dw, Math.max(1, unit));
      else ctx.fillRect(edge(k), dy, Math.max(1, unit), dh);
    }
  }
  const glow = num('glow') / 100;
  if(!glow) return;
  const mark = (k, color, alpha) => { ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.fillRect(...shape(k)); ctx.globalAlpha = 1; };
  if(phase === 'sort' && l.hl){
    const color = l.hl[0] ? '#ffb547' : '#ffffff';
    mark(l.hl[1], color, glow); if(l.hl[2] !== l.hl[1]) mark(l.hl[2], color, glow);
  } else if(phase === 'sweep'){
    const pos = Math.floor(n * t / num('sweep'));
    for(let k = 0; k < Math.min(pos, n); k++) mark(k, '#4dffa8', glow * (k > pos - 4 ? 1 : .3));
  }
}
function draw(){
  const W = cv.width, H = cv.height, unit = Math.min(W, H) / 720;
  ctx.fillStyle = '#0d0f1c'; ctx.fillRect(0, 0, W, H);
  const pad = 24 * unit, title = $('title').value.trim();
  let top = pad;
  if(title || logo){
    const size = 46 * unit;
    let x = pad;
    if(logo){
      const lw = size * logo.naturalWidth / logo.naturalHeight;
      ctx.drawImage(logo, x, top, lw, size); x += lw + 12 * unit;
    }
    ctx.fillStyle = '#ffb547'; ctx.font = `700 ${30 * unit}px ${FONT}`;
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(title, x, top + size / 2, W - x - pad);
    top += size + 16 * unit;
  }
  const w = W - 2 * pad, h = H - top - pad, two = lanes.length > 1, wide = W > H;
  lanes.forEach((l, i) => {
    if(!two) drawLane(l, pad, top, w, h);
    else if(wide) drawLane(l, pad + i * (w + pad) / 2, top, (w - pad) / 2, h);
    else drawLane(l, pad, top + i * (h + pad) / 2, w, (h - pad) / 2);
  });
}
