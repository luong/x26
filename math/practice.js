'use strict';

const mathQuizDirectory = location.pathname.replace(/index\.html$/, '');
window.MathLandingPractice = mountBookQuiz({
  host: document.getElementById('quiz'),
  topics: window.MATH_PRACTICE_TOPICS,
  difficulty: window.MATH_PRACTICE_DIFFICULTY,
  earlierKeys: [
    mathQuizDirectory + 'landing.html',
    mathQuizDirectory + 'index.html',
    '/math/11/',
    '/math/11/index.html'
  ].map(path => 'quiz-progress-v2:' + path)
});
