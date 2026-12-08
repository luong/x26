'use strict';

FullPageTest.mount({
  root: '#fullTest',
  title: 'Tiếng Anh · Đề thi THCS',
  selectorLabel: 'Đề thi',
  questionLabel: 'Câu',
  lang: 'en',
  storagePrefix: 'english-thcs-full-exams-v1:',
  exams: window.ENGLISH_THCS_EXAMS,
  answerKeys: window.ENGLISH_THCS_ANSWER_KEYS,
  trueLabel: 'True',
  falseLabel: 'False',
  shortPlaceholder: 'Nhập câu trả lời',
  normalizeTextAnswer: text => text.trim().toLowerCase().replace(/[’‘]/g, "'")
    .replace(/[.!?]+$/, '').replace(/\s+/g, ' ').replace(/\s*,\s*/g, ' ').trim()
});
