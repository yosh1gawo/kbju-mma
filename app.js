/* КБЖУ · Набор — офлайн-приложение для iPhone (PWA) */
(() => {
'use strict';

const LS_KEY = 'kbju_mma_v1';

const MEALS = [
  { key: 'breakfast', label: 'Завтрак' },
  { key: 'lunch', label: 'Обед' },
  { key: 'dinner', label: 'Ужин' },
  { key: 'snack', label: 'Перекус' }
];

const WORKOUT_TYPES = [
  { key: 'mma', label: 'ММА', short: 'ММА', met: 10 },
  { key: 'sparring', label: 'Спарринг', short: 'СПР', met: 10.5 },
  { key: 'grappling', label: 'Борьба', short: 'БОР', met: 8.5 },
  { key: 'bag', label: 'Мешок', short: 'МЕШ', met: 9 },
  { key: 'strength', label: 'Зал', short: 'ЗАЛ', met: 5 },
  { key: 'cardio', label: 'Кардио', short: 'КАР', met: 8 },
  { key: 'other', label: 'Другое', short: 'ДРГ', met: 7 }
];

const INTENSITY = [
  { key: 'light', label: 'Лёгкая', mult: 0.8 },
  { key: 'medium', label: 'Средняя', mult: 1 },
  { key: 'hard', label: 'Тяжёлая', mult: 1.2 }
];

const ACTIVITY = [
  { key: '1.2', label: 'Сидячий', desc: 'мало движения' },
  { key: '1.375', label: 'Лёгкий', desc: '1–2 тренировки в неделю' },
  { key: '1.55', label: 'Средний', desc: '3–4 тренировки в неделю' },
  { key: '1.725', label: 'Высокий', desc: '5–6 тренировок в неделю' },
  { key: '1.9', label: 'Очень высокий', desc: '2 тренировки в день' }
];

const RATES = [
  { v: 0.2, label: 'Медленный · +0.2 кг/нед' },
  { v: 0.35, label: 'Умеренный · +0.35 кг/нед' },
  { v: 0.5, label: 'Быстрый · +0.5 кг/нед' },
  { v: 0.7, label: 'Очень быстрый · +0.7 кг/нед' }
];

const FOOD_SEED = [
  ['Куриная грудка', 165, 31, 3.6, 0],
  ['Куриное бедро', 209, 26, 11, 0],
  ['Индейка филе', 110, 22, 2, 0],
  ['Говядина', 187, 26, 8, 0],
  ['Свинина', 242, 27, 14, 0],
  ['Фарш говяжий', 250, 20, 20, 0],
  ['Лосось', 208, 20, 13, 0],
  ['Тунец в с/с', 116, 26, 1, 0],
  ['Минтай', 72, 16, 1, 0],
  ['Креветки', 99, 24, 0.3, 0],
  ['Яйцо', 155, 13, 11, 1.1],
  ['Яичный белок', 52, 11, 0.2, 0.7],
  ['Овсянка (сухая)', 366, 12, 6, 60],
  ['Рис (сухой)', 344, 7, 0.7, 78],
  ['Рис варёный', 130, 2.7, 0.3, 28],
  ['Гречка (сухая)', 343, 13, 3.4, 62],
  ['Гречка варёная', 110, 4, 1, 21],
  ['Макароны (сухие)', 371, 13, 1.5, 68],
  ['Макароны варёные', 131, 5, 1.1, 25],
  ['Картофель', 77, 2, 0.1, 17],
  ['Пюре картофельное', 105, 2, 4, 15],
  ['Хлеб белый', 265, 8, 3, 49],
  ['Хлеб чёрный', 210, 7, 1.5, 40],
  ['Хлебцы', 330, 10, 2, 65],
  ['Молоко 3.2%', 60, 3, 3.2, 4.7],
  ['Кефир 2.5%', 51, 3, 2.5, 4],
  ['Творог 5%', 121, 17, 5, 3],
  ['Творог 0%', 71, 16, 0.3, 1.8],
  ['Йогурт греческий', 59, 10, 0.4, 3.6],
  ['Йогурт натуральный', 85, 4, 3, 10],
  ['Сыр твёрдый', 364, 25, 29, 2],
  ['Моцарелла', 300, 22, 22, 2],
  ['Масло сливочное', 717, 0.9, 81, 0.1],
  ['Масло оливковое', 884, 0, 100, 0],
  ['Майонез', 600, 1, 65, 3],
  ['Сметана 20%', 206, 2.8, 20, 3.2],
  ['Банан', 89, 1.1, 0.3, 23],
  ['Яблоко', 52, 0.3, 0.2, 14],
  ['Апельсин', 47, 0.9, 0.1, 12],
  ['Виноград', 69, 0.7, 0.2, 18],
  ['Арбуз', 30, 0.6, 0.2, 8],
  ['Клубника', 32, 0.7, 0.3, 8],
  ['Черника', 57, 0.7, 0.3, 14],
  ['Авокадо', 160, 2, 15, 9],
  ['Огурец', 15, 0.7, 0.1, 3.6],
  ['Помидор', 18, 0.9, 0.2, 3.9],
  ['Капуста', 25, 1.3, 0.1, 6],
  ['Брокколи', 34, 2.8, 0.4, 6.6],
  ['Салат овощной', 60, 1.5, 4, 5],
  ['Грецкий орех', 654, 15, 65, 14],
  ['Миндаль', 579, 21, 50, 22],
  ['Арахисовая паста', 588, 25, 50, 20],
  ['Мёд', 304, 0.3, 0, 82],
  ['Сахар', 387, 0, 0, 100],
  ['Шоколад молочный', 546, 7, 30, 59],
  ['Шоколад 70%', 598, 7.8, 43, 46],
  ['Протеин порошок', 380, 75, 5, 8],
  ['Гейнер', 390, 20, 3, 70],
  ['Плов', 220, 6, 8, 30],
  ['Пельмени', 250, 10, 12, 25],
  ['Сосиски', 260, 12, 22, 3],
  ['Шаурма', 215, 11, 12, 17],
  ['Пицца', 266, 11, 10, 33],
  ['Суп куриный', 45, 3, 2, 3],
  ['Борщ', 55, 2, 3, 5],
  ['Блины', 230, 6, 9, 32],
  ['Сырники', 220, 14, 8, 24],
  ['Овсяноблин', 250, 12, 9, 28],
  ['Батончик протеиновый', 380, 30, 12, 35],
  ['Гранола', 450, 10, 16, 65],
  ['Кофе с молоком', 40, 2, 1.5, 4],
  ['Сок апельсиновый', 45, 0.7, 0.2, 10],
  ['Кола', 42, 0, 0, 10.6]
].map((a, i) => ({ id: 'f' + i, name: a[0], kcal: a[1], p: a[2], f: a[3], c: a[4] }));

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = s => document.querySelector(s);
const pad2 = n => String(n).padStart(2, '0');
const todayKey = () => keyOf(new Date());
const num = v => { const n = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isFinite(n) ? n : 0; };
const r0 = v => Math.round(v || 0);
const r1 = v => Math.round((v || 0) * 10) / 10;

function keyOf(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
function parseKey(k) { const a = k.split('-').map(Number); return new Date(a[0], a[1] - 1, a[2]); }
function addDays(k, n) { const d = parseKey(k); d.setDate(d.getDate() + n); return keyOf(d); }
const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const WEEKDAYS = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
const weekShort = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];

function dateMain(k) {
  const d = parseKey(k);
  const t = todayKey();
  if (k === t) return 'Сегодня';
  if (k === addDays(t, -1)) return 'Вчера';
  return d.getDate() + ' ' + MONTHS[d.getMonth()];
}
function dateSub(k) { const d = parseKey(k); return WEEKDAYS[d.getDay()]; }

function defaultState() {
  return {
    v: 1,
    profile: {
      sex: 'm', age: 19, height: 178,
      activity: '1.55', goalRate: 0.35,
      proteinPerKg: 1.8, fatPerKg: 1.0,
      weightStart: 70, weightGoal: 78
    },
    foods: FOOD_SEED.map(f => Object.assign({}, f)),
    days: {},
    workouts: [],
    weights: [],
    recent: [],
    ui: { tab: 'diary', date: todayKey(), filter: 'all' }
  };
}

let S = null;
let sheetOpts = null;
let sheetCtx = null;
let toastTimer = null;

function load() {
  let parsed = null;
  try { const raw = localStorage.getItem(LS_KEY); if (raw) parsed = JSON.parse(raw); } catch (e) { parsed = null; }
  S = parsed && parsed.v === 1 ? parsed : defaultState();
  if (!Array.isArray(S.foods) || !S.foods.length) S.foods = FOOD_SEED.map(f => Object.assign({}, f));
  if (!Array.isArray(S.workouts)) S.workouts = [];
  if (!Array.isArray(S.weights)) S.weights = [];
  if (!Array.isArray(S.recent)) S.recent = [];
  if (!S.days || typeof S.days !== 'object') S.days = {};
  S.ui = S.ui || {};
  S.ui.tab = S.ui.tab || 'diary';
  S.ui.date = S.ui.date || todayKey();
  S.ui.filter = S.ui.filter || 'all';
  if (!S.profile) S.profile = defaultState().profile;
  recalc();
}

function save() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch (e) { toast('Память переполнена'); }
}

function currentWeight() {
  if (!S.weights.length) return S.profile.weightStart || 70;
  const sorted = S.weights.slice().sort((a, b) => a.date.localeCompare(b.date));
  return sorted[sorted.length - 1].kg;
}

function calcTargets() {
  const p = S.profile;
  const w = currentWeight();
  const bmr = p.sex === 'm'
    ? 10 * w + 6.25 * p.height - 5 * p.age + 5
    : 10 * w + 6.25 * p.height - 5 * p.age - 161;
  const tdee = bmr * Number(p.activity || 1.55);
  const surplus = (Number(p.goalRate) || 0) * 7700 / 7;
  const kcal = Math.round((tdee + surplus) / 10) * 10;
  const protein = Math.round(w * (p.proteinPerKg || 1.8));
  const fat = Math.round(w * (p.fatPerKg || 1.0));
  const carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));
  return { kcal, protein, fat, carbs, bmr: Math.round(bmr), tdee: Math.round(tdee), surplus: Math.round(surplus) };
}

