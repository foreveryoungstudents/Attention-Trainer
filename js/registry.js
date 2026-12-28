/* ═══════════════════════════════════════
   REGISTRY — all categories + sections
   Each category: { name, desc, icon, bg, fg, gen() }
   gen() returns a task object; complex tasks set task.type
═══════════════════════════════════════ */

const SECTIONS = [
  { label: 'Гибкость',                   cats: ['bihem_hand','stroop','recall_prev'] },
  { label: 'Внимание',                   cats: ['schulte5', 'focus', 'decode', 'quote_grid', 'arrow_words', 'archaeologist'] },
  { label: 'Память',                      cats: ['grid_memory', 'memory', 'snowball', 'face_recall', 'grid_search', 'diff'] },
  { label: 'Речь и словесное внимание',   cats: ['tongue', 'anagram', 'text_recall'] },
  { label: 'Математика',                  cats: ['oral_math','sequence','math_crossword'] },
  { label: 'Последовательности',          cats: ['matrix_logic','pattern','bongard'] }, 
  { label: 'Мышление и логика',           cats: ['analogy','speech_odd','logic_grid','logic_grid_kitchen','dinner','tour'] },
];

/* CATS is populated by each category file */
const CATS = {};
