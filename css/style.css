/* ═══════════════════════════════════════
   ATTENTION TRAINER — main styles
═══════════════════════════════════════ */

/* Шрифт Manrope (как на главной странице) */
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,500;1,7..72,400&display=swap');

/* ─── Светлая тема (по умолчанию) ───
   Палитра: бежевый #d8cdb5 · песочный #cab181 · сланцевый #77898b
            кирпичный #a14534 · терракота #c85f31 · приглушённый зелёный #7d8b7c */
:root {
  color-scheme: light;
  --bg: #d8cdb5; --surface: #f4efe3; --surface2: #ead9bd;
  --border: #cab181; --border2: #b89c68;
  --text: #2a2320; --text2: #46585a; --text3: #556462;
  --title: #14284b; --subtitle: #556853;
  --btn-bg: #14284b; --btn-text: #f1ead8; --btn-border: #14284b;
  --stripe: #a14534; --hover-text: #7a6339;
  /* верно — приглушённый зелёный, ошибка — кирпичный,
     выбор — сланцевый, подсказка — песочный/терракота */
  --green: #3f5a3e; --green-bg: #dfe5d3; --green-bd: #7d8b7c;
  --red: #7c3a0c;   --red-bg: #f6dcbf;   --red-bd: #c2661c;   /* ошибка: оранжевый, не розовый */
  --blue: #14284b;  --blue-bg: #cfd9d9;  --blue-bd: #77898b;
  --amber: #6b4a1c; --amber-bg: #ecdcb8; --amber-bd: #c85f31;
  --teal-bd: #7d8b7c;
  /* цвета уровней (точки на главной) — единственное место, где они заданы */
  --lvl-1: #7d8b7c; --lvl-2: #cab181; --lvl-3: #c9835f; --lvl-4: #a14534;
  /* «Внимание к тексту»: верно / отчасти / не верно / отметка в тексте.
     На светлом фоне песочный бледный, поэтому «отчасти» и отметка темнее */
  --res-ok: var(--lvl-1); --res-part: #a58437; --res-bad: var(--lvl-3); --res-mark: #8a6a2c;
  --font-read: 'Literata', Georgia, 'Times New Roman', serif;   /* шрифт отрывков для чтения */
  --tr-line: var(--border2);   /* черта слева у отрывка: светлая тема — цвет рамки кнопок */
  /* рисованные руки (bihem.js): пальцы / ладонь / согнутые / большой, линия между частями, внешний контур */
  --hand-f: #f0d9b0; --hand-p: #fbf0dc; --hand-c: #dfbc8d; --hand-t: #ebcb9a; --hand-line: #9a7a48; --hand-ol: #745630; --hand-shade: #8a6a3a; --hand-pd: #dcc28f;
  --radius: 12px; --radius-lg: 14px;
  --shadow: 0 7px 24px rgba(84, 60, 40, .12);
}

/* ─── Тёмная тема: атрибут data-theme ставит js/theme.js ─── */
:root[data-theme="light"] { color-scheme: light; }
:root[data-theme="dark"] {
  color-scheme: dark;
  --bg: #0d1117; --surface: #151b23; --surface2: #212830;
  --border: #2d343e; --border2: #3d444d;
  --text: #f1ead8; --text2: #bcc8c2; --text3: #93a39d;
  --title: #f1ead8; --subtitle: #a9bba8;
  --btn-bg: #212830; --btn-text: #e9e1cf; --btn-border: #3d444d;
  --stripe: #7e4733; --hover-text: #e3c4a8;
  --green: #b9cdb0; --green-bg: #1a261d; --green-bd: #7d8b7c;
  --red:   #f2bb86; --red-bg:   #2e1c0d; --red-bd:   #c2661c;
  --blue:  #c9d3dc; --blue-bg:  #1c2430; --blue-bd:  #6f7f8a;
  --amber: #e3cd9c; --amber-bg: #2a2314; --amber-bd: #cab181;
  --teal-bd: #7d8b7c;
  --tr-line: var(--lvl-3);
  --res-part: var(--lvl-2); --res-mark: var(--lvl-2);
  --shadow: 0 7px 24px rgba(0, 0, 0, .35);
}

* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: var(--bg); color: var(--text); min-height: 100vh; line-height: 1.5; -webkit-text-size-adjust: 100%; }
/* тонкая акцентная полоса сверху */
body::before { content: ""; display: block; height: 6px; background: var(--stripe); }
button { font-family: inherit; }

/* ─── App shell ─── */
.app { max-width: 1100px; margin: 0 auto; padding: 2rem 1.5rem 4rem; }

