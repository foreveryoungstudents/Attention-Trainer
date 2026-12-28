/* ═══════════════════════════════════════
   SNOWBALL — нарастающая цепочка слов
   Слова появляются по одному и исчезают. На «контрольных остановках»
   нужно нажать ВСЕ слова с самого начала в порядке появления.
   Одна ошибка — и цепочка заканчивается: показывается правильный вариант.
   Верно до конца — задача засчитана.
═══════════════════════════════════════ */

CATS.snowball = {
  name: 'Снежный ком', desc: 'Запоминай цепочку слов — она растёт',
  icon: '⛄', bg: '#e1f5ee', fg: '#085041',
  gen() { return { type: 'snowball' }; }
};

/* Настройки уровней:
   n     — сколько слов в полной цепочке
   every — проверка после каждого N-го слова (1 = после каждого слова, как в «чистом» снежном коме)
   ms    — сколько миллисекунд показывается каждое слово */
const SB_CFG = {
  1: { n: 10, every: 1, ms: 1800 },
  2: { n: 15, every: 2, ms: 1600 },
  3: { n: 20, every: 3, ms: 1400 },
  4: { n: 30, every: 5, ms: 1200 },
};
const SB_GAP = 250;   // пауза между словами, мс (чтобы одинаковые подряд не сливались)

const SB_WORDS = ('дом лес поле река озеро море гора остров берег мост дорога город деревня улица площадь парк сад огород двор забор ' +
  'ворота крыша окно дверь стена пол потолок лестница балкон комната кухня стол табурет диван кровать шкаф полка лампа зеркало ковёр ' +
  'часы ваза свеча подушка одеяло чашка тарелка ложка вилка нож кастрюля сковорода чайник ведро корзина коробка мешок сумка рюкзак ' +
  'чемодан зонт шапка шарф перчатки куртка платье рубашка ботинок носок ремень очки кольцо книга тетрадь карандаш ручка линейка ' +
  'ластик портфель письмо открытка картина карта ключ замок молоток пила топор лопата верёвка гвоздь колесо машина автобус поезд ' +
  'самолёт корабль лодка велосипед ракета яблоко груша банан лимон апельсин арбуз виноград вишня клубника морковь картошка капуста ' +
  'огурец помидор лук хлеб молоко сыр масло яйцо суп каша пирог конфета чай сок кот собака лошадь корова свинья овца курица утка ' +
  'заяц лиса волк медведь белка ёж мышь лягушка рыба птица бабочка пчела муравей паук ромашка роза тюльпан дерево дуб берёза ель ' +
  'трава гриб ягода камень песок снег дождь ветер облако солнце луна звезда радуга костёр огонь барабан гитара скрипка флейта мяч ' +
  'кубик кукла').split(' ');

/* Номера слов, после которых идёт проверка: every, 2·every, … и обязательно последнее */
function sbCheckpoints(n, every) {
  const cps = [];
  for (let k = every; k <= n; k += every) cps.push(k);
  if (cps[cps.length - 1] !== n) cps.push(n);
  return cps;
}

/* Задача ещё актуальна: не началась другая, окно не закрыто, ответ не засчитан */
function sbAlive(S) {
  return STATE.scratch === S && !STATE.answered &&
         document.getElementById('overlay').classList.contains('open');
}

const SB_BOX = 'text-align:center;background:var(--surface2);border-radius:12px;padding:2rem 1rem;min-height:110px;' +
               'display:flex;align-items:center;justify-content:center;font-size:38px;font-weight:700;word-break:break-word;';

/* ─── Метель слов: «снежный ком» (шар) и «льдинки» (стена) — те же, что в скороговорках; вид и настройки общие (localStorage) ───
   ball — снежный ком (шар), wall — льдинки (стена); вид и настройки управления запоминаются */
const SBX_VIEWS = [['ball', 'Снежный ком'], ['wall', 'Льдинки']];
let sbxView = (() => { try { return localStorage.getItem('tg_snow_view'); } catch (e) { return null; } })();
if (!SBX_VIEWS.some(v => v[0] === sbxView)) sbxView = 'ball';

