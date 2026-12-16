'use strict';

const grade = document.getElementById('grade');
const topics = document.getElementById('topics');
const search = document.getElementById('search');
const lesson = document.getElementById('lesson');
const title = document.getElementById('lesson-title');
const practiceLink = document.getElementById('practice-link');
const body = document.getElementById('lesson-body');
const status = document.getElementById('status');

const gradeKey = 'math-landing-grade-v1';
const lessonKey = value => 'math-landing-lesson-v1:' + value;
function read(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function save(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}

function init() {
  const {grades: records, dialogs} = window.MATH_LANDING_CONTENT;
  const grades = new Map(records);
  const lessonGrades = new Map();
  const lessonTemplates = new Map();
  const destinations = new Map();
  const searchEntries = [];
  for (const [value, record] of grades) {
    grade.add(new Option(record.label, value));
    for (const item of record.lessons) {
      lessonGrades.set(item.id, value);
      const template = document.createElement('template');
      template.innerHTML = item.html;
      lessonTemplates.set(item.id, template);
      const searchKey = item.searchAliasOf ?? item.id;
      searchEntries.push({id: item.id, title: item.title, context: record.label, keywords: item.menuGroup ?? item.group, searchKey, grade: value});
      destinations.set(item.id, {lessonId: item.id});
      for (const [index, {id, title}] of BookLayout.indexHeadings(template.content, item.id).entries()) {
        const hash = item.id + '/' + id;
        searchEntries.push({id: hash, title, context: record.label + ' / ' + item.title, subheading: true, searchKey: searchKey + "/" + index, grade: value});
        destinations.set(hash, {lessonId: item.id, headingId: id});
      }
    }
  }
  const dialogTemplate = document.createElement('template');
  dialogTemplate.innerHTML = dialogs.join('');
  document.body.append(dialogTemplate.content);
  grade.disabled = false;
  let current;
  let currentSubtopic;
  let practicing = false;

  function showTheory() {
    MathLandingPractice.close();
    practicing = false;
    body.hidden = false;
    practiceLink.textContent = 'Làm bài';
  }

  function renderTopics() {
    topics.replaceChildren();
    const records = [grades.get(grade.value)];
    const groups = new Map();
    const menuGroups = new Map();
    for (const record of records) {
      for (const item of record.lessons) {
        const key = item.group || '';
        if (!groups.has(key)) {
          const list = document.createElement('div');
          if (key) {
            const heading = document.createElement('p');
            heading.className = 'topic-group';
            heading.textContent = key;
            list.append(heading);
          }
          groups.set(key, list);
          topics.append(list);
        }
        const link = document.createElement('a');
        link.href = '#' + item.id;
        link.textContent = item.title;
        if (item === current) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'location');
        }
        let group = groups.get(key);
        if (item.menuGroup) {
          if (!menuGroups.has(item.menuGroup)) {
            const parent = document.createElement('a');
            parent.href = '#' + item.id;
            parent.textContent = item.menuGroup;
            const expanded = current?.menuGroup === item.menuGroup;
            parent.classList.toggle('active', expanded);
            const submenu = document.createElement('div');
            submenu.className = 'submenu';
            submenu.hidden = !expanded;
            group.append(parent, submenu);
            menuGroups.set(item.menuGroup, submenu);
          }
          group = menuGroups.get(item.menuGroup);
        }
        group.append(link);
        if (item === current && item.subtopics?.length) {
          const submenu = document.createElement('div');
          submenu.className = 'submenu';
          for (const subtopic of item.subtopics) {
            const child = document.createElement('a');
            child.href = '#' + item.id + '/' + subtopic.id;
            child.textContent = subtopic.title;
            if (currentSubtopic?.id === subtopic.id) {
              child.classList.add('active');
              child.setAttribute('aria-current', 'location');
            }
            submenu.append(child);
          }
          group.append(submenu);
        }
      }
    }
    if (!groups.size) {
      const note = document.createElement('p');
      note.className = 'topic-group';
      note.textContent = 'Chưa có chủ đề.';
      topics.append(note);
    }
  }

  function show(id, updateHash = false) {
    showTheory();
    const entries = grades.get(grade.value).lessons;
    const destination = destinations.get(id);
    current = entries.find(item => item.id === (destination?.lessonId ?? id)) || entries[0];
    currentSubtopic = undefined;
    save(gradeKey, grade.value);
    lesson.hidden = !current;
    status.hidden = !!current;
    if (current) {
      const content = lessonTemplates.get(current.id).content.cloneNode(true);
      if (current.subtopics?.length) {
        const heading = content.getElementById(destination?.headingId);
        const sectionId = heading?.closest('.basic-section')?.querySelector('h2')?.id;
        currentSubtopic = current.subtopics.find(item => item.id === sectionId) ?? current.subtopics[0];
        const section = content.getElementById(currentSubtopic.id).closest('.basic-section');
        section.querySelector('h2').remove();
        body.replaceChildren(section);
      } else {
        body.replaceChildren(content);
      }
      title.textContent = currentSubtopic?.title ?? current.title;
      practiceLink.hidden = !current.practice;
      save(lessonKey(grade.value), currentSubtopic ? current.id + '/' + currentSubtopic.id : current.id);
    } else {
      body.replaceChildren();
      status.textContent = 'Chưa có nội dung cho khối này.';
    }
    if (updateHash) {
      const hash = current ? '#' + current.id + (id !== current.id && currentSubtopic ? '/' + currentSubtopic.id : '') : '';
      if (location.hash !== hash) history.pushState(null, '', location.pathname + location.search + hash);
    }
    renderTopics();
  }

  function restore() {
    const destination = destinations.get(location.hash.slice(1));
    const saved = read(gradeKey);
    grade.value = lessonGrades.get(destination?.lessonId) || (grades.has(saved) ? saved : '11');
    show(destination ? location.hash.slice(1) : read(lessonKey(grade.value)));
    if (destination?.headingId && destination.headingId !== currentSubtopic?.id) {
      BookLayout.scrollToHeading(destination.headingId);
    } else if (currentSubtopic) {
      window.scrollTo(0, 0);
    }
  }

  const refreshSearch = BookLayout.mountSearch(searchEntries, ({id}) => {
    const hash = '#' + id;
    if (location.hash !== hash) history.pushState(null, '', hash);
    restore();
    if (!destinations.get(id).headingId) window.scrollTo(0, 0);
  }, entry => entry.grade === grade.value);

  practiceLink.addEventListener('click', () => {
    if (practicing) {
      showTheory();
    } else if (current?.practice && MathLandingPractice.open(current.title)) {
      practicing = true;
      body.hidden = true;
      practiceLink.textContent = 'Lý thuyết';
    }
    window.scrollTo(0, 0);
  });
  grade.addEventListener('change', () => {
    search.value = '';
    refreshSearch();
    show(read(lessonKey(grade.value)), true);
    window.scrollTo(0, 0);
  });
  topics.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const id = link.hash.slice(1);
    const destination = destinations.get(id);
    if (!destination) return;
    if (destination.headingId) {
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      restore();
      BookLayout.setMenu(false);
      return;
    }
    grade.value = lessonGrades.get(destination.lessonId);
    show(destination.lessonId, true);
    BookLayout.setMenu(false);
    window.scrollTo(0, 0);
  });
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-theory-dialog]');
    if (trigger) document.getElementById(trigger.dataset.theoryDialog)?.showModal();
    if (event.target instanceof HTMLDialogElement) {
      const bounds = event.target.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) event.target.close();
    }
  });
  window.addEventListener('hashchange', restore);
  restore();
}

