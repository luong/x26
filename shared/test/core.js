/* Shared policies for every quiz. No question data or subject-specific grading here. */
'use strict';
window.TestCore = Object.freeze({
 shuffle(items, copy=false) {
  const values=copy?[...items]:items;
  for(let i=values.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[values[i],values[j]]=[values[j],values[i]];}
  return values;
 },
 splitQuestionSets(questions, titles, seed, balanceTotals = false) {
  const sets = titles.map(title => ({title, questions: []}));
  // Stable membership allows each set to save its own progress.
  const entries = questions.map((question, index) => {
   const id = question.id ?? String(index);
   let hash = 2166136261;
   for (const char of seed + ':' + id) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
   return {question, id, hash: hash >>> 0};
  });
  let position = 0;
  for (const type of new Set(questions.map(question => question.type || 'mcq'))) {
   if (!balanceTotals) position = 0;
   entries.filter(({question}) => (question.type || 'mcq') === type)
    .sort((a, b) => a.hash - b.hash || a.id.localeCompare(b.id))
    .forEach(({question}) => sets[position++ % sets.length].questions.push(question));
  }
  return sets;
 },
 compare(a,b,difficulty,type) {
  const rank=id=>({mcq:0,truefalse:1,short:2,essay:3}[type?.(id)||'mcq']??0);
  return rank(a)-rank(b)||difficulty(a)-difficulty(b);
 },
 ordered(ids,difficulty,type) {return this.shuffle([...ids]).sort((a,b)=>this.compare(a,b,difficulty,type));},
 reorderProgress(ids,position,difficulty,type) {
  const order=[...ids].sort((a,b)=>this.compare(a,b,difficulty,type));
  const changed=order.some((id,i)=>id!==ids[i]);
  if(!changed)return {order,position,changed};
  const done=new Set(ids.slice(0,position));
  const next=order.findIndex(id=>!done.has(id));
  return {order,position:next<0?order.length:next,changed};
 },
 number(raw) {
  const text=String(raw).trim().replace(/,/g,'.').replace(/−/g,'-');
  if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\s*\/\s*[+-]?(?:\d+(?:\.\d*)?|\.\d+))?$/.test(text))return NaN;
  const [a,b]=text.split('/').map(Number);return b===undefined?a:b===0?NaN:a/b;
 },
 shortAnswerNote:'Nếu kết quả là số thập phân, làm tròn đến 2 chữ số sau dấu phẩy.',
 resetMessage:'Làm lại bài test này? Tiến độ và kết quả đã lưu của bài này sẽ bị xóa.'
});

/* Same counter navigation for all renderers. Answer reveal never submits by itself. */
window.bindTestCounters = function({right,wrong,available,isCorrect,show,advance,previous}) {
 right.addEventListener('click',()=>{
  if(!available())return;
  if(isCorrect())advance();else show();
 });
 wrong.addEventListener('click',previous);
};