/* управление: всё, что уменьшает физическую усталость */
const SBX_CFG0 = { sens: 1, auto: 1, inertia: 0.6, size: 1, dim: 0.3, flakes: 1, hoverPause: true, hoverRot: false };
const SBX_SPEC = [   // ключ, название, min, max, шаг
  ['sens', 'Чувствительность вращения', 0.5, 3, 0.1],
  ['auto', 'Автовращение (0 — шар стоит)', 0, 3, 0.1],
  ['inertia', 'Инерция: дольше катится после взмаха', 0, 1, 0.05],
  ['size', 'Размер слов', 0.8, 1.8, 0.05],
  ['dim', 'Затемнение дальних слов', 0, 1, 0.05],
  ['flakes', 'Снегопад (0 — без снега)', 0, 1, 0.1]];
const SBX_FLAGS = [
  ['hoverPause', 'Шар замирает, пока курсор над словом'],
  ['hoverRot', 'Вращать наведением: курсор к краю — шар едет, кнопку держать не нужно']];
const sbxCfg = Object.assign({}, SBX_CFG0, (() => { try { return JSON.parse(localStorage.getItem('tg_snow_cfg') || '{}'); } catch (e) { return {}; } })());

/* рабочая область на весь экран (состояние живёт между раундами) */
let sbxFull = false, sbxFullSync = null;
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && sbxFull) { sbxFull = false; if (sbxFullSync) sbxFullSync(); }
});

/* льдинки: кирпичная кладка из слов — ряды со сдвигом, кирпичи падают и выстраиваются стеной снизу вверх */
function sbxWall(S, host, btns) {
  if (S.sphStop) S.sphStop();
  S.moved = 0;
  let first = true, on = true, raf = 0, widths = [];
  const measure = () => {
    host.style.setProperty('--tg-ws', sbxCfg.size);
    host.innerHTML = '';
    const meas = document.createElement('div'); meas.className = 'tg-wmeasure'; host.appendChild(meas);
    btns.forEach(b => { b.style.flexGrow = ''; meas.appendChild(b); });
    widths = btns.map(b => b.offsetWidth);
  };
  const layout = () => {
    const gap = 6, indent = 22, W = host.clientWidth - 20 - indent;
    let rows = [], cur = [], w = 0;
    btns.forEach((b, i) => {
      if (cur.length && w + gap + widths[i] > W) { rows.push(cur); cur = []; w = 0; }
      cur.push(i); w += (cur.length > 1 ? gap : 0) + widths[i];
    });
    if (cur.length) rows.push(cur);
    rows.reverse();                                            // неполный ряд — наверху, как недостроенная стена
    host.innerHTML = '';
    rows.forEach((row, ri) => {
      const d = document.createElement('div'); d.className = 'tg-wrow';
      d.style[ri % 2 ? 'marginLeft' : 'marginRight'] = indent + 'px';
      if (ri === 0) d.style.marginTop = 'auto';
      const stretch = row.reduce((a, i) => a + widths[i] + gap, 0) > W * 0.6;   // короткий верхний ряд не растягиваем
      row.forEach((i, j) => {
        const b = btns[i];
        b.style.flexGrow = stretch ? '1' : '0';
        if (first) { b.classList.add('in'); b.style.animationDelay = ((rows.length - 1 - ri) * 90 + j * 25) + 'ms'; }
        d.appendChild(b);
      });
      host.appendChild(d);
    });
    if (first) { first = false; setTimeout(() => btns.forEach(b => { b.classList.remove('in'); b.style.animationDelay = ''; }), rows.length * 90 + 1000); }
  };
  measure(); layout();
  S.relayout = re => { if (!on || !host.isConnected) return; if (re) measure(); layout(); };
  const onResize = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => S.relayout && S.relayout()); };
  addEventListener('resize', onResize);
  S.sphStop = () => { on = false; cancelAnimationFrame(raf); removeEventListener('resize', onResize); S.sphStop = null; S.relayout = null; };
}

/* снежный ком: шар из слов. Тянешь — крутится за курсором; отпустил — катится по инерции.
   Снег падает позади слов и завихряется от движения мыши */
