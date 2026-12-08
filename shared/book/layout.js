'use strict';

window.BookLayout = (() => {
  const sidebar = document.getElementById('sidebar');
  const menu = document.getElementById('menu');
  const mobile = matchMedia('(max-width: 720px)');

  function setMenu(open) {
    sidebar.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  }

  menu.addEventListener('click', () => setMenu(!sidebar.classList.contains('open')));

  for (const input of document.querySelectorAll('.topbar input[type="search"]')) {
    const wrapper = document.createElement('span');
    wrapper.className = 'book-search';
    const clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'book-search-clear';
    clear.textContent = '×';
    clear.setAttribute('aria-label', 'Xóa nội dung tìm kiếm');
    clear.title = 'Xóa nội dung tìm kiếm';
    clear.addEventListener('click', () => {
      input.value = '';
      input.focus();
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    input.before(wrapper);
    wrapper.append(input, clear);
  }

  const normalizeSearch = text => text.toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

  function indexHeadings(root, prefix) {
    return [...root.querySelectorAll('h2, h3, h4, [data-book-title]')].flatMap((heading, index) => {
      const title = (heading.dataset.bookTitle ?? heading.textContent).trim();
      if (!title || heading.matches('.chapter-heading') || heading.closest('details, [role="dialog"]')
          || (heading.hidden && !heading.matches('.subsection > h3'))
          || /^(?:vi du|vd *\d*|cau \d+|bai tap|cach \d+)(?: |$)/.test(normalizeSearch(title))
          || /^bài\s+\d+\s*:/iu.test(title)
          || title.length > 120) return [];
      heading.id ||= prefix + '--muc-' + (index + 1);
      heading.dataset.bookAnchor = '';
      return [{ id: heading.id, title }];
    });
  }

  function scrollToHeading(id) {
    requestAnimationFrame(() => {
      const heading = document.getElementById(id);
      if (heading?.getClientRects().length) heading.scrollIntoView({behavior: 'instant'});
      else window.scrollTo({top: 0, behavior: 'instant'});
    });
  }

  function mountSearch(entries, open, isPreferred = () => false) {
    const input = document.querySelector('.topbar input[type="search"]');
    const results = document.createElement('nav');
    results.id = 'book-search-results';
    results.setAttribute('aria-label', 'Kết quả tìm kiếm');
    const status = document.createElement('p');
    status.className = 'book-search-status';
    status.setAttribute('role', 'status');
    sidebar.append(results, status);
    const indexed = entries.map(entry => ({
      ...entry,
      label: normalizeSearch(entry.title),
      searchable: normalizeSearch([entry.title, entry.context, entry.keywords].filter(Boolean).join(' '))
    }));
    const byId = new Map(indexed.map(entry => [entry.id, entry]));

    function render() {
      const query = normalizeSearch(input.value);
      results.replaceChildren();
      sidebar.classList.toggle('is-searching', Boolean(query));
      results.hidden = status.hidden = !query;
      input.setAttribute('aria-controls', results.id);
      if (!query) return;
      const words = query.split(' ');
      const rank = entry => entry.label === query ? 0 : entry.label.includes(query) ? 1 : 2;
      const matchingEntries = indexed.filter(entry => words.every(word => entry.searchable.includes(word))
        && (!entry.subheading || words.some(word => entry.label.includes(word))));
      const uniqueEntries = new Map();
      for (const entry of matchingEntries) {
        const key = entry.searchKey ?? entry.id;
        const previous = uniqueEntries.get(key);
        if (!previous || (isPreferred(entry) && !isPreferred(previous))) uniqueEntries.set(key, entry);
      }
      const matches = [...uniqueEntries.values()].sort((a, b) => rank(a) - rank(b));
      status.textContent = matches.length ? `${matches.length} kết quả` : 'Không tìm thấy mục phù hợp.';
      for (const {id, title, context} of matches) {
        const link = document.createElement('a');
        link.href = '#' + id;
        link.textContent = title;
        if (context) {
          const parent = document.createElement('small');
          parent.textContent = context;
          link.append(parent);
        }
        results.append(link);
      }
    }

    results.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      input.value = '';
      render();
      open(byId.get(link.hash.slice(1)));
      setMenu(false);
    });
    input.addEventListener('input', () => {
      render();
      if (mobile.matches && input.value.trim()) setMenu(true);
    });
    render();
    return render;
  }

  return Object.freeze({
    setMenu,
    indexHeadings,
    mountSearch,
    scrollToHeading,
    isMobile: () => mobile.matches
  });
})();
