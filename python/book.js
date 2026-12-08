const chapters = [...document.querySelectorAll('.chapter')];
const links = [...document.querySelectorAll('nav a[data-chapter]')];
const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
let currentId;
let currentSectionId;
function showChapter(id, scroll = false) {
  const target = document.getElementById(id);
  const current = chapters.find(chapter => chapter.id === id) || target?.closest('.chapter') || chapters[0];
  currentId = current.id;
  chapters.forEach(chapter => { chapter.hidden = chapter !== current; });
  links.forEach(link => link.classList.toggle('active', link.hash === `#${currentId}`));
  document.querySelectorAll('.submenu').forEach(submenu => {
    const parent = links.find(link => link.getAttribute('aria-controls') === submenu.id);
    const expanded = parent?.hash === `#${currentId}`;
    submenu.hidden = !expanded;
    parent?.setAttribute('aria-expanded', String(expanded));
  });
  const subsections = [...current.querySelectorAll('.subsection')];
  const selected = target?.closest('.subsection') || subsections[0];
  subsections.forEach(section => { section.hidden = section !== selected; });
  const sectionHeading = selected?.querySelector('h3[id]');
  currentSectionId = sectionHeading?.id || currentId;
  if (sectionHeading) {
    const chapterLink = links.find(link => link.hash === `#${currentId}`);
    current.querySelector('.chapter-heading').textContent =
      `${chapterLink.textContent.trim()} / ${sectionHeading.textContent.trim()}`;
  }
  document.querySelectorAll('.submenu a').forEach(link => link.classList.toggle('active', link.hash === `#${currentSectionId}`));
  save('python-book-chapter', target?.hasAttribute('data-book-anchor') ? target.id : currentSectionId);
  BookLayout.setMenu(false);
  if (target?.hasAttribute('data-book-anchor')) BookLayout.scrollToHeading(target.id);
  else if (scroll) window.scrollTo({top: 0, behavior: 'instant'});
}
const last = read('python-book-chapter');
const initialId = location.hash.slice(1) || last;
document.querySelectorAll('nav a').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  showChapter(link.hash.slice(1), true);
}));
addEventListener('hashchange', () => showChapter(location.hash.slice(1), true));
const searchEntries = chapters.flatMap((chapter, index) => {
  const title = links[index].textContent.trim();
  return [{id: chapter.id, title}, ...BookLayout.indexHeadings(chapter, chapter.id)
    .map(heading => ({...heading, context: title, subheading: true}))];
});
BookLayout.mountSearch(searchEntries, ({id}) => {
  const hash = '#' + id;
  if (location.hash !== hash) history.pushState(null, '', hash);
  showChapter(id, true);
});
document.querySelectorAll('.copy').forEach(button => button.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(button.parentElement.querySelector('code').textContent);
    button.textContent = 'Đã sao chép';
  } catch { button.textContent = 'Hãy chọn mã để chép'; }
  setTimeout(() => { button.textContent = 'Sao chép'; }, 1800);
}));
showChapter(initialId);
