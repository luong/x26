'use strict';

window.HtmlQuiz = (() => {
  const questions = window.HTML_THPT_2026;
  const titles = Array.from({length: Math.ceil(questions.length / 35)}, (_, index) => 'THPT-' + (index + 1));
  const topics = TestCore.splitQuestionSets(questions, titles, 'html-thpt', true);
  // The PDF footer cleanup changes display text while keeping each answer index.
  const previousSignatures = ["4129661291","3422715674","857972256","23877891","2183035766","1374505777","2025487876","2808311961","1815379754"];
  topics.forEach((topic, index) => topic.previousSignature = previousSignatures[index]);
  const practice = mountBookQuiz({
    host: document.getElementById('quiz'),
    topics,
    showOptionLetters: false,
    difficulty: topics.map(topic => topic.questions.map(question => question.difficulty))
  });
  const select = document.getElementById('html-quiz-topic');
  for (const title of titles) select.add(new Option(title, title));
  const selectionKey = 'html-quiz-topic:' + location.pathname.replace(/index\.html$/, '');
  try {
    const saved = localStorage.getItem(selectionKey);
    if (titles.includes(saved)) select.value = saved;
  } catch {}
  select.addEventListener('change', () => {
    practice.open(select.value);
    try { localStorage.setItem(selectionKey, select.value); } catch {}
  });
  return {open: () => practice.open(select.value), close: practice.close};
})();