function sbxSphere(S, stage, btns) {
  if (S.sphStop) S.sphStop();
  const cfg = sbxCfg, N = btns.length, f = 3, sc = Math.max(0.8, 1 - N / 400);
  const pos = [], ws = [];
  let vx = 0, vy = 0, ax = 0, ay = 0, drag = false, touched = false, hov = false, lx = 0, ly = 0, raf = 0, on = true, T = 0;
  let mx = 0, my = 0, act = false, mvx = 0, mvy = 0, pvx = 0, pvy = 0;
  S.moved = 0;
  btns.forEach((b, i) => {
    const phi = Math.acos(1 - 2 * (i + .5) / N), th = Math.PI * (1 + Math.sqrt(5)) * i;
    pos.push([Math.sin(phi) * Math.cos(th), Math.cos(phi), Math.sin(phi) * Math.sin(th)]);
    const w = document.createElement('div'); w.className = 'tg-sw'; w.appendChild(b); stage.appendChild(w); ws.push(w);
  });
  /* снежинки */
  const cv = document.createElement('canvas'); cv.className = 'tg-snowfall'; stage.insertBefore(cv, stage.firstChild);
  const cx = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fcol = getComputedStyle(stage).getPropertyValue('--tg-muted').trim() || '#888';
  const flakes = Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random(), vx: 0, vy: 0, r: 1 + Math.random() * 2.6 }));
  const snowfall = (W, H, R) => {
    const d = devicePixelRatio || 1, sig = Math.min(W, H) * 0.45, inv = 1 / (2 * sig * sig);
    if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
    cx.setTransform(d, 0, 0, d, 0, 0); cx.clearRect(0, 0, W, H);
    if (still) return;
    cx.fillStyle = fcol;
    const spd = Math.hypot(pvx, pvy), n = Math.round(flakes.length * cfg.flakes);
    for (let i = 0; i < n; i++) {
      const q = flakes[i];
      if (q.px === undefined) { q.px = q.x * W; q.py = q.y * H; }
      const fall = 0.35 + q.r * 0.25;
      const wx = Math.sin(T * 0.011 + q.py * 0.011) * 0.35 + vx * R * 0.5, wy = fall + Math.cos(T * 0.013 + q.px * 0.009) * 0.18;
      q.vx += (wx - q.vx) * 0.05; q.vy += (wy - q.vy) * 0.05;
      if (act && spd > 0.15) {
        const dx = q.px - mx, dy = q.py - my, g = Math.exp(-(dx * dx + dy * dy) * inv);
        if (g > 0.02) { const dist = Math.hypot(dx, dy) || 1; q.vx += pvx * g * 0.4 - dy / dist * spd * g * 0.35; q.vy += pvy * g * 0.4 + dx / dist * spd * g * 0.35; }
      }
      q.vx = Math.max(-9, Math.min(9, q.vx)); q.vy = Math.max(-9, Math.min(9, q.vy));
      q.px += q.vx; q.py += q.vy;
      if (q.py > H + 6) { q.py = -6; q.px = Math.random() * W; q.vy = fall; }
      else if (q.py < -40) q.py = H + 4;
      if (q.px < -10) q.px += W + 20; else if (q.px > W + 10) q.px -= W + 20;
      cx.globalAlpha = 0.25 + q.r / 6;
      cx.beginPath(); cx.arc(q.px, q.py, q.r, 0, 6.2832); cx.fill();
    }
  };
  /* управление */
  const K = () => 3.4 * cfg.sens / (Math.min(stage.clientWidth, stage.clientHeight) * 0.38);
  const down = e => { drag = touched = true; S.moved = 0; lx = e.clientX; ly = e.clientY; ax = ay = 0; stage.classList.add('drag'); };
  const move = e => {
    const r = stage.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top;
    const inside = X >= 0 && Y >= 0 && X <= r.width && Y <= r.height;
    if (inside && act) { mvx += X - mx; mvy += Y - my; }
    act = inside; mx = X; my = Y;
    hov = inside && !!(e.target && e.target.closest && e.target.closest('.tg-opt'));
    if (!drag) return;
    const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
    S.moved += Math.abs(dx) + Math.abs(dy); const k = K(); ax += dx * k; ay -= dy * k;
  };
  const up = () => { drag = false; stage.classList.remove('drag'); };
  const leave = () => { act = false; hov = false; };
  const wheel = e => { e.preventDefault(); touched = true; const k = K() * 0.6; vx += e.deltaX * k; vy -= e.deltaY * k; };
  stage.addEventListener('pointerdown', down); stage.addEventListener('pointerleave', leave); stage.addEventListener('wheel', wheel, { passive: false });
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  const stop = () => {
    on = false; cancelAnimationFrame(raf); S.sphStop = null;
    removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
  };
  S.sphStop = stop;
  const frame = () => {
    if (!on) return;
    if (!sbAlive(S) || !stage.isConnected) return stop();
    T++;
    const W = stage.clientWidth, H = stage.clientHeight, R = Math.min(W, H) * 0.38;
    const pause = cfg.hoverPause && hov && !drag;                    // над словом шар замирает — его легко нажать
    let rx, ry;
    if (drag) { vx = vx * 0.4 + ax * 0.6; vy = vy * 0.4 + ay * 0.6; rx = ax; ry = ay; ax = ay = 0; }
    else {
      if (!touched) vx = pause ? 0 : 0.003 * cfg.auto;
      else {
        const fr = pause ? 0.8 : 0.92 + 0.075 * cfg.inertia, tgt = pause ? 0 : 0.0012 * cfg.auto;
        vx = tgt + (vx - tgt) * fr; vy *= fr; if (Math.abs(vy) < 1e-4) vy = 0;
      }
      if (cfg.hoverRot && act) {                                      // курсор у края — слова с этой стороны едут к центру
        const ox = (mx - W / 2) / R, oy = (my - H / 2) / R, dz = 0.55;
        const ex = Math.sign(ox) * Math.max(0, Math.abs(ox) - dz), ey = Math.sign(oy) * Math.max(0, Math.abs(oy) - dz);
        if (ex || ey) { touched = true; vx += (-ex * 0.014 * cfg.sens - vx) * 0.12; vy += (ey * 0.014 * cfg.sens - vy) * 0.12; }
      }
      rx = vx; ry = vy;
    }
    const ca = Math.cos(rx), sa = Math.sin(rx), cb = Math.cos(ry), sb = Math.sin(ry);
    pvx = pvx * 0.5 + mvx * 0.5; pvy = pvy * 0.5 + mvy * 0.5; mvx = mvy = 0;
    for (let i = 0; i < N; i++) {
      const p = pos[i], x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca, y = p[1];
      p[0] = x; p[1] = y * cb - z * sb; p[2] = y * sb + z * cb;
      const s = f / (f - p[2]), d = (p[2] + 1) / 2, e = ws[i];
      e.style.transform = `translate(${W / 2 + p[0] * R * s}px,${H / 2 + p[1] * R * s}px) translate(-50%,-50%) scale(${((1 + (s - 1) * 0.5) * sc * cfg.size).toFixed(3)})`;
      e.style.opacity = ((1 - cfg.dim) + cfg.dim * d).toFixed(2);
      e.style.zIndex = Math.round(d * 100);
    }
    snowfall(W, H, R);
    raf = requestAnimationFrame(frame);
  };
  frame();
}


