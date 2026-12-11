/* ═══════════════════════════════════════
   REGISTRY — all categories + sections
   Each category: { name, desc, icon, bg, fg, gen() }
   gen() returns a task object; complex tasks set task.type
═══════════════════════════════════════ */

const SECTIONS = [
  { label: 'Гибкость',                   cats: ['bihem_hand','stroop','recall_prev'] },
  { label: 'Внимание',                   cats: ['schulte5','focus','grid_search','diff','decode','arrow_words'] },
  { label: 'Память',                      cats: ['grid_memory', 'memory', 'snowball'] },
  { label: 'Речь и словесное внимание',   cats: ['tongue','anagram','text_recall'] },
  { label: 'Математика',                  cats: ['oral_math','sequence'] },
  { label: 'Последовательности',          cats: ['matrix_logic','pattern','bongard'] }, 
  { label: 'Мышление и логика',           cats: ['analogy','speech_odd','logic_grid','logic_grid(2)'] },
];

/* CATS is populated by each category file */
const CATS = {};
