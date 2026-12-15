'use strict';

(() => {
  const topics = [...document.querySelectorAll('#sql-topics a')].map(link => {
    const heading = document.getElementById(link.hash.slice(1));
    const submenu = document.getElementById(link.getAttribute('aria-controls'));
    return { link, heading, section: heading.closest('.chapter'), submenu };
  });
  const parents = topics.filter(topic => topic.submenu);

  function showTopic() {
    const target = document.getElementById(location.hash.slice(1));
    const active = topics.find(topic => topic.heading === target)
      ?? topics.find(topic => topic.section.contains(target))
      ?? topics[0];
    for (const { link, section, submenu } of parents) {
      const open = target !== null && active.section === section;
      submenu.hidden = !open;
      link.setAttribute('aria-expanded', String(open));
    }
    for (const { link, section } of topics) {
      const selected = link === active.link;
      section.hidden = section !== active.section;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    if (active.section.id === 'sql-quiz-chapter') SqlQuiz.open();
    else SqlQuiz.close();
  }

  const menuIds = new Set(topics.map(({heading}) => heading.id));
  const searchEntries = topics.flatMap(({link, heading, section}) => {
    const context = section.querySelector('.chapter-heading').textContent.trim();
    const entry = {id: heading.id, title: link.textContent.trim()};
    if (heading.id === 'sql-quiz') return [entry];
    if (link.closest('.submenu')) return [{...entry, context, subheading: true}];
    return [entry, ...BookLayout.indexHeadings(section, heading.id)
      .filter(child => !menuIds.has(child.id))
      .map(child => ({...child, context, subheading: true}))];
  });
  BookLayout.mountSearch(searchEntries, ({id}) => {
    const hash = '#' + id;
    if (location.hash !== hash) history.pushState(null, '', hash);
    restore();
    if (!document.getElementById(id).hasAttribute('data-book-anchor')) window.scrollTo(0, 0);
  });

  function restore() {
    showTopic();
    const heading = document.getElementById(location.hash.slice(1));
    if (heading?.hasAttribute('data-book-anchor')) BookLayout.scrollToHeading(heading.id);
  }

  for (const { link, heading, submenu } of topics) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      showTopic();
      if (!submenu) BookLayout.setMenu(false);
      if (link.closest('.submenu')) heading.scrollIntoView();
      else window.scrollTo(0, 0);
    });
  }

  window.addEventListener('hashchange', restore);
  restore();
})();