/* подхватить вид и настройки, сохранённые в другой категории */
function sbxReload() {
  try { Object.assign(sbxCfg, JSON.parse(localStorage.getItem('tg_snow_cfg') || '{}')); } catch (e) {}
  try { const v = localStorage.getItem('tg_snow_view'); if (SBX_VIEWS.some(x => x[0] === v)) sbxView = v; } catch (e) {}
}

/* ─── Старт: инструкция ─── */
function renderSnowball() {
  const cfg = SB_CFG[getLvl().id];
  const all = shu([...SB_WORDS]);
  const S = STATE.scratch = {
    N: cfg.n, ms: cfg.ms,
    words: all.slice(0, cfg.n),          // цепочка
    spare: all.slice(cfg.n),             // запас слов для «лишних» вариантов (из цепочки не берутся)
    cps: sbCheckpoints(cfg.n, cfg.every),
    cpi: 0, shown: 0, held: 0, taps: [], pool: [], reviewed: false,
  };
  document.getElementById('task-area').innerHTML = `
    <div style="text-align:center;font-size:44px;font-weight:700;line-height:1.2;margin:1.5rem 0 .4rem">Снежный ком</div>
    <div style="text-align:center;font-size:20px;color:var(--text3);margin-bottom:2rem">память на слова</div>
    <div style="text-align:center"><button class="next-btn" id="sb-start">Начать</button></div>`;
  document.getElementById('sb-start').onclick = () => sbRun(S);
}

