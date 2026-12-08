'use strict';

window.ITBook = (() => {
  const grade = document.getElementById('grade');
  const search = document.getElementById('search');
  const lists = [...document.querySelectorAll('.it-topics')].map(nav => ({
    nav,
    value: nav.id.split('-').pop(),
    links: [...nav.querySelectorAll('a')].map(link => ({link, id: link.hash.slice(1)}))
  }));
  const searchEntries = [];
  const destinations = new Map();
  for (const {value, links} of lists) {
    for (const {id, link} of links) {
      const chapter = document.getElementById(id);
      const title = link.textContent.trim();
      const context = 'Lớp ' + value;
      destinations.set(id, {id, value});
      searchEntries.push({id, title, context, keywords: chapter.querySelector('.chapter-heading').textContent});
      for (const heading of BookLayout.indexHeadings(chapter, id)) {
        destinations.set(heading.id, {id, value, headingId: heading.id});
        searchEntries.push({...heading, context: context + ' / ' + title, subheading: true});
      }
    }
  }
  const saved = new Map();
  for(const {value} of lists){
    try{saved.set(value,localStorage.getItem('it-topic-v1:'+value));}catch{}
  }
  const destination = () => destinations.get(location.hash.slice(1));
  function bookmarkedGrade(){
    return destination()?.value;
  }
  let currentId;
  function sync(){
    const list=lists.find(list=>list.value===grade.value);
    const id=destination()?.id;
    const selected=list.links.find(item=>item.id===id)
      ||list.links.find(item=>item.id===saved.get(grade.value))||list.links[0];
    currentId=selected.id;
    for(const {links} of lists){
      for(const {id,link} of links){
        const current=id===currentId;
        document.getElementById(id).hidden=!current;
        link.classList.toggle('active',current);
        if(current)link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      }
    }
    saved.set(grade.value,currentId);
    try{localStorage.setItem('it-topic-v1:'+grade.value,currentId);}catch{}
    for (const {nav, value} of lists) nav.hidden = value !== grade.value;
    const headingId = destination()?.headingId;
    if (headingId) BookLayout.scrollToHeading(headingId);
    return document.getElementById(currentId);
  }

  for(const {value,links} of lists){
    for(const {link} of links){
      link.addEventListener('click',event=>{
        if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
        event.preventDefault();
        if(location.hash!==link.hash)history.pushState(null,'',link.hash);
        grade.value=value;
        grade.dispatchEvent(new Event('change'));
        BookLayout.setMenu(false);
        window.scrollTo(0,0);
      });
    }
  }
  const refreshSearch = BookLayout.mountSearch(searchEntries, ({id}) => {
    const hash = '#' + id;
    if (location.hash !== hash) history.pushState(null, '', hash);
    grade.value = destinations.get(id).value;
    grade.dispatchEvent(new Event('change'));
    if (!destinations.get(id).headingId) window.scrollTo(0, 0);
  });
  grade.addEventListener('change', () => {
    search.value = '';
    refreshSearch();
  });
  return {bookmarkedGrade,sync};
})();