/* ─── Header ─── */
.header { display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.5rem; }
.header-left h1 { font-size: clamp(24px, 5vw, 30px); font-weight: 800; letter-spacing: -.035em; line-height: 1.2; color: var(--title); }
.header-left p { font-size: 14px; font-weight: 700; color: var(--subtitle); margin-top: 4px; }
.rand-btn { display: flex; align-items: center; gap: 8px; background: var(--btn-bg); color: var(--btn-text); border: none; border-radius: 12px; padding: 12px 22px; font-size: 15px; font-weight: 500; cursor: pointer; white-space: nowrap; transition: opacity .15s; }
.rand-btn:hover { opacity: .85; }
.rand-btn svg { width: 18px; height: 18px; stroke: var(--btn-text); fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

/* ─── Theme toggle ─── */
.header-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.theme-btn { background: var(--surface); border: 1px solid var(--border2); border-radius: 12px; padding: 12px 18px; font-size: 14px; font-weight: 500; color: var(--text2); cursor: pointer; white-space: nowrap; font-family: inherit; transition: all .15s; }
.theme-btn:hover { border-color: var(--text3); color: var(--text); }

/* ─── Level picker ─── */
.level-bar { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 1.75rem; align-items: center; }
.level-bar-label { font-size: 13px; color: var(--text3); font-weight: 500; margin-right: 4px; }
.lvl-btn { display: flex; align-items: center; gap: 6px; background: var(--surface); border: 1px solid var(--border2); border-radius: 10px; padding: 8px 16px; font-size: 14px; font-weight: 500; color: var(--text2); cursor: pointer; transition: all .15s; font-family: inherit; }
.lvl-btn:hover { border-color: var(--text3); color: var(--text); }
.lvl-btn.active { background: var(--btn-bg); border-color: var(--btn-border); color: var(--btn-text); }
.lvl-emoji { font-size: 16px; }
.lvl-label { font-size: 14px; }

/* ─── Section label ─── */
.section-label { font-size: 12px; font-weight: 700; letter-spacing: .09em; text-transform: uppercase; color: var(--text2); margin: 1.75rem 0 .7rem; }

/* ─── Category grid ─── */
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
@media (max-width: 700px) { .grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 420px) { .grid { grid-template-columns: 1fr; } }

.card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 1.25rem; cursor: pointer; transition: border-color .15s, box-shadow .15s; display: flex; flex-direction: column; gap: 10px; }
.card:hover { border-color: var(--border2); box-shadow: var(--shadow); }
.card-icon { width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 22px; }
.card-name { font-size: 16px; font-weight: 700; transition: color .2s ease; }
.card-desc { font-size: 13px; font-weight: 500; color: var(--text2); line-height: 1.5; }

/* ─── Modal overlay ─── */
.modal-overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,.45); z-index: 1000; align-items: stretch; justify-content: center; padding: 0; }
.modal-overlay.open { display: flex; }

.modal { background: var(--bg); border-radius: 0; width: 100%; max-width: none; height: 100vh; height: 100dvh; max-height: none; overflow-y: auto; box-shadow: none; display: flex; flex-direction: column; }
.modal-head { padding: .85rem 1.5rem; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; position: sticky; top: 0; background: var(--surface); z-index: 1; }
.modal-title { font-size: 19px; font-weight: 800; letter-spacing: -.025em; color: var(--title); }
.modal-badge { font-size: 12px; padding: 4px 12px; border-radius: 8px; font-weight: 500; }
.modal-close { background: none; border: none; cursor: pointer; color: var(--text2); width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 20px; transition: background .15s; }
.modal-close:hover { background: var(--surface2); }
.modal-body { padding: 1rem 1.5rem; flex: 1; width: 100%; max-width: 900px; margin: 0 auto; }
.modal-foot { padding: 1rem 1.5rem; border-top: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; position: sticky; bottom: 0; background: var(--surface); }

/* ─── Task UI ─── */
.sess-lbl { font-size: 12px; color: var(--text3); text-align: center; margin-bottom: .6rem; }
.tbar-wrap { height: 4px; background: var(--border); border-radius: 2px; margin-bottom: 1.5rem; }
.tbar { height: 100%; border-radius: 2px; transition: width .1s linear, background-color .3s; background: var(--lvl-1); }
.tbar[data-state="mid"] { background: var(--lvl-2); }
.tbar[data-state="low"] { background: var(--lvl-3); }

.task-q { font-size: 18px; text-align: center; line-height: 1.6; margin-bottom: 1rem; }
.task-vis { background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow); border-radius: var(--radius); padding: 1.25rem; text-align: center; line-height: 2; margin-bottom: .5rem; overflow-x: auto; }

.opts { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 1.25rem; }
.opt { background: var(--surface); border: 1px solid var(--border2); border-radius: 10px; padding: 13px 14px; font-size: 16px; color: var(--text); cursor: pointer; transition: all .15s; text-align: center; font-family: inherit; }
.opt:hover:not(:disabled) { background: var(--surface2); }
.opt.ok { background: var(--green-bg); border-color: var(--green-bd); color: var(--green); }
.opt.no { background: var(--red-bg); border-color: var(--red-bd); color: var(--red); }
.opt:disabled { cursor: default; }

.feedback { margin-top: 1rem; padding: 12px 18px; border-radius: 10px; font-size: 16px; text-align: center; }
.feedback.ok { background: var(--green-bg); color: var(--green); }
.feedback.no { background: var(--red-bg); color: var(--red); }

.score-label { font-size: 14px; color: var(--text2); }
.score-label b { color: var(--text); }
.next-btn { background: var(--btn-bg); color: var(--btn-text); border: none; border-radius: 10px; padding: 10px 24px; font-size: 16px; font-weight: 500; cursor: pointer; transition: opacity .15s; font-family: inherit; }
.next-btn:hover { opacity: .85; }