/* ─── Повтор: вся цепочка, собранная до сих пор, видна целиком (как строчки 1…r в скороговорках) ─── */
function sbReview(S) {
  const prev = S.shown, target = S.cps[S.cpi], add = target - prev;
  const pl = n => n === 1 ? 'слово' : n > 1 && n < 5 ? 'слова' : 'слов';
  document.getElementById('task-area').innerHTML = `
    <div class="task-q">Повтори цепочку: слова 1–${prev}</div>
    <div style="${SB_BOX}flex-wrap:wrap;gap:8px 22px;font-size:${prev <= 6 ? 38 : prev <= 12 ? 30 : 24}px">${S.words.slice(0, prev).map(w => `<span>${w}</span>`).join('')}</div>
    <div style="font-size:14px;color:var(--text3);text-align:center;margin:8px 0">Дальше появится ${add} ${pl(add)} (№${prev + 1}${add > 1 ? '–' + target : ''}), потом проверка.</div>
    <div style="text-align:center"><button class="next-btn" id="sb-go">Дальше</button></div>`;
  document.getElementById('sb-go').onclick = () => { S.reviewed = true; sbRun(S); };
}

/* ─── Показ слов до ближайшей проверки ─── */
function sbRun(S) {
  const area = document.getElementById('task-area');
  const target = S.cps[S.cpi];
  if (S.shown > 0 && !S.reviewed) return sbReview(S);      // сначала повтор всех предыдущих слов
  const screen = (word, i) => `
    <div class="task-q">Запоминай</div>
    <div style="${SB_BOX}">${word}</div>
    <div style="font-size:14px;color:var(--text3);text-align:center;margin-top:10px">слово ${i + 1} из ${S.N} · проверка после слова №${target}</div>`;

  const step = () => {
    if (!sbAlive(S)) return;
    if (S.shown >= target) { sbAsk(S, target); return; }
    const i = S.shown;
    area.innerHTML = screen(S.words[i], i);
    setTimeout(() => {
      if (!sbAlive(S)) return;
      area.innerHTML = screen('', i);     // пустая пауза
      S.shown++;
      setTimeout(step, SB_GAP);
    }, S.ms);
  };
  step();
}