function recalc() { S.targets = calcTargets(); }

function day(k) {
  if (!S.days[k]) S.days[k] = { meals: { breakfast: [], lunch: [], dinner: [], snack: [] } };
  const d = S.days[k];
  if (!d.meals) d.meals = {};
  MEALS.forEach(m => { if (!Array.isArray(d.meals[m.key])) d.meals[m.key] = []; });
  return d;
}

function entryMacros(e) {
  const k = (e.grams || 0) / 100;
  return { kcal: r0((e.kp || 0) * k), p: r1((e.pp || 0) * k), f: r1((e.fp || 0) * k), c: r1((e.cp || 0) * k) };
}

function dayTotals(k) {
  const d = day(k);
  const t = { kcal: 0, p: 0, f: 0, c: 0 };
  MEALS.forEach(m => d.meals[m.key].forEach(e => {
    const x = entryMacros(e); t.kcal += x.kcal; t.p += x.p; t.f += x.f; t.c += x.c;
  }));
  return { kcal: r0(t.kcal), p: r0(t.p), f: r0(t.f), c: r0(t.c) };
}

const workoutBurn = w => r0((w.met || 7) * 3.5 * (w.kg || currentWeight()) / 200 * (w.minutes || 0) * (w.mult || 1));
const dayBurn = k => S.workouts.filter(w => w.date === k).reduce((s, w) => s + (w.burn || 0), 0);
function weekStart(k) { const d = parseKey(k); const wd = (d.getDay() + 6) % 7; d.setDate(d.getDate() - wd); return keyOf(d); }