if (window.MATH_LANDING_CONTENT) init();
else status.textContent = 'Không tải được nội dung Toán. Hãy tải lại trang.';

let formulaFrame;
function scheduleFormulaFit() {
  if (formulaFrame) return;
  formulaFrame = requestAnimationFrame(() => {
    formulaFrame = null;
    const formulas = [...document.querySelectorAll('#content math, dialog[open] math')];
    const visible = formulas.filter(formula => formula.getClientRects().length);
    for (const formula of visible) {
      if (!formula.parentElement.classList.contains('formula-wrap')) {
        const wrapper = document.createElement('span');
        wrapper.className = 'formula-wrap';
        formula.before(wrapper);
        wrapper.append(formula);
      }
      formula.style.removeProperty('zoom');
    }
    const fits = visible.map(formula => {
      const available = formula.parentElement.getBoundingClientRect().width;
      const natural = formula.getBoundingClientRect().width;
      return natural > available && available > 0 ? (available - 1) / natural : 1;
    });
    visible.forEach((formula, i) => {
      if (fits[i] < 1) formula.style.zoom = fits[i];
    });
  });
}
new MutationObserver(scheduleFormulaFit).observe(document.body, {
  childList:true, subtree:true, attributes:true, attributeFilter:['hidden','open']
});
new ResizeObserver(scheduleFormulaFit).observe(document.getElementById('content'));
window.addEventListener('resize', scheduleFormulaFit);
scheduleFormulaFit();
