/* Mode présentation bilingue : traduction française des textes connus. */
let bilingualActive = false;
const baseSetLang = setLang;
const bilingualDict = new Map();
function plain(s) { const e = document.createElement('div'); e.innerHTML = String(s); return e.textContent.trim().replace(/\s+/g,' '); }
function addPair(a, f) { if(typeof a !== 'string' || typeof f !== 'string') return; const ar = plain(a), fr = plain(f); if (ar && fr && ar !== fr && /[\u0600-\u06ff]/.test(ar) && !bilingualDict.has(ar)) bilingualDict.set(ar, fr); }
function pairs(obj) {
  if (!obj || typeof obj !== 'object') return;
  if(typeof obj.ar === 'string' && typeof obj.fr === 'string') addPair(obj.ar,obj.fr);
  Object.values(obj).forEach(x => { if(x && typeof x === 'object') pairs(x); });
}
Object.keys(I18N.ar).forEach(k => addPair(I18N.ar[k],I18N.fr[k]));
[CATEGORIES, LEVELS, ROLES, SUPPLIERS, MISSIONS, FREELANCES, COURSES, GAPS, THREADS, BPP_DEFAULT, BPP_EXAMPLE, PLANS, PAY_METHODS, DOMAINS].forEach(pairs);
Object.keys(COMP_TEXT.ar).forEach(k => { if(typeof COMP_TEXT.ar[k] === 'string') addPair(COMP_TEXT.ar[k],COMP_TEXT.fr[k]); });
function clearBilingual() { document.querySelectorAll('.fr-sub').forEach(el=>el.remove()); document.querySelectorAll('[data-bilingual-done]').forEach(el=>delete el.dataset.bilingualDone); }
let runningBilingual = false;
function refreshBilingual() {
  if(!bilingualActive || runningBilingual) return;
  runningBilingual = true;
  bilingualObserver.disconnect();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = []; while(walker.nextNode()) nodes.push(walker.currentNode);
  for(const node of nodes) {
    const parent = node.parentElement;
    if(!parent || parent.closest('.fr-sub, script, style, textarea, input, .lang-switch, .bot-messages, .chat-messages')) continue;
    if(parent.dataset && parent.dataset.bilingualDone === '1') continue;
    if(node.nextSibling && node.nextSibling.nodeType===1 && node.nextSibling.classList.contains('fr-sub')) continue;
    const arabic = node.textContent.trim().replace(/\s+/g,' ');
    const french = bilingualDict.get(arabic);
    if(!french) continue;
    if(parent.tagName === 'OPTION') { node.textContent += ' / '+french; parent.dataset.bilingualDone='1'; continue; }
    const sub = document.createElement('span'); sub.className='fr-sub'; sub.lang='fr'; sub.dir='ltr'; sub.textContent=french;
    node.parentNode.insertBefore(sub,node.nextSibling);
  }
  document.querySelectorAll('.lang-switch button').forEach(x=>x.classList.toggle('active', x.dataset.lang==='ar-fr'));
  bilingualObserver.observe(document.body,{childList:true,subtree:true}); runningBilingual = false;
}
const bilingualObserver = new MutationObserver(()=>{ if(bilingualActive) refreshBilingual(); });
setLang = function(lang,silent=false) {
  bilingualActive=false; bilingualObserver.disconnect(); clearBilingual(); localStorage.removeItem('fl_bilingual');
  baseSetLang(lang,silent);
};
function setBilingual() {
  bilingualActive=false; bilingualObserver.disconnect(); clearBilingual();
  baseSetLang('ar',true); bilingualActive=true; localStorage.setItem('fl_bilingual','1'); refreshBilingual();
}
if(localStorage.getItem('fl_bilingual')==='1') setBilingual();