function toast(msg) {
  let el = $('#toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1900);
}

/* ---------- sheet ---------- */
function openSheet(o) {
  sheetOpts = o;
  $('#sheet').innerHTML =
    '<div class="sheet-head"><div><h2>' + o.title + '</h2>' + (o.sub ? '<p>' + o.sub + '</p>' : '') + '</div>' +
    '<button class="close-btn" data-act="closeSheet" aria-label="Закрыть">✕</button></div>' +
    '<div class="sheet-body">' + (o.body || '') + '</div>' +
    (o.foot ? '<div class="sheet-foot">' + o.foot + '</div>' : '');
  const wrap = $('#sheetWrap');
  wrap.classList.add('open');
  wrap.setAttribute('aria-hidden', 'false');
  if (o.focus) setTimeout(() => { const el = $(o.focus); if (el) { el.focus(); el.select && el.select(); } }, 380);
  if (o.onMount) o.onMount();
}
function closeSheet() {
  const wrap = $('#sheetWrap');
  wrap.classList.remove('open');
  wrap.setAttribute('aria-hidden', 'true');
  sheetOpts = null; sheetCtx = null;
}

/* ---------- shared UI ---------- */
function topbarDate() {
  const k = S.ui.date;
  return '<div class="topbar">' +
    '<button class="nav-btn" data-act="prevDay" aria-label="Предыдущий день">‹</button>' +
    '<button class="date-pill" data-act="pickDay"><span class="date-main">' + dateMain(k) + '</span>' +
    '<span class="date-sub">' + dateSub(k) + (k !== todayKey() ? ' · ' + k.split('-').reverse().join('.') : '') + '</span></button>' +
    '<button class="nav-btn" data-act="nextDay"' + (k === todayKey() ? ' disabled' : '') + ' aria-label="Следующий день">›</button>' +
    '</div>';
}

function macroBar(cls, label, val, target) {
  const pct = target ? Math.min(val / target * 100, 100) : 0;
  return '<div class="macro"><div class="macro-top"><span class="macro-name"><i class="dot-' + cls + '"></i>' + label + '</span>' +
    '<span class="macro-val"><b>' + r0(val) + '</b> / ' + r0(target) + ' г</span></div>' +
    '<div class="bar"><i class="' + cls + '" style="width:' + pct.toFixed(1) + '%"></i></div></div>';
}

function foodRow(e, mealKey) {
  const m = entryMacros(e);
  return '<button class="food-row" data-act="editEntry" data-meal="' + mealKey + '" data-id="' + e.id + '">' +
    '<span class="food-main"><span class="food-name">' + esc(e.name) + '</span>' +
    '<span class="food-sub">' + r0(e.grams) + ' г · Б ' + r0(m.p) + ' · Ж ' + r0(m.f) + ' · У ' + r0(m.c) + '</span></span>' +
    '<span class="food-kcal">' + m.kcal + '</span></button>';
}

function mealCard(m) {
  const d = day(S.ui.date);
  const items = d.meals[m.key];
  const kcal = items.reduce((s, e) => s + entryMacros(e).kcal, 0);
  return '<div class="card meal"><div class="meal-head"><div class="meal-title">' + m.label +
    (kcal ? '<span class="meal-kcal">' + kcal + ' ккал</span>' : '') + '</div>' +
    '<button class="add-btn" data-act="addFood" data-meal="' + m.key + '" aria-label="Добавить в ' + m.label + '">+</button></div>' +
    (items.length ? items.map(e => foodRow(e, m.key)).join('') : '<div class="meal-empty">Пусто</div>') +
    '</div>';
}

/* ---------- diary ---------- */
function renderDiary() {
  const k = S.ui.date;
  const t = dayTotals(k);
  const burn = dayBurn(k);
  const tg = S.targets;
  const eaten = t.kcal;
  const left = tg.kcal - eaten + burn;
  const pct = tg.kcal ? eaten / tg.kcal : 0;
  const R = 52;
  const C = 2 * Math.PI * R;
  const off = C * (1 - Math.min(pct, 1));
  const recent = (S.recent && S.recent.length)
    ? '<div class="section-title">Быстрое добавление</div><div class="quick-row">' +
      S.recent.slice(0, 8).map((f, i) => '<button class="chip" data-act="quickFood" data-i="' + i + '">' + esc(f.name) + '</button>').join('') +
      '</div>' : '';
  const note = (!eaten && !burn)
    ? '<p class="hint" style="text-align:center;padding:2px 8px 6px">Тапни <b>+</b> у приёма пищи, чтобы записать еду.<br>Тренировка добавляет калории к дневной норме.</p>'
    : '';
  $('#view-diary').innerHTML = topbarDate() +
    '<div class="card energy-card"><div class="ring-box">' +
      '<svg class="ring" viewBox="0 0 126 126"><circle class="ring-track" cx="63" cy="63" r="' + R + '"/>' +
      '<circle class="ring-prog' + (pct > 1 ? ' over' : '') + '" cx="63" cy="63" r="' + R + '" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg>' +
      '<div class="ring-center"><b>' + eaten + '</b><span>ккал</span></div></div>' +
      '<div class="energy-side">' +
        '<div class="e-row"><span>Цель</span><b>' + tg.kcal + '</b></div>' +
        '<div class="e-row"><span>Съедено</span><b>' + eaten + '</b></div>' +
        '<div class="e-row"><span>Тренировка</span><b class="pos">' + (burn ? '+' + burn : '0') + '</b></div>' +
        '<div class="e-row total"><span>Осталось</span><b>' + left + '</b></div>' +
      '</div></div>' +
    '<div class="card">' +
      macroBar('p', 'Белки', t.p, tg.protein) +
      macroBar('f', 'Жиры', t.f, tg.fat) +
      macroBar('c', 'Углеводы', t.c, tg.carbs) +
    '</div>' +
    recent +
    '<div class="section-title">Приёмы пищи</div>' +
    MEALS.map(mealCard).join('') +
    '<button class="btn ghost full" data-act="addFood" data-meal="snack">+ Добавить еду</button>' +
    '<div style="height:6px"></div>' + note;
}

/* ---------- workouts ---------- */
function workoutType(key) { return WORKOUT_TYPES.find(t => t.key === key) || WORKOUT_TYPES[0]; }

function renderTrain() {
  const k = S.ui.date;
  const list = S.workouts.filter(w => w.date === k).sort((a, b) => (a.time || '').localeCompare(b.time || ''));
  const burn = dayBurn(k);
  const week = S.workouts.filter(w => w.date >= weekStart(k) && w.date <= k).length;
  $('#view-train').innerHTML = topbarDate() +
    '<div class="stat-grid">' +
      '<div class="stat"><div class="s-label">За день</div><div class="s-value">' + burn + '</div><div class="s-sub">ккал сожжено</div></div>' +
      '<div class="stat"><div class="s-label">С начала недели</div><div class="s-value">' + week + '</div><div class="s-sub">' + (week === 1 ? 'тренировка' : week < 5 ? 'тренировки' : 'тренировок') + '</div></div>' +
    '</div>' +
    '<div class="card"><div class="card-head"><h3>Тренировки за день</h3></div>' +
      (list.length ? list.map(w => {
        const ty = workoutType(w.type);
        const sub = [ty.label, w.minutes + ' мин', INTENSITY.find(i => i.key === w.intensity) ? INTENSITY.find(i => i.key === w.intensity).label : ''].filter(Boolean).join(' · ');
        return '<button class="workout-row" data-act="editWorkout" data-id="' + w.id + '">' +
          '<span class="w-ico">' + ty.short + '</span>' +
          '<span class="w-main"><span class="w-title">' + esc(w.title || ty.label) + '</span>' +
          '<span class="w-sub">' + sub + (w.note ? ' · ' + esc(w.note) : '') + '</span></span>' +
          '<span class="w-kcal">' + w.burn + '</span></button>';
      }).join('') : '<div class="empty"><b>Пока пусто</b>Добавь тренировку — калории прибавятся к дневной норме.</div>') +
    '</div>' +
    '<button class="btn primary full" data-act="addWorkout">+ Добавить тренировку</button>' +
    '<div class="section-title">Последние тренировки</div>' +
    '<div class="card">' + recentWorkouts(k) + '</div>';
}

function recentWorkouts(k) {
  const past = S.workouts.filter(w => w.date !== k).sort((a, b) => (b.date + (b.time || '')).localeCompare(a.date + (a.time || ''))).slice(0, 8);
  if (!past.length) return '<div class="meal-empty">История появится здесь</div>';
  return past.map(w => {
    const ty = workoutType(w.type);
    return '<button class="workout-row" data-act="editWorkout" data-id="' + w.id + '">' +
      '<span class="w-ico">' + ty.short + '</span>' +
      '<span class="w-main"><span class="w-title">' + esc(w.title || ty.label) + '</span>' +
      '<span class="w-sub">' + dateMain(w.date) + ' · ' + w.minutes + ' мин · ' + w.burn + ' ккал</span></span></button>';
  }).join('');
}

/* ---------- body ---------- */
function renderBody() {
  const k = S.ui.date;
  const sorted = S.weights.slice().sort((a, b) => a.date.localeCompare(b.date));
  const last = sorted[sorted.length - 1];
  const first = sorted[0];
  const cw = currentWeight();
  const goal = S.profile.weightGoal || 0;
  const start = S.profile.weightStart || cw;
  const delta = last && first ? r1(last.kg - first.kg) : 0;
  const toGoal = goal ? r1(goal - cw) : 0;
  const span = Math.max(goal - start, 1);
  const progPct = Math.max(0, Math.min((cw - start) / span * 100, 100));
  const todayW = S.weights.find(w => w.date === todayKey());

  $('#view-body').innerHTML = topbarDate() +
    '<div class="card">' +
      '<div class="card-head"><h3>Текущий вес</h3><span class="muted">' + (last ? 'обновлён ' + dateMain(last.date) : 'нет данных') + '</span></div>' +
      '<div class="big-weight"><b>' + r1(cw) + '</b><span>кг</span></div>' +
      '<div class="big-sub">' + (delta >= 0 ? 'Прибавка с начала: ' : 'Снижение с начала: ') +
      '<b class="' + (delta < 0 ? 'down' : '') + '">' + (delta >= 0 ? '+' : '') + delta + ' кг</b></div>' +
      '<button class="btn ' + (todayW ? 'ghost' : 'primary') + ' full" style="margin-top:14px" data-act="addWeight">' +
        (todayW ? 'Обновить вес за сегодня' : 'Записать вес') + '</button>' +
    '</div>' +
    '<div class="card goal-card">' +
      '<div class="goal-line"><span>Прогресс к цели</span><b>' + r1(cw) + ' → ' + r1(goal) + ' кг</b></div>' +
      '<div class="goal-bar"><i style="width:' + progPct.toFixed(1) + '%"></i></div>' +
      '<div class="goal-line" style="margin:8px 0 0"><span>' + (toGoal > 0 ? 'Набрать ещё' : toGoal < 0 ? 'Сбросить' : 'Цель достигнута') + '</span>' +
      '<b>' + (toGoal !== 0 ? Math.abs(toGoal) + ' кг' : '') + '</b></div>' +
    '</div>' +
    '<div class="card"><div class="card-head"><h3>Динамика веса</h3><span class="muted">' + (sorted.length ? sorted.length + ' записей' : '') + '</span></div>' +
      (sorted.length >= 2 ? weightChart(sorted) : '<div class="empty"><b>Мало данных</b>Добавь минимум 2 замера веса, чтобы увидеть график.</div>') +
    '</div>' +
    (sorted.length ? '<div class="card"><div class="card-head"><h3>Все замеры</h3></div>' +
      sorted.slice().reverse().slice(0, 12).map(w =>
        '<button class="food-row" data-act="editWeight" data-date="' + w.date + '">' +
        '<span class="food-main"><span class="food-name">' + r1(w.kg) + ' кг</span>' +
        '<span class="food-sub">' + dateMain(w.date) + ' · ' + dateSub(w.date) + '</span></span>' +
        (w.note ? '<span class="food-kcal" style="font-size:12px">' + esc(w.note) + '</span>' : '') + '</button>'
      ).join('') + '</div>' : '');
}

function weightChart(rows) {
  const W = 320, H = 150, padL = 6, padR = 34, padT = 14, padB = 22;
  const pts = rows.map(r => r.kg);
  let min = Math.min.apply(null, pts), max = Math.max.apply(null, pts);
  if (max - min < 1.2) { const mid = (max + min) / 2; min = mid - 0.6; max = mid + 0.6; }
  const span = max - min;
  const x = i => padL + (W - padL - padR) * (rows.length === 1 ? 0.5 : i / (rows.length - 1));
  const y = v => padT + (H - padT - padB) * (1 - (v - min) / span);
  const line = rows.map((r, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(r.kg).toFixed(1)).join(' ');
  const area = line + ' L' + x(rows.length - 1).toFixed(1) + ' ' + (H - padB) + ' L' + x(0).toFixed(1) + ' ' + (H - padB) + ' Z';
  const dots = rows.map((r, i) => '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(r.kg).toFixed(1) + '" r="' + (i === rows.length - 1 ? 4 : 2.6) + '" fill="' + (i === rows.length - 1 ? '#6EE7A8' : '#4CD98C') + '" opacity="' + (i === rows.length - 1 ? 1 : .75) + '"/>').join('');
  const lastY = y(rows[rows.length - 1].kg);
  return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' +
    '<defs><linearGradient id="wgrad" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="#6EE7A8" stop-opacity=".28"/><stop offset="1" stop-color="#6EE7A8" stop-opacity="0"/></linearGradient></defs>' +
    '<path d="' + area + '" fill="url(#wgrad)"/>' +
    '<path d="' + line + '" fill="none" stroke="#6EE7A8" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>' +
    dots +
    '<text x="' + (W - padR + 6) + '" y="' + (lastY + 4) + '" fill="#6EE7A8" font-size="11" font-weight="700">' + r1(rows[rows.length - 1].kg) + '</text>' +
    '<text x="' + padL + '" y="' + (H - 6) + '" fill="#5F6877" font-size="10">' + dateMain(rows[0].date) + '</text>' +
    '<text x="' + (W - padR) + '" y="' + (H - 6) + '" fill="#5F6877" font-size="10" text-anchor="end">' + dateMain(rows[rows.length - 1].date) + '</text>' +
    '</svg>';
}

/* ---------- progress ---------- */
function lastNDays(n) {
  const out = [];
  let k = todayKey();
  for (let i = 0; i < n; i++) { out.push(k); k = addDays(k, -1); }
  return out.reverse();
}

function renderProgress() {
  const days = lastNDays(14);
  const kcalRows = days.map(k => { const t = dayTotals(k); return t.kcal; });
  const nonEmpty = kcalRows.filter(v => v > 0);
  const avg = nonEmpty.length ? r0(nonEmpty.reduce((a, b) => a + b, 0) / nonEmpty.length) : 0;
  const monthW = S.workouts.filter(w => w.date >= addDays(todayKey(), -29)).length;
  const wk = lastNDays(7).reduce((s, k) => s + dayBurn(k), 0);
  const weights = S.weights.slice().sort((a, b) => a.date.localeCompare(b.date));
  const delta7 = deltaOver(weights, 7);
  const delta30 = deltaOver(weights, 30);

  $('#view-progress').innerHTML =
    '<div class="topbar"><div style="flex:1"><div class="date-main" style="font-size:22px;font-weight:800;letter-spacing:-.03em">Прогресс</div>' +
    '<div class="date-sub">последние 14 дней</div></div></div>' +
    '<div class="stat-grid">' +
      '<div class="stat"><div class="s-label">Среднее ккал/день</div><div class="s-value">' + avg + '</div><div class="s-sub">из цели ' + S.targets.kcal + '</div></div>' +
      '<div class="stat"><div class="s-label">Тренировки / 30 дней</div><div class="s-value">' + monthW + '</div><div class="s-sub">' + wk + ' ккал за неделю</div></div>' +
      '<div class="stat"><div class="s-label">Вес за 7 дней</div><div class="s-value" style="color:' + (delta7 >= 0 ? '#6EE7A8' : '#FFB27A') + '">' + (delta7 == null ? '—' : (delta7 >= 0 ? '+' : '') + delta7 + ' кг') + '</div><div class="s-sub">' + (delta7 == null ? 'мало данных' : 'прибавка') + '</div></div>' +
      '<div class="stat"><div class="s-label">Вес за 30 дней</div><div class="s-value" style="color:' + (delta30 >= 0 ? '#6EE7A8' : '#FFB27A') + '">' + (delta30 == null ? '—' : (delta30 >= 0 ? '+' : '') + delta30 + ' кг') + '</div><div class="s-sub">' + (delta30 == null ? 'мало данных' : 'прибавка') + '</div></div>' +
    '</div>' +
    '<div class="card"><div class="card-head"><h3>Калории</h3><span class="muted">цель ' + S.targets.kcal + '</span></div>' +
      kcalChart(days, kcalRows, S.targets.kcal) + '</div>' +
    '<div class="card"><div class="card-head"><h3>Белки и углеводы</h3></div>' +
      macroTrend(days) + '</div>' +
    '<div class="card"><div class="card-head"><h3>Активность</h3><span class="muted">ккал</span></div>' +
      burnChart(days) + '</div>' +
    '<button class="btn ghost full" data-act="exportData">Экспорт данных (JSON)</button>';
}

function deltaOver(rows, n) {
  if (rows.length < 2) return null;
  const from = addDays(todayKey(), -(n - 1));
  const within = rows.filter(r => r.date >= from);
  const base = within.length >= 2 ? within[0] : rows[0];
  const last = rows[rows.length - 1];
  if (base === last) return null;
  return r1(last.kg - base.kg);
}

function chartFrame(W, H) {
  const padL = 6, padR = 6, padT = 12, padB = 20;
  return { W, H, padL, padR, padT, padB, iw: W - padL - padR, ih: H - padT - padB };
}

function kcalChart(days, rows, target) {
  const f = chartFrame(320, 150);
  const max = Math.max.apply(null, rows.concat([target])) * 1.12 || 1;
  const bw = f.iw / rows.length;
  const gy = f.padT + f.ih * (1 - target / max);
  const bars = rows.map((v, i) => {
    const h = f.ih * (v / max);
    const x = f.padL + i * bw + bw * 0.18;
    const w = bw * 0.64;
    const y = f.padT + f.ih - h;
    const on = v > 0;
    return '<rect x="' + x.toFixed(1) + '" y="' + (on ? y.toFixed(1) : (f.padT + f.ih - 2)) + '" width="' + w.toFixed(1) + '" height="' + (on ? Math.max(h, 2).toFixed(1) : 2) +
      '" rx="' + Math.min(4, w / 2) + '" fill="' + (v >= target ? '#6EE7A8' : '#3E6B57') + '"/>';
  }).join('');
  const labels = days.map((k, i) => {
    if (i % 3 !== 0 && i !== days.length - 1) return '';
    return '<text x="' + (f.padL + i * bw + bw / 2).toFixed(1) + '" y="' + (f.H - 5) + '" fill="#5F6877" font-size="9" text-anchor="middle">' + parseKey(k).getDate() + '</text>';
  }).join('');
  return '<svg class="chart" viewBox="0 0 ' + f.W + ' ' + f.H + '">' + bars +
    '<line x1="' + f.padL + '" y1="' + gy.toFixed(1) + '" x2="' + (f.W - f.padR) + '" y2="' + gy.toFixed(1) + '" stroke="#6EE7A8" stroke-width="1" stroke-dasharray="3 4" opacity=".55"/>' +
    labels + '</svg>';
}

function macroTrend(days) {
  const f = chartFrame(320, 130);
  const P = days.map(k => dayTotals(k).p);
  const C = days.map(k => dayTotals(k).c);
  const max = Math.max.apply(null, P.concat(C).concat([1])) * 1.12;
  const x = i => f.padL + f.iw * (days.length === 1 ? .5 : i / (days.length - 1));
  const y = v => f.padT + f.ih * (1 - v / max);
  const mk = (arr, col) => '<path d="' + arr.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join(' ') + '" fill="none" stroke="' + col + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity=".9"/>';
  return '<svg class="chart" viewBox="0 0 ' + f.W + ' ' + f.H + '">' +
    mk(C, '#FF7A9A') + mk(P, '#5AC8FA') +
    '<text x="' + f.padL + '" y="' + (f.padT + 2) + '" fill="#5AC8FA" font-size="9.5" font-weight="700">белки</text>' +
    '<text x="' + (f.W - f.padR) + '" y="' + (f.padT + 2) + '" fill="#FF7A9A" font-size="9.5" font-weight="700" text-anchor="end">углеводы</text>' +
    '</svg>';
}

function burnChart(days) {
  const f = chartFrame(320, 120);
  const vals = days.map(k => dayBurn(k));
  const max = Math.max.apply(null, vals.concat([1])) * 1.15;
  const bw = f.iw / vals.length;
  return '<svg class="chart" viewBox="0 0 ' + f.W + ' ' + f.H + '">' + vals.map((v, i) => {
    const h = f.ih * (v / max);
    return '<rect x="' + (f.padL + i * bw + bw * .22).toFixed(1) + '" y="' + (f.padT + f.ih - (v ? h : 2)).toFixed(1) +
      '" width="' + (bw * .56).toFixed(1) + '" height="' + (v ? Math.max(h, 3) : 2).toFixed(1) + '" rx="3" fill="' + (v ? '#FFC24B' : '#4A4436') + '"/>';
  }).join('') + '</svg>';
}

/* ---------- profile ---------- */
function renderProfile() {
  const p = S.profile;
  const tg = S.targets;
  const act = ACTIVITY.find(a => a.key === String(p.activity)) || ACTIVITY[2];
  $('#view-profile').innerHTML =
    '<div class="topbar"><div style="flex:1"><div class="date-main" style="font-size:22px;font-weight:800;letter-spacing:-.03em">Профиль</div>' +
    '<div class="date-sub">расчёт нормы КБЖУ</div></div><span class="badge">набор</span></div>' +
    '<div class="card">' +
      '<div class="card-head"><h3>Дневная норма</h3><span class="muted">набор веса</span></div>' +
      '<div class="target-grid" id="profileTargets">' +
        '<div class="tg"><b>' + tg.kcal + '</b><span>ккал</span></div>' +
        '<div class="tg"><b style="color:#5AC8FA">' + tg.protein + '</b><span>белки</span></div>' +
        '<div class="tg"><b style="color:#FFC24B">' + tg.fat + '</b><span>жиры</span></div>' +
        '<div class="tg"><b style="color:#FF7A9A">' + tg.carbs + '</b><span>углев.</span></div>' +
      '</div>' +
      '<div id="profileMeta">' +
      '<div class="mini-row" style="margin-top:6px"><span>Базовый обмен (BMR)</span><b>' + tg.bmr + ' ккал</b></div>' +
      '<div class="mini-row"><span>Расход с активностью</span><b>' + tg.tdee + ' ккал</b></div>' +
      '<div class="mini-row"><span>Профицит на набор</span><b>+' + tg.surplus + ' ккал</b></div>' +
      '</div>' +
    '</div>' +
    '<div class="card"><div class="card-head"><h3>Параметры</h3><span class="muted" id="profileWeight">вес ' + r1(currentWeight()) + ' кг</span></div>' +
      '<div class="grid2">' +
        '<label class="field"><span>Пол</span><select data-act="setProfile" data-field="sex">' +
          '<option value="m"' + (p.sex === 'm' ? ' selected' : '') + '>Мужской</option>' +
          '<option value="f"' + (p.sex === 'f' ? ' selected' : '') + '>Женский</option></select></label>' +
        '<label class="field"><span>Возраст</span><input type="number" inputmode="numeric" data-act="setProfile" data-field="age" value="' + (p.age || '') + '" min="10" max="99"></label>' +
        '<label class="field"><span>Рост, см</span><input type="number" inputmode="numeric" data-act="setProfile" data-field="height" value="' + (p.height || '') + '" min="120" max="230"></label>' +
        '<label class="field"><span>Вес на старте</span><input type="number" inputmode="decimal" data-act="setProfile" data-field="weightStart" value="' + (p.weightStart || '') + '" step="0.1"></label>' +
      '</div>' +
      '<label class="field"><span>Целевой вес, кг</span><input type="number" inputmode="decimal" data-act="setProfile" data-field="weightGoal" value="' + (p.weightGoal || '') + '" step="0.1"></label>' +
      '<label class="field"><span>Активность в день</span><select data-act="setProfile" data-field="activity">' +
        ACTIVITY.map(a => '<option value="' + a.key + '"' + (String(p.activity) === a.key ? ' selected' : '') + '>' + a.label + ' — ' + a.desc + '</option>').join('') +
      '</select></label>' +
      '<label class="field"><span>Темп набора</span><select data-act="setProfile" data-field="goalRate">' +
        RATES.map(r => '<option value="' + r.v + '"' + (Number(p.goalRate) === r.v ? ' selected' : '') + '>' + r.label + '</option>').join('') +
      '</select></label>' +
      '<div class="grid2">' +
        '<label class="field"><span>Белки, г/кг</span><input type="number" inputmode="decimal" data-act="setProfile" data-field="proteinPerKg" value="' + p.proteinPerKg + '" step="0.1" min="1" max="3.5"></label>' +
        '<label class="field"><span>Жиры, г/кг</span><input type="number" inputmode="decimal" data-act="setProfile" data-field="fatPerKg" value="' + p.fatPerKg + '" step="0.1" min="0.5" max="2"></label>' +
      '</div>' +
    '</div>' +
    '<div class="card"><div class="card-head"><h3>База продуктов</h3><span class="muted">' + S.foods.length + '</span></div>' +
      '<div class="hint">Своя еда добавляется прямо в форме приёма пищи — она сохранится в базе и будет доступна в поиске.</div>' +
      '<button class="btn ghost small full" style="margin-top:12px" data-act="resetFoods">Сбросить базу к стандартной</button>' +
    '</div>' +
    '<div class="card"><div class="card-head"><h3>Данные</h3></div>' +
      '<button class="btn ghost small full" data-act="exportData" style="margin-bottom:8px">Экспорт JSON</button>' +
      '<button class="btn ghost small full" data-act="importData">Импорт JSON</button>' +
    '</div>' +
    '<div class="card"><div class="card-head"><h3>На iPhone</h3></div>' +
      '<div class="hint">Чтобы приложение работало как обычное:<ol>' +
      '<li>Открой эту страницу в <b>Safari</b></li>' +
      '<li>Нажми <b>«Поделиться»</b> (квадрат со стрелкой)</li>' +
      '<li>Выбери <b>«На экран Домой»</b></li></ol>' +
      'Данные хранятся на устройстве и не пропадают после перезапуска.</div>' +
    '</div>' +
    '<button class="btn danger full" data-act="wipeAll" style="margin-bottom:10px">Удалить все данные</button>' +
    '<div style="height:8px"></div>';
}

/* ---------- sheets ---------- */function sheetAddFood(mealKey) {
  const meal = MEALS.find(m => m.key === mealKey) || MEALS[0];
  sheetCtx = { meal: mealKey };
  openSheet({
    title: 'Добавить в ' + meal.label.toLowerCase(),
    sub: dateMain(S.ui.date),
    focus: '#foodSearch',
    body:
      '<label class="field"><span>Поиск продукта</span><input id="foodSearch" type="search" placeholder="Начни вводить название…" autocomplete="off" data-input="foodSearch"></label>' +
      '<div class="chips" style="margin-bottom:2px"><button class="chip" data-act="newFood" style="border-style:dashed">+ Свой продукт</button></div>' +
      '<div class="section-title">База продуктов</div>' +
      '<div id="foodList"></div>',
    onMount: () => renderFoodList('')
  });
}

function renderFoodList(q) {
  const list = $('#foodList');
  if (!list) return;
  const query = (q || '').trim().toLowerCase();
  let items = S.foods;
  if (query) items = items.filter(f => f.name.toLowerCase().includes(query));
  const sortBy = query ? null : 'recent';
  if (sortBy) {
    const rec = (S.recent || []).map(r => r.name);
    items = items.slice().sort((a, b) => {
      const ia = rec.indexOf(a.name), ib = rec.indexOf(b.name);
      if (ia >= 0 || ib >= 0) return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
      return a.name.localeCompare(b.name, 'ru');
    });
  }
  if (!items.length) { list.innerHTML = '<div class="empty"><b>Ничего не найдено</b>Добавь свой продукт кнопкой выше.</div>'; return; }
  list.innerHTML = items.slice(0, 60).map(f =>
    '<button class="food-row" data-act="pickFood" data-food="' + f.id + '">' +
    '<span class="food-main"><span class="food-name">' + esc(f.name) + '</span>' +
    '<span class="food-sub">Б ' + r1(f.p) + ' · Ж ' + r1(f.f) + ' · У ' + r1(f.c) + ' · на 100 г</span></span>' +
    '<span class="food-kcal">' + r0(f.kcal) + '</span></button>').join('');
}

function sheetEntry(foodId, mealKey, entryId) {
  const d = day(S.ui.date);
  let entry = null;
  if (entryId) { MEALS.some(m => { entry = d.meals[m.key].find(e => e.id === entryId); return entry; }); }
  let f = null;
  if (!entry) {
    f = S.foods.find(x => x.id === foodId);
    if (!f && foodId) f = S.foods.find(x => x.name === foodId);
    if (!f) { const rec = (S.recent || []).find(r => r.name === foodId || r.id === foodId); if (rec) f = S.foods.find(x => x.name === rec.name); }
    if (!f) { toast('Продукт не найден'); return; }
  }
  const name = entry ? entry.name : f.name;
  const base = entry
    ? { kcal: entry.kp, p: entry.pp, f: entry.fp, c: entry.cp }
    : { kcal: f.kcal, p: f.p, f: f.f, c: f.c };
  const grams = entry ? entry.grams : 100;
  sheetCtx = { meal: mealKey, entryId: entryId || null, foodId: f ? f.id : null, base: base };
  openSheet({
    title: entry ? 'Изменить' : 'Порция',
    sub: esc(name),
    body:
      '<div class="grid2" style="margin-bottom:4px">' +
        '<label class="field"><span>Граммы</span><input id="entryGrams" type="number" inputmode="decimal" step="5" min="1" value="' + (entry ? r0(entry.grams) : 100) + '"></label>' +
        '<label class="field"><span>Порция</span><select id="entryPortion">' +
          '<option value="">—</option><option value="50">50 г</option><option value="100">100 г</option>' +
          '<option value="150">150 г</option><option value="200">200 г</option><option value="250">250 г</option><option value="300">300 г</option>' +
        '</select></label>' +
      '</div>' +
      '<div class="card" style="margin:8px 0 12px"><div class="target-grid">' +
        '<div class="tg"><b id="pvKcal">0</b><span>ккал</span></div>' +
        '<div class="tg"><b id="pvP" style="color:#5AC8FA">0</b><span>белки</span></div>' +
        '<div class="tg"><b id="pvF" style="color:#FFC24B">0</b><span>жиры</span></div>' +
        '<div class="tg"><b id="pvC" style="color:#FF7A9A">0</b><span>углев.</span></div>' +
      '</div></div>' +
      '<label class="field"><span>Название</span><input id="entryName" type="text" value="' + esc(name) + '"></label>' +
      '<div class="hint" id="per100"></div>',
    foot: entry
      ? '<button class="btn danger" data-act="deleteEntry">Удалить</button><button class="btn primary" data-act="saveEntry">Сохранить</button>'
      : '<button class="btn primary full" data-act="saveEntry">Добавить</button>',
    onMount: () => {
      $('#per100').innerHTML = 'На 100 г: ' + r0(base.kcal) + ' ккал · Б ' + r1(base.p) + ' · Ж ' + r1(base.f) + ' · У ' + r1(base.c);
      const gi = $('#entryGrams');
      const upd = () => {
        const g = Math.max(0, num(gi.value));
        const k = g / 100;
        $('#pvKcal').textContent = r0(base.kcal * k);
        $('#pvP').textContent = r1(base.p * k);
        $('#pvF').textContent = r1(base.f * k);
        $('#pvC').textContent = r1(base.c * k);
      };
      gi.addEventListener('input', upd);
      upd();
      const sel = $('#entryPortion');
      if (sel) sel.addEventListener('change', () => {
        if (sel.value) { gi.value = sel.value; upd(); }
        sel.value = '';
      });
      setTimeout(() => { gi.focus(); gi.select && gi.select(); }, 350);
    }
  });
}

function sheetNewFood(mealKey) {
  sheetCtx = { meal: mealKey };
  openSheet({
    title: 'Свой продукт',
    sub: 'значения на 100 г',
    body:
      '<label class="field"><span>Название</span><input id="nfName" type="text" placeholder="Например, домашний суп"></label>' +
      '<div class="grid2">' +
        '<label class="field"><span>Ккал / 100 г</span><input id="nfKcal" type="number" inputmode="decimal" value="0"></label>' +
        '<label class="field"><span>Белки, г</span><input id="nfP" type="number" inputmode="decimal" value="0"></label>' +
        '<label class="field"><span>Жиры, г</span><input id="nfF" type="number" inputmode="decimal" value="0"></label>' +
        '<label class="field"><span>Углеводы, г</span><input id="nfC" type="number" inputmode="decimal" value="0"></label>' +
      '</div>' +
      '<div class="hint">Если не знаешь калорийность, оставь 0 — посчитаем по БЖУ: 4/9/4 ккал на грамм.</div>',
    foot: '<button class="btn primary full" data-act="saveNewFood">Добавить продукт</button>',
    onMount: () => setTimeout(() => { const el = $('#nfName'); if (el) el.focus(); }, 350)
  });
}

function sheetWorkout(id) {
  const k = S.ui.date;
  let w = id ? S.workouts.find(x => x.id === id) : null;
  sheetCtx = { id: id || null, type: w ? w.type : 'mma' };
  const cur = w ? { minutes: w.minutes, intensity: w.intensity, kg: w.kg || r1(currentWeight()), note: w.note || '' }
               : { minutes: 60, intensity: 'medium', kg: r1(currentWeight()), note: '' };
  openSheet({
    title: w ? 'Тренировка' : 'Новая тренировка',
    sub: dateMain(k),
    body:
      '<div class="field"><span>Тип</span><div class="chips" id="wTypes">' +
        WORKOUT_TYPES.map(t => '<button class="chip' + (t.key === (w ? w.type : 'mma') ? ' active' : '') + '" data-act="pickWType" data-type="' + t.key + '">' + t.label + '</button>').join('') +
      '</div></div>' +
      '<div class="grid2">' +
        '<label class="field"><span>Минуты</span><input id="wMin" type="number" inputmode="numeric" step="5" min="1" value="' + cur.minutes + '"></label>' +
        '<label class="field"><span>Твой вес, кг</span><input id="wKg" type="number" inputmode="decimal" step="0.1" value="' + cur.kg + '"></label>' +
      '</div>' +
      '<div class="field"><span>Интенсивность</span><div class="chips" id="wInt">' +
        INTENSITY.map(i => '<button class="chip' + (i.key === cur.intensity ? ' active' : '') + '" data-act="pickWInt" data-int="' + i.key + '">' + i.label + '</button>').join('') +
      '</div></div>' +
      '<label class="field"><span>Название (необязательно)</span><input id="wTitle" type="text" placeholder="Спарринг, раунды, зал…" value="' + esc(w ? (w.title || '') : '') + '"></label>' +
      '<label class="field"><span>Заметка</span><input id="wNote" type="text" placeholder="самочувствие, раунды, техника" value="' + esc(cur.note) + '"></label>' +
      '<div class="card" style="margin:4px 0 6px"><div class="mini-row" style="padding:2px 4px"><span>Сожжено примерно</span><b id="wBurn">0 ккал</b></div></div>',
    foot: w
      ? '<button class="btn danger" data-act="deleteWorkout">Удалить</button><button class="btn primary" data-act="saveWorkout">Сохранить</button>'
      : '<button class="btn primary full" data-act="saveWorkout">Добавить</button>',
    onMount: () => {
      const upd = () => {
        const ty = workoutType(sheetCtx.type);
        const inten = INTENSITY.find(i => i.key === sheetCtx.intensity) || INTENSITY[1];
        const min = num($('#wMin').value), kg = num($('#wKg').value);
        const burn = r0(ty.met * 3.5 * kg / 200 * min * inten.mult);
        $('#wBurn').textContent = burn + ' ккал';
        sheetCtx.preview = burn;
      };
      sheetCtx.intensity = cur.intensity;
      $('#wMin').addEventListener('input', upd);
      $('#wKg').addEventListener('input', upd);
      upd();
    }
  });
}

function sheetWeight(dateStr) {
  const k = dateStr || todayKey();
  const ex = S.weights.find(w => w.date === k);
  sheetCtx = { date: k };
  openSheet({
    title: ex ? 'Обновить вес' : 'Записать вес',
    sub: dateMain(k),
    body:
      '<label class="field"><span>Вес, кг</span><input id="wtKg" type="number" inputmode="decimal" step="0.1" value="' + (ex ? r1(ex.kg) : r1(currentWeight())) + '"></label>' +
      '<label class="field"><span>Дата</span><input id="wtDate" type="date" value="' + k + '" max="' + todayKey() + '"></label>' +
      '<label class="field"><span>Заметка</span><input id="wtNote" type="text" placeholder="утром, натощак…" value="' + esc(ex ? (ex.note || '') : '') + '"></label>' +
      '<div class="hint">Взвешивайся утром натощак — так динамика точнее.</div>',
    foot: ex
      ? '<button class="btn danger" data-act="deleteWeight">Удалить</button><button class="btn primary" data-act="saveWeight">Сохранить</button>'
      : '<button class="btn primary full" data-act="saveWeight">Сохранить</button>',
    onMount: () => setTimeout(() => { const el = $('#wtKg'); if (el) { el.focus(); el.select && el.select(); } }, 350)
  });
}

/* ---------- actions ---------- */
function patchProfileTargets() {
  const tg = S.targets;
  const grid = $('#profileTargets');
  if (grid) {
    const b = grid.querySelectorAll('b');
    if (b.length === 4) {
      b[0].textContent = tg.kcal;
      b[1].textContent = tg.protein;
      b[2].textContent = tg.fat;
      b[3].textContent = tg.carbs;
    }
  }
  const meta = $('#profileMeta');
  if (meta) {
    const rows = meta.querySelectorAll('.mini-row b');
    if (rows.length === 3) {
      rows[0].textContent = tg.bmr + ' ккал';
      rows[1].textContent = tg.tdee + ' ккал';
      rows[2].textContent = '+' + tg.surplus + ' ккал';
    }
  }
  const pw = $('#profileWeight');
  if (pw) pw.textContent = 'вес ' + r1(currentWeight()) + ' кг';
}

const ACTIONS = {
  tab(el) {
    S.ui.tab = el.dataset.tab;
    save();
    render();
  },
  prevDay() { S.ui.date = addDays(S.ui.date, -1); save(); render(); },
  nextDay() {
    if (S.ui.date === todayKey()) return;
    const nx = addDays(S.ui.date, 1);
    S.ui.date = nx > todayKey() ? todayKey() : nx;
    save(); render();
  },
  pickDay() {
    openSheet({
      title: 'Дата',
      sub: 'дневник за день',
      body: '<label class="field"><span>Выбери день</span><input id="dayPick" type="date" value="' + S.ui.date + '" max="' + todayKey() + '"></label>' +
            '<button class="btn ghost full" data-act="dayToday">Сегодня</button>',
      foot: '<button class="btn primary full" data-act="dayGo">Открыть</button>',
      onMount: () => setTimeout(() => { const el = $('#dayPick'); if (el && el.showPicker) { try { el.showPicker(); } catch (e) {} } }, 320)
    });
  },
  dayToday() { S.ui.date = todayKey(); save(); closeSheet(); render(); },
  dayGo() {
    const v = $('#dayPick').value;
    if (v) { S.ui.date = v > todayKey() ? todayKey() : v; save(); }
    closeSheet(); render();
  },
  addFood(el) { sheetAddFood(el.dataset.meal); },
  firstFood() { sheetAddFood('breakfast'); },
  editEntry(el) { sheetEntry(null, el.dataset.meal, el.dataset.id); },
  pickFood(el) { sheetEntry(el.dataset.food, sheetCtx ? sheetCtx.meal : 'snack', null); },
  newFood() { sheetNewFood(sheetCtx ? sheetCtx.meal : 'snack'); },
  quickFood(el) {
    const r = S.recent[Number(el.dataset.i)];
    if (!r) return;
    sheetEntry(r.id, 'snack', null);
  },
  saveEntry() {
    const gi = $('#entryGrams');
    const g = Math.max(1, num(gi.value));
    const name = ($('#entryName').value || '').trim() || 'Продукт';
    const b = sheetCtx.base;
    const data = { name: name, grams: g, kp: b.kcal, pp: b.p, fp: b.f, cp: b.c };
    const d = day(S.ui.date);
    if (sheetCtx.entryId) {
      MEALS.some(m => {
        const i = d.meals[m.key].findIndex(e => e.id === sheetCtx.entryId);
        if (i >= 0) { d.meals[m.key][i] = Object.assign(d.meals[m.key][i], data); return true; }
        return false;
      });
      toast('Изменено');
    } else {
      data.id = 'e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      d.meals[sheetCtx.meal].push(data);
      const food = S.foods.find(f => f.name === name);
      const rec = { id: food ? food.id : '', name: name };
      S.recent = [rec].concat(S.recent.filter(r => r.name !== name)).slice(0, 12);
      toast('Добавлено: ' + name);
    }
    save(); closeSheet(); render();
  },
  deleteEntry() {
    const d = day(S.ui.date);
    MEALS.forEach(m => { d.meals[m.key] = d.meals[m.key].filter(e => e.id !== sheetCtx.entryId); });
    save(); closeSheet(); render(); toast('Удалено');
  },
  saveNewFood() {
    const name = ($('#nfName').value || '').trim();
    if (!name) { toast('Введи название'); return; }
    let kcal = num($('#nfKcal').value), p = num($('#nfP').value), f = num($('#nfF').value), c = num($('#nfC').value);
    if (!kcal && (p || f || c)) kcal = Math.round(p * 4 + f * 9 + c * 4);
    if (!kcal) { toast('Укажи ккал или БЖУ'); return; }
    const food = { id: 'f' + Date.now().toString(36), name: name, kcal: kcal, p: p, f: f, c: c };
    S.foods.push(food);
    save();
    sheetCtx.foodId = food.id;
    const meal = sheetCtx.meal || 'snack';
    sheetEntry(food.id, meal, null);
    toast('Продукт сохранён');
  },
  resetFoods() {
    S.foods = FOOD_SEED.map(f => Object.assign({}, f));
    save(); render(); toast('База сброшена');
  },
  addWorkout() { sheetWorkout(null); },
  editWorkout(el) { sheetWorkout(el.dataset.id); },
  pickWType(el) {
    sheetCtx.type = el.dataset.type;
    document.querySelectorAll('#wTypes .chip').forEach(c => c.classList.toggle('active', c.dataset.type === el.dataset.type));
    const ty = workoutType(el.dataset.type);
    const inten = INTENSITY.find(i => i.key === sheetCtx.intensity) || INTENSITY[1];
    $('#wBurn').textContent = r0(ty.met * 3.5 * num($('#wKg').value) / 200 * num($('#wMin').value) * inten.mult) + ' ккал';
  },
  pickWInt(el) {
    sheetCtx.intensity = el.dataset.int;
    document.querySelectorAll('#wInt .chip').forEach(c => c.classList.toggle('active', c.dataset.int === el.dataset.int));
    const ty = workoutType(sheetCtx.type);
    const inten = INTENSITY.find(i => i.key === el.dataset.int) || INTENSITY[1];
    $('#wBurn').textContent = r0(ty.met * 3.5 * num($('#wKg').value) / 200 * num($('#wMin').value) * inten.mult) + ' ккал';
  },
  saveWorkout() {
    const ty = workoutType(sheetCtx.type);
    const inten = INTENSITY.find(i => i.key === sheetCtx.intensity) || INTENSITY[1];
    const minutes = Math.max(1, num($('#wMin').value));
    const kg = Math.max(20, num($('#wKg').value) || currentWeight());
    const burn = r0(ty.met * 3.5 * kg / 200 * minutes * inten.mult);
    const payload = {
      date: S.ui.date, type: sheetCtx.type, minutes: minutes, kg: r1(kg),
      intensity: inten.key, mult: inten.mult, met: ty.met, burn: burn,
      title: ($('#wTitle').value || '').trim(), note: ($('#wNote').value || '').trim()
    };
    if (sheetCtx.id) {
      const w = S.workouts.find(x => x.id === sheetCtx.id);
      if (w) {
        const oldDate = w.date;
        Object.assign(w, payload);
        w.date = oldDate;
      }
      toast('Изменено');
    } else {
      payload.id = 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
      S.workouts.push(payload);
      toast('Тренировка: +' + burn + ' ккал');
    }
    save(); closeSheet(); render();
  },
  deleteWorkout() {
    S.workouts = S.workouts.filter(x => x.id !== sheetCtx.id);
    save(); closeSheet(); render(); toast('Удалено');
  },
  addWeight() { sheetWeight(todayKey()); },
  editWeight(el) { sheetWeight(el.dataset.date); },
  saveWeight() {
    const kg = num($('#wtKg').value);
    const date = $('#wtDate').value || sheetCtx.date;
    const note = ($('#wtNote').value || '').trim();
    if (!kg || kg < 25 || kg > 300) { toast('Проверь вес'); return; }
    const ex = S.weights.find(w => w.date === date);
    if (ex) { ex.kg = r1(kg); ex.note = note; }
    else S.weights.push({ date: date, kg: r1(kg), note: note });
    S.weights.sort((a, b) => a.date.localeCompare(b.date));
    recalc();
    save(); closeSheet(); render(); toast('Вес: ' + r1(kg) + ' кг');
  },
  deleteWeight() {
    S.weights = S.weights.filter(w => w.date !== sheetCtx.date);
    recalc();
    save(); closeSheet(); render(); toast('Удалено');
  },
  setProfile(el) {
    const f = el.dataset.field;
    let v = el.value;
    if (['age', 'height', 'weightStart', 'weightGoal', 'proteinPerKg', 'fatPerKg'].includes(f)) v = num(v);
    S.profile[f] = v;
    recalc(); save();
    patchProfileTargets();
  },
  exportData() {
    const blob = new Blob([JSON.stringify({ v: 1, exported: new Date().toISOString(), data: S }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'kbju-mma-' + todayKey() + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    toast('Файл сохранён');
  },
  importData() {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'application/json,.json';
    inp.onchange = () => {
      const file = inp.files && inp.files[0];
      if (!file) return;
      const fr = new FileReader();
      fr.onload = () => {
        try {
          const obj = JSON.parse(String(fr.result));
          const data = obj && obj.data ? obj.data : obj;
          if (!data || data.v !== 1 || !data.profile) throw new Error('bad');
          S = data;
          load();
          save(); render(); toast('Импортировано');
        } catch (e) { toast('Неверный файл'); }
      };
      fr.readAsText(file);
    };
    inp.click();
  },
  wipeAll() {
    openSheet({
      title: 'Удалить всё?',
      sub: 'дневник, вес и тренировки будут стёрты',
      body: '<div class="hint">Это действие нельзя отменить. Выгрузи данные заранее, если они нужны.</div>',
      foot: '<button class="btn ghost" data-act="closeSheet">Отмена</button><button class="btn danger" data-act="wipeConfirm">Удалить</button>'
    });
  },
  wipeConfirm() {
    localStorage.removeItem(LS_KEY);
    load(); save(); closeSheet(); render(); toast('Данные удалены');
  },
  closeSheet() { closeSheet(); }
};

/* ---------- render & events ---------- */
function render() {
  recalc();
  document.querySelectorAll('#main>.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + S.ui.tab));
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === S.ui.tab));
  if (S.ui.tab === 'diary') renderDiary();
  else if (S.ui.tab === 'train') renderTrain();
  else if (S.ui.tab === 'body') renderBody();
  else if (S.ui.tab === 'progress') renderProgress();
  else if (S.ui.tab === 'profile') renderProfile();
  const m = $('#main');
  if (m) m.scrollTop = 0;
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  if (el.matches('input,select,textarea')) return;
  const fn = ACTIONS[el.dataset.act];
  if (!fn) return;
  e.preventDefault();
  fn(el);
});

document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset && el.dataset.input === 'foodSearch') renderFoodList(el.value);
});

document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset && el.dataset.act === 'setProfile') ACTIONS.setProfile(el);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSheet();
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

load();
render();
})();

