'use strict';

FullPageTest.mount({
  root: '#fullTest',
  title: 'Toán · Đề thi THCS',
  selectorLabel: 'Đề thi',
  questionLabel: 'Câu',
  lang: 'vi',
  storagePrefix: 'math-thcs-full-exams-v1:',
  exams: window.MATH_THCS_EXAMS,
  answerKeys: {}
});