/* ─── Проверка: нажимать слова по порядку (шар или льдинки), первая ошибка заканчивает цепочку ─── */
function sbAsk(S, k) {
  sbxReload();
  const g = id => document.getElementById(id);
  const nDis = Math.min(5, 2 + Math.ceil(k / 8));                 // лишних слов в наборе
  S.taps = []; S.k = k; S.moved = 0;
  S.pool = shu([...S.words.slice(0, k), ...shu(S.spare).slice(0, nDis)]);

  g('task-area').innerHTML = `
    <div class="tg-root" data-lvl="${getLvl().id}">
      <div class="task-q">Повтори цепочку: нажимай слова в том порядке, как они появлялись</div>
      <div id="sb-work" class="tg-work">
        <div id="sb-ctrls" class="tg-ctrls">
          <div class="tg-cap">Слов: <b id="sb-cnt">0</b> из ${k} · одна ошибка заканчивает цепочку</div>
          <div class="tg-row tg-views">
            ${SBX_VIEWS.map(([key, name]) => `<button class="btn-sm tg-toggle${key === sbxView ? ' on' : ''}" data-v="${key}">${name}</button>`).join('')}
            <button class="btn-sm" id="sb-full"></button>
            <details class="tg-cfg"><summary class="btn-sm">⚙ Управление</summary><div class="tg-cfgbody">
              ${SBX_SPEC.map(([key, name, min, max, step]) => `<label class="tg-cfgrow"><span>${name}</span><output data-o="${key}"></output><input type="range" data-k="${key}" min="${min}" max="${max}" step="${step}" value="${sbxCfg[key]}"></label>`).join('')}
              ${SBX_FLAGS.map(([key, name]) => `<label class="tg-cfgflag"><input type="checkbox" data-f="${key}"${sbxCfg[key] ? ' checked' : ''}> ${name}</label>`).join('')}
              <button class="btn-sm" id="sb-cfg0">Сбросить</button>
            </div></details>
          </div>
        </div>
        <div class="tg-sgrid">
          <div id="sb-build" class="tg-build"><div id="sb-strip" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"></div></div>
          <div id="sb-pool" class="tg-sphere"></div>
        </div>
      </div>
    </div>`;

  const work = g('sb-work'), poolEl = g('sb-pool'), build = g('sb-build'), ctrls = g('sb-ctrls'), bFull = g('sb-full');
  S.btns = S.pool.map(w => {
    const b = document.createElement('button');
    b.className = 'opt tg-opt tg-snow'; b.textContent = w;
    b.onclick = () => sbTap(S, k, b, w);
    return b;
  });
  /* размер области: обычный — растёт вместе с числом слов; полноэкранный — всё свободное место */
  const sizeStage = () => {
    const wide = matchMedia('(min-width: 760px)').matches;
    const ph = sbxFull
      ? Math.max(240, innerHeight - ctrls.offsetHeight - (wide ? 0 : build.offsetHeight) - 56)
      : Math.round(Math.max(240, Math.min(innerHeight - (wide ? 230 : 420), 240 + S.pool.length * 6)));
    poolEl.style.height = ph + 'px'; build.style.height = wide ? ph + 'px' : '';
  };
  const applyFull = () => {
    work.classList.toggle('full', sbxFull);
    bFull.textContent = sbxFull ? '⤡ Свернуть' : '⛶ На весь экран';
    sizeStage(); if (S.relayout) S.relayout();
  };
  sbxFullSync = applyFull;
  bFull.onclick = () => {
    sbxFull = !sbxFull;
    try {
      const de = document.documentElement;
      if (sbxFull) { if (de.requestFullscreen) de.requestFullscreen().catch(() => {}); }
      else if (document.fullscreenElement) document.exitFullscreen();
    } catch (e) {}
    applyFull();
  };
  const onRes = () => { if (!work.isConnected) return removeEventListener('resize', onRes); sizeStage(); };
  addEventListener('resize', onRes);
  /* управление */
  const saveCfg = () => { try { localStorage.setItem('tg_snow_cfg', JSON.stringify(sbxCfg)); } catch (e) {} };
  const showO = key => { const o = work.querySelector(`[data-o="${key}"]`); if (o) o.textContent = Math.round(sbxCfg[key] * 100) / 100; };
  work.querySelectorAll('[data-k]').forEach(inp => {
    showO(inp.dataset.k);
    inp.oninput = () => { sbxCfg[inp.dataset.k] = +inp.value; showO(inp.dataset.k); saveCfg(); if (inp.dataset.k === 'size' && S.relayout) S.relayout(true); };
  });
  work.querySelectorAll('[data-f]').forEach(c => c.onchange = () => { sbxCfg[c.dataset.f] = c.checked; saveCfg(); });
  g('sb-cfg0').onclick = () => {
    Object.assign(sbxCfg, SBX_CFG0); saveCfg();
    work.querySelectorAll('[data-k]').forEach(i => { i.value = sbxCfg[i.dataset.k]; showO(i.dataset.k); });
    work.querySelectorAll('[data-f]').forEach(c => { c.checked = !!sbxCfg[c.dataset.f]; });
    if (S.relayout) S.relayout(true);
  };
  const mount = () => {                                   // смена вида не сбрасывает прогресс: кнопки те же
    if (S.sphStop) S.sphStop();
    poolEl.innerHTML = ''; poolEl.className = sbxView === 'wall' ? 'tg-wall' : 'tg-sphere';
    if (sbxView === 'wall') sbxWall(S, poolEl, S.btns); else sbxSphere(S, poolEl, S.btns);
  };
  work.querySelectorAll('[data-v]').forEach(t => t.onclick = () => {
    sbxView = t.dataset.v; try { localStorage.setItem('tg_snow_view', sbxView); } catch (e) {}
    work.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('on', x === t));
    mount();
  });
  applyFull();
  mount();
  sbRefresh(S);
}

