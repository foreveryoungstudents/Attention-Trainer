/* ── FOCUS ── */
/* Уровни 3–4: буквы (перенесено из grid_search.js) */
function focusLetters() {
    const lvl = getLvl();
    const cols = [4, 5, 6, 7][lvl.id - 1];
    const rows = [4, 5, 5, 6][lvl.id - 1];
    const total = cols * rows;
    const maxHits = [6, 8, 10, 12][lvl.id - 1];
    const syms = 'АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЭЮЯ'.split('');
    // level 3-4: use visually similar letters
    const confusable = ['З','Э','С', 'Р','Ь','Ъ', 'Ш','Щ', 'И','Й','Н'];
    const pool = lvl.id >= 3 ? confusable : syms;
    const tgt = pick(pool), grid = []; let cnt = 0;
    for (let i = 0; i < total; i++) {
      if (Math.random() < 0.18 && cnt < maxHits) { grid.push(tgt); cnt++; }
      else { let s; do { s = pick(pool); } while (s === tgt); grid.push(s); }
    }

    // 4 разных варианта; правильный ответ не всегда самый большой
    const low = Math.max(0, cnt - r(4));
    const opts = shu([low, low + 1, low + 2, low + 3]);

    return {
      q: `Сколько раз встречается <b style="font-size:22px">${tgt}</b>?`,
      vis: `<div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:8px;font-family:monospace;font-size:${lvl.id>=3?22:26}px">${
        grid.map(c => `<span style="color:var(--text)">${c}</span>`).join('')
      }</div>`,
      ans: String(cnt), opts: opts.map(String)
    };
}

CATS.focus = {
  name: 'Фокус внимания', desc: 'Подсчитай нужные фигуры или буквы',
  icon: '👁', bg: '#e6f1fb', fg: '#0c447c',
  gen() {
    const lvl = getLvl();
    if (lvl.id >= 3) return focusLetters();
    const counts = [28, 42, 58, 76];
    const total = counts[lvl.id - 1];
    const sh4 = ['●','■','▲','◆','★'];
    const sh6 = [...sh4, '◉','⬟','✦'];
    const pool = lvl.id >= 3 ? sh6 : sh4;
    const tgt = pick(pool);
    const items = []; let cnt = 0;
    for (let i = 0; i < total; i++) {
      const s = pick(pool); items.push(s);
      if (s === tgt) cnt++;
    }
    const opts = shu([...new Set([cnt, cnt+1, Math.max(0,cnt-1), cnt+2])].slice(0,4));
    const fontSz = lvl.id >= 3 ? 30 : 36;
    const gap = lvl.id >= 3 ? 8 : 10;
    return {
      q: `Сколько символов <b style="font-size:${fontSz}px">${tgt}</b>?`,
      vis: `<div style="width:min(420px, 100%);margin:0 auto;display:flex;flex-wrap:wrap;gap:${gap}px;justify-content:center;font-size:${fontSz}px;line-height:1">${
        items.map(s => `<span style="color:var(--text)">${s}</span>`).join('')
      }</div>`,
      ans: String(cnt), opts: opts.map(String)
    };
  }
};
