/* ---------- algoritmos: cada um registra [tipo, a, b] ---------- */
function record(start, fn){
  const a = start.slice(), ops = [];
  const h = {
    a, n: a.length,
    less(i, j){ ops.push(0, i, j); return a[i] < a[j]; },
    look(i, j){ ops.push(0, i, j); },
    swap(i, j){ if(i === j) return; ops.push(1, i, j); const t = a[i]; a[i] = a[j]; a[j] = t; },
    write(i, v){ ops.push(2, i, v); a[i] = v; }
  };
  fn(h);
  return ops;
}
const ALGOS = {
  quick: ['Quick Sort', ({n, less, swap}) => {
    const stack = [[0, n - 1]];
    while(stack.length){
      const [lo, hi] = stack.pop();
      if(lo >= hi) continue;
      swap((lo + hi) >> 1, hi);
      let p = lo;
      for(let i = lo; i < hi; i++) if(less(i, hi)) swap(i, p++);
      swap(p, hi);
      stack.push([p + 1, hi], [lo, p - 1]);
    }
  }],
  merge: ['Merge Sort', ({a, n, look, write}) => {
    (function sort(lo, hi){
      if(hi - lo < 2) return;
      const mid = (lo + hi) >> 1;
      sort(lo, mid); sort(mid, hi);
      const left = a.slice(lo, mid), right = a.slice(mid, hi);
      let i = 0, j = 0, k = lo;
      while(i < left.length && j < right.length){
        look(lo + i, mid + j);
        write(k++, left[i] <= right[j] ? left[i++] : right[j++]);
      }
      while(i < left.length) write(k++, left[i++]);
      while(j < right.length) write(k++, right[j++]);
    })(0, n);
  }],
  heap: ['Heap Sort', ({n, less, swap}) => {
    function down(i, end){
      for(;;){
        let c = 2 * i + 1;
        if(c >= end) return;
        if(c + 1 < end && less(c, c + 1)) c++;
        if(!less(i, c)) return;
        swap(i, c); i = c;
      }
    }
    for(let i = (n >> 1) - 1; i >= 0; i--) down(i, n);
    for(let end = n - 1; end > 0; end--){ swap(0, end); down(0, end); }
  }],
  shell: ['Shell Sort', ({n, less, swap}) => {
    for(let g = n >> 1; g > 0; g >>= 1)
      for(let i = g; i < n; i++)
        for(let j = i; j >= g && less(j, j - g); j -= g) swap(j, j - g);
  }],
  insertion: ['Insertion Sort (inserção)', ({n, less, swap}) => {
    for(let i = 1; i < n; i++) for(let j = i; j > 0 && less(j, j - 1); j--) swap(j, j - 1);
  }],
  selection: ['Selection Sort (seleção)', ({n, less, swap}) => {
    for(let i = 0; i < n - 1; i++){
      let m = i;
      for(let j = i + 1; j < n; j++) if(less(j, m)) m = j;
      swap(i, m);
    }
  }],
  bubble: ['Bubble Sort (bolha)', ({n, less, swap}) => {
    for(let end = n - 1; end > 0; end--){
      let moved = false;
      for(let i = 0; i < end; i++) if(less(i + 1, i)){ swap(i, i + 1); moved = true; }
      if(!moved) break;
    }
  }],
  shaker: ['Shaker Sort (coqueteleira)', ({n, less, swap}) => {
    let lo = 0, hi = n - 1, moved = true;
    while(moved){
      moved = false;
      for(let i = lo; i < hi; i++) if(less(i + 1, i)){ swap(i, i + 1); moved = true; }
      hi--;
      for(let i = hi; i > lo; i--) if(less(i, i - 1)){ swap(i, i - 1); moved = true; }
      lo++;
    }
  }],
  comb: ['Comb Sort (pente)', ({n, less, swap}) => {
    let gap = n, moved = true;
    while(gap > 1 || moved){
      gap = Math.max(1, Math.floor(gap / 1.3));
      moved = false;
      for(let i = 0; i + gap < n; i++) if(less(i + gap, i)){ swap(i, i + gap); moved = true; }
    }
  }],
  gnome: ['Gnome Sort (gnomo)', ({n, less, swap}) => {
    let i = 1;
    while(i < n){
      if(i > 0 && less(i, i - 1)){ swap(i, i - 1); i--; } else i++;
    }
  }],
  radix: ['Radix Sort', ({a, n, write}) => {
    for(let d = 1; d < n; d *= 4){
      const buckets = [[], [], [], []];
      for(const v of a) buckets[Math.floor(v / d) % 4].push(v);
      buckets.flat().forEach((v, i) => write(i, v));
    }
  }],
  bogo: ['Bogo Sort (sorteio)', ({n, less, swap}) => {
    for(let tries = 0; tries < 200000; tries++){
      let ok = true;
      for(let i = 1; i < n; i++) if(less(i, i - 1)){ ok = false; break; }
      if(ok) return;
      for(let i = n - 1; i > 0; i--) swap(i, Math.floor(Math.random() * (i + 1)));
    }
  }]
};
