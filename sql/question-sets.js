'use strict';

window.SqlQuizSets = (() => {
  // General concepts only: no particular schema, sample data or SQL problem.
  const theoryIds = new Set([
    '2026-chinh-thuc-I-17',
    '2026-chinh-thuc-I-21',
    '2026-an-giang-I-16',
    '2026-bo-gd-dt-de-chinh-thuc-ma-0526-I-20',
    '2026-bo-gd-dt-de-chinh-thuc-ma-0526-I-21',
    '2026-so-gd-dt-ca-mau-lan-1-I-03',
    '2026-so-gd-dt-ha-tinh-I-22',
    '2026-so-gd-dt-ha-tinh-I-23',
    '2026-so-gd-dt-quang-tri-ma-0501-I-05',
    '2026-so-gd-dt-quang-tri-ma-0501-I-13',
    '2026-cum-chuyen-mon-so-8-ca-mau-ma-0801-I-02',
    '2026-cum-chuyen-mon-so-8-ca-mau-ma-0801-I-04',
    '2026-cum-chuyen-mon-so-8-ca-mau-ma-0801-I-14',
    '2026-cum-chuyen-mon-so-8-ca-mau-ma-0801-I-15',
    '2026-cum-chuyen-mon-so-8-ca-mau-ma-0801-I-18'
  ]);
  const isTheory = question => theoryIds.has(question.id);
  const hash = id => {
    let value = 2166136261;
    for (const char of 'sql-thpt-20:' + id) value = Math.imul(value ^ char.charCodeAt(0), 16777619);
    return value >>> 0;
  };
  const stable = questions => [...questions].sort((a, b) => hash(a.id) - hash(b.id) || a.id.localeCompare(b.id));

  function build(questions) {
    const size = 20;
    const count = Math.ceil(questions.length / size);
    if (!count) return [];
    const sets = Array.from({length: count}, (_, index) => ({title: 'THPT-' + (index + 1), questions: []}));
    const capacities = sets.map((_, index) => Math.min(size, questions.length - index * size));
    // Spread theory evenly by count, including the shorter final set.
    for (const question of stable(questions.filter(isTheory))) {
      const available = sets.map((set, index) => ({set, index}))
        .filter(({set, index}) => set.questions.length < capacities[index]);
      available.sort((a, b) => a.set.questions.length - b.set.questions.length || a.index - b.index);
      available[0].set.questions.push(question);
    }
    // Keep question types spread while respecting the 20-question capacity.
    for (const type of new Set(questions.map(question => question.type || 'mcq'))) {
      for (const question of stable(questions.filter(question => !isTheory(question) && (question.type || 'mcq') === type))) {
        const available = sets.map((set, index) => ({set, index,
          typeCount: set.questions.filter(item => (item.type || 'mcq') === type).length}))
          .filter(({set, index}) => set.questions.length < capacities[index]);
        available.sort((a, b) => a.typeCount - b.typeCount || a.set.questions.length - b.set.questions.length || a.index - b.index);
        available[0].set.questions.push(question);
      }
    }
    return sets;
  }
  return Object.freeze({build, isTheory});
})();