function sbTap(S, k, b, w) {
  if (!sbAlive(S) || b.disabled || S.moved > 5) return;          // после перетаскивания шара клик не засчитывается
  const pos = S.taps.length;
  S.taps.push(w);
  if (w !== S.words[pos]) { sbFinish(S, false, k, pos); return; }   // первая ошибка — конец
  b.disabled = true;
  sbRefresh(S);
  if (S.taps.length === k) sbPassed(S, k);
}

/* блок слева (на телефоне — над метелью): цепочка строится по порядку, ненажатые слова — точки */
function sbRefresh(S) {
  const strip = document.getElementById('sb-strip');
  if (!strip) return;
  const left = S.k - S.taps.length;
  strip.innerHTML = S.taps.map((w, i) => `<span class="tg-chip tap">${i + 1}. ${w}</span>`).join('') +
    (left > 0 ? `<span class="tg-dots">${'• '.repeat(left).trim()}</span>` : '');
  const bd = document.getElementById('sb-build'); if (bd) bd.scrollTop = bd.scrollHeight;
  document.getElementById('sb-cnt').textContent = S.taps.length;
}

/* Проверка пройдена: либо конец, либо показ следующих слов */
function sbPassed(S, k) {
  S.held = k; S.reviewed = false;
  if (k === S.N) { sbFinish(S, true, k, -1); return; }
  S.cpi++;
  document.getElementById('task-area').innerHTML = `
    <div class="task-q">✓ Верно! Цепочка из ${k} слов</div>
    <div class="task-vis">Продолжаем. Следующая проверка — после слова №${S.cps[S.cpi]}.</div>`;
  setTimeout(() => { if (sbAlive(S)) sbRun(S); }, 1300);
}

/* ─── Итог ─── */
function sbFinish(S, ok, k, bad) {
  STATE.answered = true;
  STATE.scTot++;
  if (ok) STATE.scOk++;
  const held = ok ? S.N : Math.max(S.held, bad);

  const chip = (txt) =>
    `<span style="background:var(--surface2);border:1px solid var(--border2);color:var(--text2);border-radius:8px;padding:4px 10px;font-size:15px;font-weight:600">${txt}</span>`;
  const wrap = 'display:flex;flex-wrap:wrap;gap:6px;justify-content:center;line-height:1.2';
  const muted = 'font-size:14px;color:var(--text3);text-align:center;margin:6px 0;line-height:1.6';

  if (ok) {
    document.getElementById('task-area').innerHTML = `
      <div class="task-q">Вся цепочка из ${S.N} слов — без ошибок!</div>
      <div class="task-vis" style="${wrap}">${S.words.map((w, i) => chip(`${i + 1}. ${w}`)).join('')}</div>`;
  } else {
    // правильная цепочка
    const right = S.words.slice(0, k).map((w, i) => chip(`${i + 1}. ${w}`)).join('');
    document.getElementById('task-area').innerHTML = `
      <div class="task-q">Удержано слов подряд: ${held} из ${S.N}</div>
      <div style="${muted}">На месте №${bad + 1} ты нажал «<b>${S.taps[bad]}</b>», а нужно было «<b>${S.words[bad]}</b>».</div>
      <div style="${muted}">Правильная цепочка (${k} слов):</div>
      <div class="task-vis" style="${wrap}">${right}</div>`;
  }

  STATE.curTask.explain = ok
    ? `Цепочка из ${S.N} слов воспроизведена без ошибок.`
    : `Удержано слов подряд: ${held} из ${S.N}. Ошибка на месте №${bad + 1}.`;
  showFb(ok, ok ? '' : `слово №${bad + 1}: «${S.words[bad]}»`);
  updScore();
  document.getElementById('nxt-btn').style.display = 'block';
}
