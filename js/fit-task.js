/* ═══════════════════════════════════════════════════════════
fit-task.js
На компьютере окно задания открывается в полноэкранном
режиме браузера (как по F11) и закрывается вместе с ним.

Для логических таблиц (.lgp) масштабирование ОТКЛЮЧЕНО:
раскладку и шрифты (не меньше 14px) держит js/lgp-layout.js,
при нехватке места — прокрутка, а не уменьшение.

Для остальных категорий: AUTO_ZOOM=false — размер не меняется;
если задание включит подгонку через data-fit, масштаб не опустится
ниже границы, при которой базовый шрифт станет меньше 14px.

Подключить в конце index.html:  <script src="js/fit-task.js"></script>
═══════════════════════════════════════════════════════════ */
(function () {
const AUTO_FULLSCREEN = true;   // false — не включать полноэкранный режим
const DESKTOP_ONLY    = true;   // true — только на компьютере
const MIN_SCALE       = 0.5;    // абсолютный нижний предел масштаба
const MIN_FONT        = 14;     // шрифт не меньше 14px — масштаб ограничивается и этим
const AUTO_ZOOM       = false;  // false — при нехватке места окно прокручивается
let queued = false;
let wasOpen = false;

/* ── полноэкранный режим ── */
function isDesktop() {
return !DESKTOP_ONLY || window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}
function enterFullscreen() {
const el = document.documentElement;
if (document.fullscreenElement || !isDesktop()) return;
const req = el.requestFullscreen || el.webkitRequestFullscreen;
if (!req) return;
try {
const p = req.call(el, { navigationUI: 'hide' });
if (p && p.catch) p.catch(() => {});      // браузер мог отказать (нет «жеста») — не страшно
} catch (e) {}
}
function leaveFullscreen() {
if (!document.fullscreenElement) return;
const ex = document.exitFullscreen || document.webkitExitFullscreen;
if (ex) { try { const p = ex.call(document); if (p && p.catch) p.catch(() => {}); } catch (e) {} }
}
function syncFullscreen() {
const isOpen = !!document.querySelector('.modal-overlay.open');
if (AUTO_FULLSCREEN && isOpen && !wasOpen) enterFullscreen();
if (AUTO_FULLSCREEN && !isOpen && wasOpen) leaveFullscreen();
wasOpen = isOpen;
}

/* ── подгонка размера ── */
function fit() {
queued = false;
syncFullscreen();
const modal = document.querySelector('.modal-overlay.open .modal');
const area  = document.getElementById('task-area');
if (!modal || !area) return;
area.style.zoom = '';                                   // меряем при естественном размере
if (area.classList.contains('xl')) return;             // развёрнуто кнопкой «На весь экран»: масштаб подбирает expand.js
/* логические таблицы: никакого zoom — ширина и прокрутка в lgp-layout.js */
if (area.querySelector('.lgp')) return;
if (!AUTO_ZOOM && !area.querySelector('[data-fit]')) return;
/* нижняя граница масштаба: базовый шрифт задания не меньше 14px */
const base  = parseFloat(getComputedStyle(area).fontSize) || 16;
const floor = Math.max(MIN_SCALE, Math.min(1, MIN_FONT / base));
for (let pass = 0; pass < 3; pass++) {
  const overflow = modal.scrollHeight - modal.clientHeight;
  const h = area.offsetHeight;
  if (overflow <= 1 || h <= 0) break;                   // уже помещается
  const cur = parseFloat(area.style.zoom) || 1;
  const next = Math.max(floor, cur * (h - overflow) / h);
  if (Math.abs(next - cur) < 0.01) break;
  area.style.zoom = next.toFixed(3);
}
}
function schedule() {
if (queued) return;
queued = true;
requestAnimationFrame(fit);
}
function init() {
new MutationObserver(schedule).observe(document.body, {
subtree: true, childList: true,
attributes: true, attributeFilter: ['class']
});
window.addEventListener('resize', schedule);
document.addEventListener('fullscreenchange', schedule);
schedule();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();