/* ─── Schulte ─── */
.schulte-grid { display: grid; gap: 4px; margin: 0 auto; }
.sc-cell { background: var(--surface); border: 1px solid var(--border2); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-weight: 600; cursor: pointer; aspect-ratio: 1; transition: all .1s; user-select: none; }
.sc-cell:hover { background: var(--surface2); }
.sc-cell.hit { background: var(--green-bg); border-color: var(--green-bd); color: var(--green); }
.sc-cell.mis { background: var(--red-bg); border-color: var(--red-bd); color: var(--red); }
.sc-cell.chaos { border: none; }
.sc-cell.s-dark   { background: #14284b; color: #f1ead8; }
.sc-cell.s-dark:hover { background: #1d3866; }
:root[data-theme="dark"] .sc-cell.s-dark { background: #2a323d; color: #e9e1cf; }
:root[data-theme="dark"] .sc-cell.s-dark:hover { background: #343d4a; }
.sc-cell.s-blue   { background: var(--blue-bg);  color: var(--blue); }
.sc-cell.s-amber  { background: var(--amber-bg); color: var(--amber); }
.sc-cell.s-green  { background: var(--green-bg); color: var(--green); }
.sc-cell.s-coral  { background: #f3d9cb; color: #7a2d12; }
.sc-cell.s-purple { background: #c9d1e0; color: #1f3566; }
.sc-info { text-align: center; font-size: 15px; color: var(--text2); margin-bottom: .75rem; }
.sc-target { font-size: 26px; font-weight: 700; color: var(--blue-bd); }

/* ─── Memory grid ─── */
.mgrid { display: grid; gap: 4px; margin: 0 auto; }
.mcell { background: var(--surface); border: 1px solid var(--border); border-radius: 6px; aspect-ratio: 1; cursor: pointer; transition: all .15s; }
.mcell.filled   { background: var(--text); }
.mcell.selected { background: var(--blue-bd); }
.mcell.correct  { background: var(--green-bg); border-color: var(--green-bd); }
.mcell.wrong    { background: var(--red-bg);   border-color: var(--red-bd); }
.mcell.missed   { background: var(--amber-bg); border-color: var(--amber-bd); }
.mem-cd { font-size: 56px; font-weight: 700; color: var(--text); text-align: center; margin: 1rem 0; }

/* ─── Diff ─── */
.diff-wrap { display: flex; align-items: flex-start; gap: 24px; justify-content: center; flex-wrap: wrap; }
.diff-sep { width: 2px; align-self: stretch; background: var(--border); border-radius: 2px; }
.diff-img { display: grid; grid-template-columns: repeat(var(--diff-cols), 56px); grid-auto-rows: 56px; gap: 4px; }
.diff-cell { width: 100%; height: 100%; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 30px; cursor: pointer; border: 1px solid var(--border); transition: all .15s; }
.diff-cell.found { border-color: var(--green-bd); background: var(--green-bg); }
.diff-cell.wc    { background: var(--red-bg); border-color: var(--red-bd); }
.diff-lbl { font-size: 13px; color: var(--text3); text-align: center; margin-bottom: 8px; font-weight: 600; }
/* карточка поля: толщина рамки и padding (2px + 8px) учитывает diffFit() в diff.js — не менять без правки pad */
.diff-card { border: 2px solid var(--border); border-radius: var(--radius-lg); padding: 8px; background: var(--surface); box-shadow: var(--shadow); text-align: center; }
.diff-card .diff-lbl { margin-bottom: 6px; }
.diff-hint { text-align: center; font-size: 15px; color: var(--text2); margin: -4px 0 8px; }
.diff-cnt  { text-align: center; font-size: 14px; color: var(--text2); margin-top: 10px; }
.diff-skip { display: block; margin: 14px auto 0; }
.diff-miss { outline: 3px solid var(--amber-bd); outline-offset: -3px; }   /* пропущенные отличия */

@media (max-width: 600px) {
  .diff-wrap { gap: 14px; }
  .diff-sep  { width: 100%; height: 2px; align-self: stretch; }
  .diff-img  { grid-template-columns: repeat(var(--diff-cols), 38px); grid-auto-rows: 38px; }
  .diff-cell { font-size: 20px; border-radius: 6px; }
  .diff-lbl  { font-size: 12px; }
}

@media (max-width: 400px) {
  .diff-img  { grid-template-columns: repeat(var(--diff-cols), 30px); grid-auto-rows: 30px; }
  .diff-cell { font-size: 16px; }
}

/* ─── Text attention ─── */
.tw { cursor: pointer; border-radius: 4px; padding: 2px 3px; transition: background .15s; }
.tw:hover { background: var(--surface2); }
.tw.hit  { background: var(--green-bg); color: var(--green); }
.tw.mis  { background: var(--red-bg);   color: var(--red); }
.tw.show { background: var(--amber-bg); color: var(--amber); }

/* ─── Bihem match ─── */
.bihem-wrap { display: flex; gap: 12px; align-items: stretch; flex-wrap: wrap; margin-top: .5rem; }
.bihem-col  { flex: 1; min-width: 120px; display: flex; flex-direction: column; gap: 8px; }
.bihem-hdr  { font-size: 12px; color: var(--text3); text-align: center; margin-bottom: 2px; }
.bihem-cell { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 12px; text-align: center; font-size: 15px; font-weight: 500; cursor: pointer; transition: all .15s; min-height: 50px; display: flex; align-items: center; justify-content: center; }
.bihem-cell:hover:not(.ok) { background: var(--surface2); }
.bihem-cell.sel { border-color: var(--blue-bd); background: var(--blue-bg); color: var(--blue); }
.bihem-cell.ok  { background: var(--green-bg); border-color: var(--green-bd); color: var(--green); cursor: default; }
.bihem-cell.no  { background: var(--red-bg);   border-color: var(--red-bd);   color: var(--red); }

/* ─── Anagram ─── */
.anagram-letters { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; margin: 1rem 0; }
.ana-tile { width: 48px; height: 56px; background: var(--surface); border: 1px solid var(--border2); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 700; cursor: pointer; transition: all .15s; user-select: none; }
.ana-tile:hover:not(.used) { background: var(--surface2); border-color: var(--blue-bd); }
.ana-tile.used { opacity: .25; cursor: default; }
.anagram-answer { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; min-height: 60px; padding: 10px; background: transparent; border-radius: 12px; border: 1px dashed var(--border2); margin: .75rem 0; }
.ana-slot { width: 48px; height: 48px; background: var(--surface); border: 1px solid var(--border2); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 700; cursor: pointer; }
.ana-slot:hover { background: var(--surface2); }

/* ─── Exception / speech ─── */
.exc-box { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin: 1rem 0; }
.exc-item { font-size: 17px; font-weight: 500; background: var(--surface); border: 1px solid var(--border2); border-radius: 10px; padding: 10px 18px; cursor: pointer; transition: all .15s; }
.exc-item:hover { background: var(--surface2); }
.exc-item.ok { background: var(--green-bg); border-color: var(--green-bd); color: var(--green); }
.exc-item.no { background: var(--red-bg);   border-color: var(--red-bd);   color: var(--red); }

/* ─── Analogy ─── */
.analogy-parts { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; justify-content: center; font-size: 20px; margin: 1rem 0; }
.a-kw  { font-weight: 600; background: var(--surface); border: 1px solid var(--border); padding: 8px 14px; border-radius: 10px; }
.a-q   { font-weight: 600; background: var(--blue-bg); color: var(--blue); padding: 8px 14px; border-radius: 10px; }
.a-rel { color: var(--text3); font-size: 16px; }

/* ─── Oral math ─── */
.math-chain { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px; font-size: 24px; font-weight: 600; margin: 1rem 0; }
.math-num { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 8px 14px; }
.math-op  { color: var(--text2); }

/* ─── Summary ─── */
.summary { text-align: center; padding: 1.5rem 0; }
.summary-stars { font-size: 52px; margin-bottom: 12px; }
.summary-score { font-size: 32px; font-weight: 700; }
.summary-sub   { font-size: 16px; color: var(--text2); margin-top: 6px; }

/* ─── Small utility ─── */
.btn-sm { background: var(--surface); border: 1px solid var(--border2); border-radius: 8px; padding: 7px 14px; font-size: 14px; color: var(--text); cursor: pointer; font-family: inherit; }
.btn-sm:hover { background: var(--surface2); }

/* ─── Hover: меняется только цвет текста ─── */
@media (hover: hover) {
  .card:hover .card-name { color: var(--hover-text); }
  .theme-btn:hover, .lvl-btn:not(.active):hover, .btn-sm:hover { color: var(--hover-text); }
}

/* ─── Правки по скриншоту ─── */

/* Кнопки уровней — в ряд, с отступами */
.level-bar > div,
.level-bar .lvl-wrap { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.lvl-btn { display: inline-flex; margin: 0 8px 8px 0; }
.level-bar > div .lvl-btn,
.level-bar .lvl-wrap .lvl-btn { margin: 0; }

/* Цветные кружки уровней — приглушить */
.lvl-emoji { filter: saturate(.55) brightness(.95); }

/* Квадраты с эмодзи на карточках — в тон темы вместо светлых пастельных
   (цвета задаются в разметке, поэтому !important) */
.card-icon {
  background: var(--surface2) !important;
  border: 1px solid var(--border2);
}
.card-icon { filter: saturate(.6) brightness(.92); }

/* ─── Спокойные кнопки (без светлых пятен) ─── */
.rand-btn { border: 1px solid var(--btn-border); }
.rand-btn:hover, .next-btn:hover { opacity: .9; }

/* ─── Названия карточек: приглушённая терракота в тёмной теме ─── */
:root[data-theme="dark"] .card-name { color: var(--lvl-3); }

/* ─── Линейные значки вместо эмодзи ─── */
:root { --icon-color: #c85f31; }
:root[data-theme="dark"] { --icon-color: #c2ac80; }

.card-icon { color: var(--icon-color) !important; filter: none; }
.card-icon svg { width: 24px; height: 24px; }

/* бейдж в окне задания — в тон темы вместо пастельных цветов из JS */
.modal-badge { background: var(--surface2) !important; color: var(--text2) !important; border: 1px solid var(--border2); }

/* кнопка темы: значок + подпись */
.theme-btn { display: inline-flex; align-items: center; gap: 8px; }
.theme-btn svg { width: 16px; height: 16px; flex: 0 0 auto; }

/* уровни сложности — спокойные цветные точки вместо 🟢🟡🟠🔴 */
.lvl-dot { display: inline-block; width: 11px; height: 11px; border-radius: 50%; flex: 0 0 auto; vertical-align: middle; }
.lvl-dot.lvl-1 { background: var(--lvl-1); }
.lvl-dot.lvl-2 { background: var(--lvl-2); }
.lvl-dot.lvl-3 { background: var(--lvl-3); }
.lvl-dot.lvl-4 { background: var(--lvl-4); }

/* ─── Внимание к тексту (js/categories/text_recall.js) ─── */
/* страница книги: светлее «стола», слева терракотовая черта, шрифт с засечками */
.tr-text    { text-align: left; font-family: var(--font-read); font-size: 18px; line-height: 1.8; border-left: 3px solid var(--tr-line); }
.tr-src     { margin-top: 14px; text-align: right; font-family: 'Manrope', sans-serif; font-size: 13px; line-height: 1.4; color: var(--text3); }
.tr-title   { font-size: 16px; font-weight: 600; color: var(--text); }
.tr-hint    { display: block; margin-top: 4px; font-size: 14px; font-weight: 500; color: var(--text3); }
.tr-row     { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; margin-top: 24px; }
.tr-input   { width: 100%; margin-top: 12px; padding: 12px 14px; font-size: 17px; font-family: inherit; color: var(--text); background: var(--surface); border: 1px solid var(--border2); border-radius: 10px; }
.tr-input:focus { outline: none; border-color: var(--blue-bd); }

/* главная кнопка действия — как «Случайный набор» и «Далее»; «Не помню» остаётся контурной */
.btn-main, .btn-main:hover { background: var(--btn-bg); color: var(--btn-text); border-color: var(--btn-border); }
.btn-main   { padding: 10px 22px; font-size: 15px; font-weight: 600; border-radius: 10px; }
.btn-main:hover { opacity: .9; }

/* результат: «Ваш ответ» + оценка, «Правильный ответ» */
.tr-verdict, .tr-correct { font-size: 16px; line-height: 1.6; color: var(--text2); }
.tr-verdict b, .tr-correct b { color: var(--text); font-weight: 700; }
.tr-correct { margin: 2px 0 24px; }
.tr-st      { margin-left: 10px; font-weight: 700; white-space: nowrap; }
.tr-st.ok   { color: var(--res-ok); }
.tr-st.part { color: var(--res-part); }
.tr-st.no   { color: var(--res-bad); }

/* нужное место в тексте — цветом, ключевые слова внутри — подчёркнуты */
.tr-hl  { background: none; color: var(--res-mark); font-weight: 600; }
.tr-key { text-decoration: underline; text-decoration-color: var(--res-mark); text-decoration-thickness: 2px; text-underline-offset: 4px; }

/* ─── Пальчиковая гимнастика и ритм-карточки (js/categories/bihem.js) ─── */
.bh { --bh-big: clamp(80px, 24vw, 150px); --bh-hand-w: clamp(150px, 38vw, 280px); --bh-gap: 24px; max-width: 100%; overflow-x: hidden; }
.bh-row  { display: flex; justify-content: center; gap: 2vw; align-items: flex-start; max-width: 100%; overflow: hidden; }
.bh-col  { flex: 1 1 0; min-width: 0; text-align: center; }
.bh-lab  { font-size: 12px; font-weight: 700; letter-spacing: .06em; }
.bh-lab.l, .bh-lab.r { color: var(--text2); }   /* подписи нейтральные: руки различаются положением */
/* рука или цифра: общий блок одного размера */
.bh-pad  { display: flex; align-items: center; justify-content: center; width: min(100%, var(--bh-hand-w)); aspect-ratio: 193 / 156; margin: 6px auto 0; }
.bh-hand { width: 100%; height: auto; display: block; filter: drop-shadow(0 3px 4px rgba(84, 60, 40, .18)); }   /* лёгкая тень, как у карточек */
.bh-num  { font-size: var(--bh-big); line-height: 1; font-weight: 700; }
.hp-ol   { fill: var(--hand-ol); stroke: var(--hand-ol); stroke-width: 7; stroke-linejoin: round; }
.hp-f, .hp-p, .hp-c, .hp-t { stroke: var(--hand-line); stroke-width: 2.4; stroke-linejoin: round; }
.hp-q { fill: var(--hand-p); stroke: none; }   /* ладонь без обводки */
.hp-m { fill: var(--hand-f); stroke: none; }   /* ладонь слита с цветом пальцев */
.hp-s { fill: var(--hand-shade); stroke: none; opacity: .2; }   /* затемнение в центре ладони */
.hp-l { fill: none; stroke: var(--hand-line); stroke-width: 2.4; stroke-linecap: round; }   /* бороздки-намёки */
.hp-j { fill: none; stroke: var(--hand-line); stroke-width: 1.4; stroke-linecap: round; opacity: .55; }   /* линии сгибов пальцев */
.hp-w { stroke: none; }   /* запястье: градиентная заливка, плавно исчезает */
.hp-line { fill: none; stroke: var(--hand-line); stroke-width: 4; stroke-linecap: round; }   /* «лучики» хлопка */
.hp-f { fill: var(--hand-f); }
.hp-p { fill: var(--hand-p); }
.hp-c { fill: var(--hand-c); }
.hp-t { fill: var(--hand-t); }
.bh-clap { display: flex; align-items: center; justify-content: center; }
.bh-clap .bh-pad { aspect-ratio: auto; width: min(100%, calc(var(--bh-hand-w) * .8)); }   /* хлопок — квадратный рисунок */
.bh-clap-lbl { text-align: center; min-height: 64px; margin-top: var(--bh-gap); font-size: 22px; font-weight: 700; color: var(--text2); }
.bh-info { text-align: center; min-height: 64px; margin-top: var(--bh-gap); font-size: 16px; color: var(--text2); }
.bh-say  { font-size: 26px; line-height: 1.1; color: var(--text); }
.bh-say.big { font-size: 44px; }
.bh-rule { font-size: 20px; color: var(--text); }
.bh-hint { font-size: 14px; color: var(--text3); margin-top: 4px; }
/* скороговорка: шрифт для чтения, текущий фрагмент подсвечен */
.bh-poem   { text-align: center; font-family: var(--font-read); line-height: 1.6; }
.bh-stanza { margin: 0 0 10px; }
.bh-line   { font-size: 19px; }
.bh-w      { color: var(--text2); padding: 1px 6px; }
.bh-w.on   { background: var(--amber-bg); color: var(--amber); border-radius: 6px; }
/* ход ритма */
.bh-prog   { height: 6px; background: var(--border); border-radius: 3px; margin: var(--bh-gap) 0 16px; }
.bh-prog > div { height: 100%; width: 0; background: var(--lvl-1); border-radius: 3px; transition: width .25s ease-out; }
.bh-cnt    { text-align: center; font-size: 13px; color: var(--text3); }
.bh-ctl    { display: flex; justify-content: center; gap: 10px; margin-top: 12px; }
.bh-ctl .btn-sm:disabled { opacity: .45; cursor: default; }
.bh-tempo  { display: flex; align-items: center; justify-content: center; gap: 12px; margin-top: 16px; font-size: 14px; color: var(--text2); }
.bh-tempo input[type="range"] { width: min(260px, 50%); accent-color: var(--btn-bg); }
.bh-tempo b { color: var(--text); }
/* в ритм-карточках таймер не нужен — ориентир по числу смен */
.modal:has(.bh) .tbar-wrap { display: none; }

/* смена позы: мягкое появление, чтобы смена читалась, но не раздражала */
@keyframes bh-in { from { opacity: 0; transform: scale(.985); } to { opacity: 1; transform: none; } }
.bh-row, .bh-clap { animation: bh-in .14s ease-out; }
@media (prefers-reduced-motion: reduce) { .bh-row, .bh-clap { animation: none; } }

/* тёмная тема: руки на 8–10% темнее (контур и линии те же), тень глубже */
:root[data-theme="dark"] { --hand-f: #dcc296; --hand-p: #e8d9b8; --hand-c: #c9a672; --hand-t: #d5b684; --hand-pd: #c7a972; }
:root[data-theme="dark"] .bh-hand { filter: drop-shadow(0 3px 5px rgba(0, 0, 0, .45)); }

/* Переключатель уровня на карточке задания (id="task-lvl", рисуется в engine.js) */
.task-lvl { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin: 6px 0 12px; }
.task-lvl .lvl-btn { margin: 0; padding: 7px 13px; font-size: clamp(13px, .5vw + 11px, 16px); }
.task-lvl .lvl-label { font-size: inherit; }

/* ─── Скороговорки (js/categories/tongue.js) ───
   Вид категории задаётся ОДНИМ блоком переменных --tg-* ниже: поменяешь значение там — поменяется везде в «Скороговорках».
   Правила дальше берут цвета, шрифты и размеры только из этих переменных (и общие кнопки: .btn-sm / .btn-main / .opt).
   Переменные ссылаются на общие токены темы (--surface, --green, --amber…), которые уже переключаются светлой/тёмной темой,
   поэтому отдельного тёмного блока не нужно; если нужен особый цвет только в тёмной теме — переопредели его в
   :root[data-theme="dark"] { --tg-…: … } в конце этого раздела. */
:root {
  /* текст скороговорок */
  --tg-font-read: var(--font-read);     /* шрифт текстов (как «Внимание к тексту») */
  --tg-read-size: 19px;                 /* размер текста скороговорки */
  --tg-read-lh: 1.7;
  --tg-text: var(--text);
  --tg-muted: var(--text3);             /* подписи, счётчики, подсказки */
  --tg-line: var(--tr-line);            /* черта слева у текста */
  --tg-part-size: 30px;                 /* «часть» в снежном коме */
  /* цвета уровней (рамки клеток, точка и полоса метронома) — берутся из общих цветов уровней приложения */
  --tg-lvl-1: var(--lvl-1); --tg-lvl-2: var(--lvl-2); --tg-lvl-3: var(--lvl-3); --tg-lvl-4: var(--lvl-4);
  --tg-range: var(--btn-bg);            /* ползунки */
  /* выбранное / подсвеченное (вкладка группы, слово в такт) — как .bh-w.on */
  --tg-on-bg: var(--amber-bg); --tg-on-fg: var(--amber); --tg-on-bd: var(--amber-bd);
  /* верно / прочитано, ошибка, нажато, нейтрально, «нужная часть» */
  --tg-ok-bg: var(--green-bg);  --tg-ok-fg: var(--green);  --tg-ok-bd: var(--green-bd);
  --tg-no-bg: var(--red-bg);    --tg-no-fg: var(--red);    --tg-no-bd: var(--red-bd);
  --tg-tap-bg: var(--blue-bg);  --tg-tap-fg: var(--blue);  --tg-tap-bd: var(--blue-bd);
  --tg-idle-bg: var(--surface2); --tg-idle-fg: var(--text2); --tg-idle-bd: var(--border2);
  --tg-cur: var(--amber-bd);
  /* карточки и блоки */
  --tg-card-bg: var(--surface); --tg-card-bd: var(--border); --tg-radius: var(--radius);
  --tg-gap: 10px;
  --tg-cols: 5;                         /* клеток в ряду: 5×5 = 25 */
  --tg-cell: 64px;                      /* максимальный размер клетки (на узком экране уменьшается) */
  --tg-cell-gap: 10px;
  --tg-cell-bd: 2px;                    /* толщина цветной рамки клетки */
  --tg-scroll-h: 46vh;                  /* высота прокручиваемых списков */
  --tg-res-icon: 56px;                  /* размер 🌱 / 🌸 / 🌞 */
}

/* общее */
.tg-root    { max-width: 100%; --tg-lvl: var(--tg-lvl-1); --tg-accent: var(--tg-lvl); }
.tg-root[data-lvl="2"] { --tg-lvl: var(--tg-lvl-2); }
.tg-root[data-lvl="3"] { --tg-lvl: var(--tg-lvl-3); }
.tg-root[data-lvl="4"] { --tg-lvl: var(--tg-lvl-4); }
.tg-title   { margin-bottom: .75rem; }
.tg-muted   { font-size: 13px; color: var(--tg-muted); }
.tg-hint    { margin: 6px 0 8px; text-align: center; }
.tg-empty   { margin: 18px 0; text-align: center; }
.tg-row     { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: var(--tg-gap); margin: 8px 0; }
.tg-center  { display: flex; justify-content: center; margin: 16px 0; }
.tg-head    { display: flex; align-items: center; justify-content: space-between; gap: var(--tg-gap); margin: 0 0 8px; }
.tg-tools   { display: flex; align-items: center; justify-content: space-between; gap: var(--tg-gap); margin: 6px 0 2px; }
.tg-stat    { margin: 2px 0 10px; text-align: center; }
.tg-fav     { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; color: var(--text2); cursor: pointer; }
.tg-fav input, .tg-chk input { width: 18px; height: 18px; accent-color: var(--tg-range); }

/* поле 5×5 (клетки с рамкой цвета уровня) и переключатель «★ Мои» */
.tg-toggle.on, .tg-toggle.on:hover { background: var(--tg-on-bg); border-color: var(--tg-on-bd); color: var(--tg-on-fg); font-weight: 600; }
.tg-field   { display: grid; grid-template-columns: repeat(var(--tg-cols), minmax(0, var(--tg-cell))); justify-content: center; gap: var(--tg-cell-gap); margin-top: 8px; }
.tg-cell    { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; width: 100%; aspect-ratio: 1; padding: 0; line-height: 1; font-weight: 600; border: var(--tg-cell-bd) solid var(--tg-lvl); }
.tg-cell:hover { border-color: var(--tg-lvl); }
.tg-cn      { font-size: 18px; }
.tg-cm      { min-height: 14px; font-size: 13px; }
.tg-cell.done { background: var(--tg-ok-bg); background: color-mix(in srgb, var(--tg-lvl) 20%, var(--surface)); color: var(--text); }
.tg-grid    { display: grid; grid-template-columns: 1fr; gap: 8px; max-height: var(--tg-scroll-h); overflow-y: auto; margin-top: 8px; padding-right: 4px; }
.tg-card    { padding: 10px 14px; font-size: 16px; line-height: 1.5; }
.tg-num     { display: block; margin-bottom: 2px; font-family: 'Manrope', sans-serif; font-size: 12px; font-weight: 700; color: var(--tg-muted); }

/* текст скороговорки: слева, строфы сохраняются */
.tg-text, .tg-full, .tg-card, .tg-frag { text-align: left; white-space: pre-line; font-family: var(--tg-font-read); line-height: var(--tg-read-lh); color: var(--tg-text); }
.tg-text    { margin: 10px 0 14px; padding: 1.1rem 1.25rem; font-size: var(--tg-read-size); background: var(--tg-card-bg); border: 1px solid var(--tg-card-bd); border-left: 3px solid var(--tg-line); border-radius: var(--tg-radius); box-shadow: var(--shadow); }
.tg-full    { border-left: 3px solid var(--tg-line); font-size: var(--tg-read-size); }
.tg-full.lg { font-size: calc(var(--tg-read-size) + 2px); }
.tg-poem    { font-family: var(--tg-font-read); line-height: var(--tg-read-lh); }
.tg-scroll  { max-height: var(--tg-scroll-h); overflow-y: auto; margin: 10px 0; background: var(--tg-card-bg); border: 1px solid var(--tg-card-bd); border-radius: var(--tg-radius); }
.tg-frag    { position: relative; padding: 10px 14px 10px 46px; font-size: var(--tg-read-size); border-bottom: 1px solid var(--tg-card-bd); }
.tg-frag:last-child { border-bottom: none; }
.tg-fnum    { position: absolute; left: 12px; top: 14px; font-family: 'Manrope', sans-serif; font-size: 12px; font-weight: 700; color: var(--tg-muted); }

/* запись голоса, проверка речи, сравнение с прошлой попыткой */
.tg-step    { display: flex; align-items: center; gap: 8px; margin: 16px 0 8px; font-weight: 600; color: var(--text); }
.tg-mark    { display: inline-block; min-width: 1.2em; font-weight: 700; color: var(--tg-ok-fg); }
.tg-recmsg  { min-height: 1.4em; margin: 6px 0; text-align: center; }
.tg-aud     { display: none; width: 100%; margin-top: 6px; }
.tg-aud.show { display: block; }
.tg-prev    { margin-top: 12px; }
.tg-prev .tg-muted { margin-bottom: 4px; }
.tg-prev[hidden], .tg-res[hidden] { display: none; }
.tg-res     { margin: 12px 0; padding: 12px; text-align: center; background: var(--tg-card-bg); border: 1px solid var(--tg-card-bd); border-radius: var(--tg-radius); }
.tg-res-icon  { font-size: var(--tg-res-icon); line-height: 1.1; }
.tg-res-title { margin: 4px 0; font-size: 17px; font-weight: 700; color: var(--text); }
.tg-resd    { margin-top: 6px; }
.tg-heard   { margin-top: 6px; font-style: italic; }
.tg-miss    { padding: 0 4px; border-radius: 4px; background: var(--tg-no-bg); color: var(--tg-no-fg); }
.tg-rate    { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 8px; }

/* метроном */
.tg-dotwrap { display: flex; justify-content: center; margin: 14px 0 6px; }
.tg-dot     { width: 28px; height: 28px; border-radius: 50%; background: var(--border); transition: background .06s, transform .06s; }
.tg-dot.on  { background: var(--tg-accent); transform: scale(1.25); }
.tg-time    { text-align: center; font-size: 34px; font-weight: 700; font-variant-numeric: tabular-nums; color: var(--text); }
.tg-donemsg { margin-top: 6px; text-align: center; font-weight: 600; color: var(--tg-ok-fg); }
.tg-barwrap { height: 6px; margin: 10px 0 16px; background: var(--border); border-radius: 3px; }
.tg-bar     { height: 100%; width: 0; background: var(--tg-accent); border-radius: 3px; transition: width .2s linear; }
.tg-ctl     { display: flex; align-items: center; justify-content: center; gap: var(--tg-gap); margin: 10px 0; }
.tg-lbl     { min-width: 78px; text-align: right; }
.tg-val     { min-width: 70px; }
.tg-range   { width: min(260px, 42%); accent-color: var(--tg-range); }
.tg-step-btn { width: 36px; padding: 7px 0; text-align: center; }
.tg-chk     { display: flex; justify-content: center; margin: 6px 0; }
.tg-chk label { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; color: var(--text2); cursor: pointer; }
.tg-w       { padding: 1px 3px; border-radius: 6px; transition: background .08s; }
.tg-w.on    { background: var(--tg-on-bg); color: var(--tg-on-fg); }

/* «Снежный ком» */
.tg-intro   { line-height: 1.7; }
.tg-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--tg-gap); margin-top: 16px; }
.tg-sn-box  { margin: 12px 0; padding: 2rem 1rem; text-align: center; font-family: var(--tg-font-read); font-size: var(--tg-part-size); font-weight: 600; line-height: 1.3; color: var(--tg-text); background: var(--tg-card-bg); border: 1px solid var(--tg-card-bd); border-radius: var(--tg-radius); box-shadow: var(--shadow); }
.tg-cap     { margin: 12px 0 6px; text-align: center; font-size: 14px; color: var(--tg-muted); }
.tg-cap b   { color: var(--text); }
.tg-cap.top { margin-top: 4px; }
.tg-cap.sm  { font-size: 12px; }
.tg-pool    { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin: 12px 0; }
.tg-opt     { width: auto; padding: 10px 14px; font-family: var(--tg-font-read); font-size: 16px; line-height: 1.3; }
.tg-opt:disabled { opacity: .4; cursor: default; }
.tg-strip, .tg-wrap { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 6px; }
.tg-strip   { min-height: 52px; }
.tg-wrap    { margin: 6px 0; }
.tg-chip    { display: inline-block; padding: 6px 12px; font-size: 15px; line-height: 1.3; border-radius: 8px; border: 1px solid var(--tg-idle-bd); background: var(--tg-idle-bg); color: var(--tg-idle-fg); }
.tg-chip.ok  { background: var(--tg-ok-bg);  border-color: var(--tg-ok-bd);  color: var(--tg-ok-fg); }
.tg-chip.no  { background: var(--tg-no-bg);  border-color: var(--tg-no-bd);  color: var(--tg-no-fg); }
.tg-chip.tap { background: var(--tg-tap-bg); border-color: var(--tg-tap-bd); color: var(--tg-tap-fg); }
.tg-chip.cur { outline: 2px solid var(--tg-cur); outline-offset: 1px; }

/* сообщение об ошибке карточки */
.tg-err     { color: var(--tg-no-fg); }
.tg-errmsg  { text-align: left; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 13px; color: var(--text2); }

@media (max-width: 520px) {
  .tg-ctl { flex-wrap: wrap; }
  .tg-lbl { min-width: 0; flex-basis: 100%; text-align: center; }
  .tg-range { width: 100%; }
  .tg-frag { padding-left: 40px; }
}
@media (prefers-reduced-motion: reduce) { .tg-dot, .tg-bar, .tg-w { transition: none; } }
