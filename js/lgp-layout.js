/* ═══════════════════════════════════════════════════════════
lgp-layout.js — оптимизация пространства логических таблиц
(logic_grid / logic_grid_kitchen / dinner, класс .lgp)

• шрифт нигде не меньше 14px: таблица, шапки, подсказки,
  примечания, кнопки, счётчик времени;
• таблица получает всю нужную ширину: текстовая колонка слева
  ужимается до 240px (максимум 480px), остальное — таблице;
• на компьютере текст слева, таблица справа; если таблица целиком
  помещается по высоте — она «прилипает» и остаётся на экране,
  пока прокручиваются подсказки;
• прокрутка разрешена: полоса прокрутки в палитре темы, тень
  у правого края и подсказка, если таблица шире области;
• отключены zoom и сжатие клеток --k: размеры стабильны;
• на телефоне (≤900px) блоки складываются в столбик, таблица
  прокручивается по горизонтали с закреплённой колонкой имён.

Файлы logic_grid.js, logic_grid_kitchen.js, dinner.js, style.css
менять не нужно — этот файл перекрывает их встроенные стили
и подменяет lgpFit/lgpSoon.

Подключить в конце index.html ПОСЛЕ fit-task.js:
<script src="js/lgp-layout.js"></script>
═══════════════════════════════════════════════════════════ */
(function () {

const CSS = `
/* ── больше полезной ширины ── */
.modal:has(.lgp) .modal-body{max-width:1760px;padding-left:1rem;padding-right:1rem}
.modal:has(.lgp) .task-vis{padding:.6rem .8rem;overflow:visible}
.modal:has(.lgp) .sess-lbl{font-size:14px}
.modal:has(.lgp) .task-lvl .lvl-btn{font-size:14px}
/* страховка от уменьшения через fit-task.js */
.modal:has(.lgp) #task-area{zoom:1 !important}

/* ── две колонки: текст слева (240–480px), таблица справа ── */
.lgp{
  display:grid;
  grid-template-columns:var(--lgp-text,minmax(16rem,1fr)) minmax(0,1fr);
  grid-template-rows:auto auto;
  align-items:start;align-content:start;
  column-gap:1.2em;row-gap:.5em;
  min-height:0;max-height:none;
}
.lgp>*{grid-column:1;min-width:0}
.lgp>:first-child{grid-row:1;overflow:visible;padding:0}
.lgp>.lgp-n{grid-row:2;align-self:start;font-size:max(14px,.85em)}
.lgp>:last-child{grid-column:2;grid-row:1 / span 2;max-width:none;margin:0;display:flex;flex-direction:column;min-width:0}
.lgp[data-pin="1"]>:last-child{position:sticky;top:var(--lgp-stick,72px)}

/* ── шрифты: пол 14px ── */
.lgp-cl{font-size:max(14px,1em)}
.lgp-t{font-size:max(14px,.9em)}
.lgp-t .g{font-size:1em;height:2.2em;padding:0 .25em;white-space:nowrap;letter-spacing:.01em}
.lgp-t th.g[colspan="1"],.lgp-t th.g:not([colspan]){min-width:5.2em}
.lgp-t .v{min-width:2.4em}
.lgp-t .v span{font-size:1em;max-height:12em;padding:.45em .12em;line-height:1.18}
.lgp-t .r{max-width:9.5em;padding:.35em .55em;line-height:1.25;font-size:1em}
.lgp-t tr:nth-child(2) th{top:calc(2.2em - 1px)}
.lgp-c{min-width:2.4em;height:2.2em;font-size:max(14px,1.1em)}
.lgp-h{font-size:max(14px,.85em)}
.lgp-b{font-size:max(14px,1em)}
.lgp-i{font-size:max(14px,.95em)}
.lgp-clock{font-size:14px}
.lgp-hr{flex-wrap:wrap}

/* ── прокрутка в палитре темы ── */
.lgp-sc{overflow:auto;max-width:100%;overscroll-behavior:contain;border-radius:8px;
  scrollbar-width:thin;scrollbar-color:var(--border2) var(--surface2)}
.lgp-sc.lgp-more{box-shadow:inset -16px 0 14px -14px var(--border2)}
.modal:has(.lgp){scrollbar-width:thin;scrollbar-color:var(--border2) var(--surface2)}
.lgp-sc::-webkit-scrollbar,.modal:has(.lgp)::-webkit-scrollbar{width:10px;height:10px}
.lgp-sc::-webkit-scrollbar-track,.modal:has(.lgp)::-webkit-scrollbar-track{background:var(--surface2)}
.lgp-sc::-webkit-scrollbar-thumb,.modal:has(.lgp)::-webkit-scrollbar-thumb{
  background:var(--border2);border-radius:8px;border:2px solid var(--surface2)}
.lgp-sc::-webkit-scrollbar-thumb:hover,.modal:has(.lgp)::-webkit-scrollbar-thumb:hover{background:var(--amber-bd)}
.lgp-sc::-webkit-scrollbar-corner{background:var(--surface2)}

/* ── телефон: столбик, таблица со своей горизонтальной прокруткой ── */
@media (max-width:900px){
  .lgp{grid-template-columns:1fr;grid-template-rows:none;row-gap:.8em}
  .lgp>*{grid-column:1;grid-row:auto}
  .lgp>:last-child{grid-column:1;grid-row:auto;position:static}
  .lgp[data-pin]>:last-child{position:static}
  .lgp-c{min-width:2.6em;height:2.6em}
  .lgp-t .v{min-width:2.6em}
}
`;

/* наш стиль всегда последний в head — переживает любую очерёдность загрузки */
function ensureStyle() {
  let s = document.getElementById('lgp-layout');
  if (!s) {
    document.head.insertAdjacentHTML('beforeend', `<style id="lgp-layout">${CSS}</style>`);
    s = document.getElementById('lgp-layout');
  }
  if (document.head.lastElementChild !== s) document.head.appendChild(s);
}
ensureStyle();
new MutationObserver(ensureStyle).observe(document.head, { childList: true });

/* ── раскладка: ширина таблицы в приоритете, текст ужимается ── */
const MIN_TEXT = 240, MAX_TEXT = 480;
let queued = false;

function fit() {
  queued = false;
  const el = document.querySelector('.modal-overlay.open .lgp');
  if (!el) return;

  /* снимаем следы старого сжатия, если оно успело примениться */
  if (el.style.maxHeight) el.style.maxHeight = '';
  if (el.style.getPropertyValue('--k')) el.style.removeProperty('--k');

  if (innerWidth <= 900) {
    if (el._tw) { el.style.removeProperty('--lgp-text'); el._tw = 0; }
    el.removeAttribute('data-pin');
    el.style.removeProperty('--lgp-stick');
    return;
  }

  const table = el.querySelector('.lgp-t'), sc = el.querySelector('.lgp-sc');
  if (!table || !sc) return;

  const gap   = parseFloat(getComputedStyle(el).columnGap) || 20;
  const avail = el.clientWidth;
  const need  = Math.ceil(table.getBoundingClientRect().width); // естественная ширина таблицы
  const tw = Math.max(MIN_TEXT, Math.min(MAX_TEXT, avail - need - gap));
  if (el._tw !== tw) { el.style.setProperty('--lgp-text', tw + 'px'); el._tw = tw; }

  /* таблица «прилипает», только если целиком помещается по высоте */
  const right  = el.lastElementChild;
  const head   = document.querySelector('.modal-head');
  const foot   = document.querySelector('.modal-foot');
  const top    = (head ? head.offsetHeight : 0) + 10;
  const availH = innerHeight - top - (foot ? foot.offsetHeight : 0) - 16;
  if (right && right.offsetHeight <= availH) {
    el.style.setProperty('--lgp-stick', top + 'px');
    el.setAttribute('data-pin', '1');
  } else {
    el.removeAttribute('data-pin');
    el.style.removeProperty('--lgp-stick');
  }

  edge(sc, table);
}

/* тень-подсказка «есть ещё» у правого края, гаснет в конце прокрутки */
function edge(sc, table) {
  if (!table) return;
  const over = table.scrollWidth > sc.clientWidth + 1;
  sc.classList.toggle('lgp-more', over && sc.scrollLeft + sc.clientWidth < sc.scrollWidth - 2);
  sc.title = over ? 'Таблица шире области — прокрутите по горизонтали' : '';
}

function schedule() { if (queued) return; queued = true; requestAnimationFrame(fit); }

/* перехватываем оригинальные lgpFit/lgpSoon: никакого --k и maxHeight */
window.lgpFit  = fit;
window.lgpSoon = () => [0, 150, 600].forEach(d => setTimeout(fit, d));

addEventListener('resize', schedule);
document.addEventListener('fullscreenchange', () => window.lgpSoon());
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => window.lgpSoon());

/* новое задание / смена уровня / появление ответа — пересчитать;
   тиканье секундомера игнорируем, чтобы не дёргать раскладку 4 раза в секунду */
new MutationObserver(ms => {
  if (ms.every(m => m.target.closest && m.target.closest('.lgp-clock'))) return;
  schedule();
}).observe(document.body, { childList: true, subtree: true });

document.addEventListener('scroll', e => {
  const sc = e.target;
  if (!(sc instanceof Element) || !sc.classList.contains('lgp-sc')) return;
  edge(sc, sc.querySelector('.lgp-t'));
}, true);

window.lgpSoon();
})();