'use strict';
(() => {
  const chapters = [...document.querySelectorAll('.chapter')];
  const links = [...document.querySelectorAll('#html-topics a')];
  const parents = links.filter(link => link.hasAttribute('aria-controls'));
  const resultFitters = [];
  const editorFitters = [];
  const storageKey = 'html-book-lesson';
  const read = () => { try { return localStorage.getItem(storageKey); } catch { return null; } };
  const save = id => { try { localStorage.setItem(storageKey, id); } catch {} };

  function show(id, scroll = false) {
    const target = document.getElementById(id);
    const chapter = target?.closest('.chapter') || chapters[0];
    const activeId = chapter.contains(target) ? target.id : chapter.id;
    chapters.forEach(item => { item.hidden = item !== chapter; });
    if (chapter.id === "html-quiz") HtmlQuiz.open();
    else HtmlQuiz.close();
    parents.forEach(link => {
      const expanded = link.hash === '#' + chapter.id;
      link.setAttribute('aria-expanded', String(expanded));
      document.getElementById(link.getAttribute('aria-controls')).hidden = !expanded;
    });
    links.forEach(link => {
      const active = link.hash === '#' + activeId;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    requestAnimationFrame(() => {
      editorFitters.forEach(fit => fit());
      resultFitters.forEach(fit => fit());
    });
    save(activeId);
    BookLayout.setMenu(false);
    if (target?.hasAttribute('data-book-anchor')) BookLayout.scrollToHeading(target.id);
    else if (scroll) window.scrollTo({top: 0, behavior: 'instant'});
  }
  function navigate(id) {
    const hash = '#' + id;
    if (location.hash !== hash) history.pushState(null, '', hash);
    show(id, true);
  }
  document.querySelectorAll('#html-topics').forEach(nav => {
    nav.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate(link.hash.slice(1));
    });
  });
  const entries = chapters.flatMap(chapter => {
    const title = chapter.querySelector('h2').textContent.trim();
    return [{id: chapter.id, title}, ...BookLayout.indexHeadings(chapter, chapter.id)
      .map(entry => ({...entry, context: title, subheading: true}))];
  });
  BookLayout.mountSearch(entries, ({id}) => navigate(id));
  addEventListener('hashchange', () => show(location.hash.slice(1), true));
  addEventListener('popstate', () => show(location.hash.slice(1), true));

  const copyFeedback = document.createElement('span');
  copyFeedback.className = 'copy-feedback';
  copyFeedback.setAttribute('role', 'status');
  copyFeedback.setAttribute('aria-live', 'polite');
  document.body.append(copyFeedback);

  async function copyCode(text) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Support local files and browsers where the Clipboard API is unavailable.
      const field = document.createElement('textarea');
      field.value = text;
      field.className = 'copy-fallback';
      field.setAttribute('aria-hidden', 'true');
      const focused = document.activeElement;
      document.body.append(field);
      try {
        field.select();
        if (!document.execCommand('copy')) throw new Error('Copy failed');
      } finally {
        field.remove();
        focused?.focus({preventScroll: true});
      }
    }
  }

  document.querySelectorAll('.html-sample-grid').forEach((grid, index) => {
    const sourceEditors = [...grid.querySelectorAll('.example')].map(example => {
      const pre = example.querySelector('pre');
      const language = example.dataset.language || 'html';
      const editor = document.createElement('textarea');
      editor.className = 'html-code-input';
      editor.value = pre.querySelector('code').textContent;
      editor.rows = Math.max(3, editor.value.split('\n').length);
      editor.spellcheck = false;
      editor.setAttribute('aria-label', 'Sửa code ' + language.toUpperCase() + ' ví dụ ' + (index + 1));
      editor.setAttribute('autocapitalize', 'off');
      editor.setAttribute('autocomplete', 'off');
      pre.before(editor);
      pre.hidden = true;
      let autoEditorHeight = '';
      function fitEditor(force = false) {
        if (!editor.getClientRects().length) return;
        if (!force && editor.style.height !== autoEditorHeight) return;
        editor.style.height = '0px';
        autoEditorHeight = Math.max(90, editor.scrollHeight) + 'px';
        editor.style.height = autoEditorHeight;
      }
      editorFitters.push(() => fitEditor());
      window.addEventListener('resize', () => fitEditor());
      if (window.ResizeObserver) {
        let lastWidth;
        new ResizeObserver(entries => {
          const width = entries[0].contentRect.width;
          if (width !== lastWidth) {
            lastWidth = width;
            fitEditor();
          }
        }).observe(editor);
      }
      document.fonts?.ready.then(() => fitEditor());
      return {editor, fitEditor, language, file: example.dataset.cssFile};
    });
    const htmlEditor = sourceEditors.find(entry => entry.language === 'html').editor;

    const result = grid.querySelector('.html-result-window');
    result.querySelector('iframe, .html-image-result, .html-first-result')?.remove();
    const frame = document.createElement('iframe');
    frame.title = 'Kết quả code HTML ví dụ ' + (index + 1);
    frame.setAttribute('sandbox', grid.closest('#bai-10')
      ? 'allow-same-origin allow-popups allow-popups-to-escape-sandbox' : 'allow-same-origin');
    const viewport = document.createElement('div');
    viewport.className = 'html-result-viewport';
    viewport.append(frame);
    result.append(viewport);
    let autoHeight = '';
    function setHeight(height) {
      autoHeight = Math.max(24, Math.round(height)) + 'px';
      viewport.style.height = autoHeight;
    }
    let observer;
    function fitResult() {
      const doc = frame.contentDocument;
      if (viewport.style.height !== autoHeight || !doc?.body || !frame.getClientRects().length) return;
      // Measure with the old viewport removed, so shorter content can shrink too.
      viewport.style.height = '0px';
      const style = frame.contentWindow.getComputedStyle(doc.body);
      const bottom = doc.body.getBoundingClientRect().bottom
        + (parseFloat(style.marginBottom) || 0);
      const height = Math.ceil(Math.max(doc.documentElement.scrollHeight,
        doc.body.scrollHeight, bottom));
      setHeight(height);
    }
    resultFitters.push(fitResult);
    window.addEventListener('resize', fitResult);
    frame.addEventListener('load', () => {
      observer?.disconnect();
      fitResult();
      frame.contentDocument?.fonts?.ready.then(fitResult);
      frame.contentDocument?.addEventListener('submit', event => event.preventDefault());
      frame.contentDocument?.addEventListener('click', event => {
        const link = event.target.closest('a[href^="#"]');
        if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const target = frame.contentDocument.getElementById(link.getAttribute('href').slice(1));
        if (target) {
          event.preventDefault();
          target.scrollIntoView({block: 'nearest'});
        }
      });
      frame.contentDocument?.querySelectorAll('img').forEach(img => {
        img.addEventListener('load', fitResult);
        img.addEventListener('error', fitResult);
      });
      frame.contentDocument?.querySelectorAll('audio, video').forEach(media => {
        media.addEventListener('loadedmetadata', fitResult);
        media.addEventListener('loadeddata', fitResult);
        media.addEventListener('error', fitResult);
      });
      if (window.ResizeObserver && frame.contentDocument?.body) {
        observer = new ResizeObserver(fitResult);
        observer.observe(frame.contentDocument.body);
      }
    });
    function render() {
      const doc = new DOMParser().parseFromString(htmlEditor.value, 'text/html');
      doc.querySelectorAll('base, meta[http-equiv]').forEach(node => node.remove());
      const base = doc.createElement('base');
      base.href = new URL(grid.dataset.previewBase || document.baseURI, document.baseURI).href;
      const charset = doc.createElement('meta');
      charset.setAttribute('charset', 'utf-8');
      const robots = doc.createElement('meta');
      robots.name = 'robots';
      robots.content = 'noindex';
      const policy = doc.createElement('meta');
      policy.httpEquiv = 'Content-Security-Policy';
      policy.content = "default-src 'none'; img-src data: blob: file: http: https:; media-src data: blob: file: http: https:; frame-src 'self' file: http: https:; style-src 'unsafe-inline'; form-action 'none'";
      // Inline the editable companion stylesheet in the isolated result document.
      const stylesheets = sourceEditors.filter(entry => entry.language === 'css');
      for (const entry of stylesheets) {
        if (grid.hasAttribute('data-css-inline')) {
          const style = doc.createElement('style');
          style.textContent = entry.editor.value;
          doc.head.append(style);
          continue;
        }
        const sheetURL = new URL(entry.file, base.href).href;
        doc.querySelectorAll('link[rel="stylesheet"][href]').forEach(link => {
          if (new URL(link.getAttribute('href'), base.href).href !== sheetURL) return;
          const style = doc.createElement('style');
          style.textContent = entry.editor.value;
          link.replaceWith(style);
        });
        doc.querySelectorAll('style').forEach(style => {
          style.textContent = style.textContent.replace(
            /@import\s+(?:url\(\s*)?(?:"([^"]+)"|'([^']+)'|([^\s;)]+))\s*\)?\s*;/g,
            (match, doubleQuoted, singleQuoted, bare) => {
              const href = doubleQuoted || singleQuoted || bare;
              return new URL(href, base.href).href === sheetURL ? entry.editor.value : match;
            });
        });
      }
      doc.head.prepend(charset, policy, robots, base);
      frame.srcdoc = '<!doctype html>' + doc.documentElement.outerHTML;
    }
    let refresh;
    sourceEditors.forEach(({editor, fitEditor}) => {
      editor.addEventListener('input', () => {
        fitEditor(true);
        clearTimeout(refresh);
        refresh = setTimeout(render, 120);
      });
    });
    render();
  });

  document.querySelectorAll('.html-editor-title').forEach(title => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-code';
    button.title = 'Sao chép code';
    button.setAttribute('aria-label', 'Sao chép code');
    button.innerHTML = '<svg class="copy-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg><svg class="copy-check" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';
    let reset;
    button.addEventListener('click', async () => {
      clearTimeout(reset);
      try {
        await copyCode(title.closest('.example').querySelector('.html-code-input').value);
        button.classList.add('copied');
        button.title = 'Đã sao chép';
        button.setAttribute('aria-label', 'Đã sao chép code');
        copyFeedback.textContent = 'Đã sao chép code.';
      } catch {
        button.classList.remove('copied');
        button.title = 'Chưa sao chép được';
        copyFeedback.textContent = 'Chưa sao chép được. Hãy chọn code và nhấn Ctrl+C hoặc Command+C.';
      }
      reset = setTimeout(() => {
        button.classList.remove('copied');
        button.title = 'Sao chép code';
        button.setAttribute('aria-label', 'Sao chép code');
        copyFeedback.textContent = '';
      }, 1800);
    });
    title.append(button);
  });

  show(location.hash.slice(1) || read());
})();
