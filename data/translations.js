export const TRANSLATIONS = {
  tr: {
    nav_groups: {
      js_ts_syntax: 'JS / TS Syntax',
      data_structures: 'Veri Yapıları',
      core_algorithms: 'Core Algoritmalar',
      advanced: 'İleri Seviye',
      reference: 'Referans',
    },
    ui: {
      subtitle: 'JS methods + patterns + pratik sorular — hakan edition',
      solved: 'solved',
      methods: 'metodlar',
      pattern_example: 'pattern örneği',
      practice_question: 'pratik soru',
      show_solution: 'çözümü göster',
      hide_solution: 'çözümü gizle',
      solved_btn: 'çözdüm',
      solved_done: 'çözüldü',
      hint: 'hint',
      click_to_expand: 'click to expand',
      footer: '← → ok tuşları ile topic değiştir &nbsp;·&nbsp; kartlara tıkla snippet\'leri gör',
      theme_toggle: 'Tema değiştir',
      lang_toggle: 'Dil değiştir',
    },
    tags: {
      most_common: 'en çok çıkan',
      intermediate: 'orta seviye',
      advanced: 'ileri',
    },
  },
  en: {
    nav_groups: {
      js_ts_syntax: 'JS / TS Syntax',
      data_structures: 'Data Structures',
      core_algorithms: 'Core Algorithms',
      advanced: 'Advanced',
      reference: 'Reference',
    },
    ui: {
      subtitle: 'JS methods + patterns + practice questions — hakan edition',
      solved: 'solved',
      methods: 'methods',
      pattern_example: 'pattern example',
      practice_question: 'practice question',
      show_solution: 'show solution',
      hide_solution: 'hide solution',
      solved_btn: 'solved it',
      solved_done: 'solved',
      hint: 'hint',
      click_to_expand: 'click to expand',
      footer: '← → arrow keys to change topic &nbsp;·&nbsp; click cards to see snippets',
      theme_toggle: 'Toggle theme',
      lang_toggle: 'Toggle language',
    },
    tags: {
      most_common: 'most common',
      intermediate: 'intermediate',
      advanced: 'advanced',
    },
  }
};

export const NAV_GROUP_KEYS = [
  { key: 'js_ts_syntax', topics: ['jssyntax', 'functions', 'classes', 'objectmethods', 'iterators', 'datejson', 'regex', 'math', 'typescript'] },
  { key: 'data_structures', topics: ['array', 'string', 'hashmap', 'stack', 'linkedlist'] },
  { key: 'core_algorithms', topics: ['twopointers', 'slidingwindow', 'binarysearch', 'prefixsum', 'backtracking'] },
  { key: 'advanced', topics: ['tree', 'heap', 'trie', 'dp', 'greedy', 'lrucache'] },
  { key: 'reference', topics: ['complexity', 'patterns'] },
];
