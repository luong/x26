'use strict';

window.SqlQuiz = (() => {
  const questionIds = new Set([
    '2026-chinh-thuc-I-10', '2026-chinh-thuc-I-17',
    '2026-chinh-thuc-I-21', '2026-chinh-thuc-II-5',
    '2026-ha-noi-I-16', '2026-ha-noi-II-5',
    '2026-an-giang-I-16', '2026-an-giang-II-6',
    '2025-chinh-thuc-II-2', '2025-chinh-thuc-II-6',
    '2025-tham-khao-II-2', '2025-tham-khao-II-6'
  ]);
  const thptQuestions = window.TEST_DATA.exams.flatMap(exam =>
    exam.questions.filter(question => questionIds.has(question.id)).map(question => {
      const source = document.createElement('div');
      source.className = 'source';
      source.textContent = exam.title + ' · Câu ' + question.sourceNumber;
      const prompt = question.html.replace(/^(?:<p class="(?:answer-help|hint)">[^<]*<\/p>)+/, '');
      const optionsHtml = question.optionsHtml ?? question.options?.map(option => {
        const span = document.createElement('span');
        span.textContent = option;
        return span.innerHTML;
      });
      return {...question, html: source.outerHTML + prompt, optionsHtml};
    })
  );

  const questions = [...thptQuestions, ...window.SQL_THPT_2026];
  const topics = SqlQuizSets.build(questions);
  topics.push({
    title: 'THPT-#',
    orderGroup: question => Number(question.id.slice(0, 4)),
    questions: questions.filter(question =>
      /^(?:2025|2026)-chinh-thuc-/.test(question.id) ||
      /^2026-bo-gd-dt-de-chinh-thuc-/.test(question.id)
    ).sort((a, b) => Number(a.id.slice(0, 4)) - Number(b.id.slice(0, 4)))
  });
  const practice = mountBookQuiz({
    host: document.getElementById('quiz'),
    showOptionLetters: false,
    topics,
    questionHtml: question => question.html.replace(' · Câu ' + question.sourceNumber + '</div>', '</div>'),
    difficulty: topics.map(topic => topic.questions.map(question => question.difficulty))
  });
  const select = document.getElementById('sql-quiz-exam');
  for (const {title} of topics) select.add(new Option(title, title));
  const selectionKey = 'sql-quiz-exam:' + location.pathname.replace(/index\.html$/, '');
  try {
    const saved = localStorage.getItem(selectionKey);
    if (topics.some(topic => topic.title === saved)) select.value = saved;
  } catch {}
  select.addEventListener('change', () => {
    practice.open(select.value);
    try { localStorage.setItem(selectionKey, select.value); } catch {}
  });

  return {
    open: () => practice.open(select.value),
    close: practice.close
  };
})();
