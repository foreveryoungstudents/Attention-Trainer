const rows = t.words.map((w, i) => {
  const typed = t.typed[i];
  // каждая буква — колонка: фигура, а ровно под ней — её слот с буквой
  const cols = [...w].map((ch, k) =>
    `<span class="dc-col" style="display:flex;flex-direction:column;align-items:center">${dcShapeSvg(t.map[ch].c, t.map[ch].s)}<span class="dc-slot">${typed[k] || ''}</span></span>`
  ).join('');
  let cls = 'dc-row';
  if (done) cls += typed === w ? ' ok' : ' no';
  else if (i === t.active) cls += ' act';
  if (done && i === t.odd) cls += ' is-odd';
  const oddBtn = t.oddOn
    ? `<button type="button" class="dc-odd${t.sel === i ? ' on' : ''}" data-odd="${i}"${done ? ' disabled' : ''} title="Это слово лишнее">лишнее</button>` : '';
  const fix = done && typed !== w ? `<span class="dc-fix">${w}</span>` : '';
  // background:transparent — залишку из CSS не видно; border-width/outline-width:1px — тонкая рамка у активного блока
  const style = `background:transparent;${i === t.active && !done ? 'border-width:1px; outline-width:1px;' : ''}`;
  return `<div class="${cls}" data-row="${i}" style="${style}"><span class="dc-num">${i + 1}.</span><span class="dc-syms" style="display:flex;gap:10px;align-items:flex-start">${cols}</span>${oddBtn}${fix}</div>`;
}).join('');
