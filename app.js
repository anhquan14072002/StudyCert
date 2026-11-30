const DATA = (window.DATA || []).filter(Boolean);
const TIPS = window.TIPS || {};
const BY_ID = new Map(DATA.map((q,i)=>[q.id, {q, i}]));

// --- storage -----------------------------------------------------------
const STORE_KEY = 'ccap-progress-v1';  // tiến độ (nút 🗑️ xoá)
const NOTES_KEY = 'ccap-notes';        // ghi chú của người học (không xoá)
const PREFS_KEY = 'ccap-prefs';
const VN_KEY = 'ccap-vn';              // bản dịch đã lấy
function readJSON(key){
  try{ const v = JSON.parse(localStorage.getItem(key)); return v && typeof v==='object' ? v : {}; }
  catch(e){ return {}; }
}
function writeRaw(key, value){
  try{ localStorage.setItem(key, value); }catch(e){ /* storage đầy hoặc bị chặn — bỏ qua */ }
}
function writeJSON(key, value){ writeRaw(key, JSON.stringify(value)); }

// --- app state ---------------------------------------------------------
const MODES = ['quiz','read','drill','sheet'];
const prefs = {mode:'quiz', shuffle:false, autoCheck:false, ...readJSON(PREFS_KEY)};
let mode = MODES.includes(prefs.mode) ? prefs.mode : 'quiz';
let multiOnly = false;            // true = only "multi" questions (remembered)
try{ multiOnly = localStorage.getItem('ccap-multi')==='1'; }catch(e){}
let scope = 'all';                // 'all' | 'wrong' | 'due'
let order = [];                   // indices into DATA currently being shown
let idx = 0;                      // position within `order`
// state[id] = {sel:[letters]} OR {rows:{A:'Yes',...}}, + guess:true ; checked[id]=bool
const state = {};
const checked = {};
const wrong = new Set();          // ids sai hoặc đoán (ở lại đến khi trả lời đúng)
const srs = {};                   // id -> {box, due}
let drill = Study.newDrill();
let lastId = null;
const notes = readJSON(NOTES_KEY);
const vnCache = readJSON(VN_KEY); // text -> vietnamese
const choiceOrder = {};           // id -> thứ tự đáp án đã đảo
let expOpen = false;              // explanation shown/hidden preference (session-wide)
const vnOn = {global:false};      // translation toggle state (global)

const $ = id=>document.getElementById(id);
const main = $('main');
const counter = $('counter');
const scoreEl = $('score');
const progbar = $('progbar');
const qgrid = $('qgrid');

function today(){ return Study.dayString(new Date()); }
function savePrefs(){ writeJSON(PREFS_KEY, {...prefs, mode}); }

// --- persistence -------------------------------------------------------
let saveTimer = null;
function saveNow(){
  clearTimeout(saveTimer); saveTimer = null;
  writeJSON(STORE_KEY, {state, checked, wrong:[...wrong], srs, drill, lastId});
}
function saveProgress(){
  // gộp nhiều lần gọi liên tiếp thành một lần ghi
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveNow, 150);
}
window.addEventListener('pagehide', ()=>{ if(saveTimer) saveNow(); });

function loadProgress(){
  const data = readJSON(STORE_KEY);
  const valid = id=>BY_ID.has(Number(id));  // chỉ nạp id còn trong bộ câu hỏi
  const copy = (from, to)=>{ for(const id in (from||{})) if(valid(id)) to[id]=from[id]; };
  copy(data.state, state);
  copy(data.checked, checked);
  copy(data.srs, srs);
  if(Array.isArray(data.wrong)) data.wrong.filter(valid).forEach(id=>wrong.add(id));
  // câu sai từ trước khi có lịch ôn: cho đến hạn ngay hôm nay
  wrong.forEach(id=>{ if(!srs[id]) srs[id] = Study.schedule(undefined, false, today()); });
  const d = data.drill;
  if(d && Array.isArray(d.mastered) && Array.isArray(d.batch) && Array.isArray(d.queue)){
    drill = {...Study.newDrill(), ...d,
      mastered:d.mastered.filter(valid), batch:d.batch.filter(valid), queue:d.queue.filter(valid)};
  }
  if(valid(data.lastId)) lastId = data.lastId;
}

function resetAnswer(id){ delete state[id]; delete checked[id]; delete choiceOrder[id]; }

function clearProgress(){
  for(const store of [state, checked, srs, choiceOrder]) for(const k in store) delete store[k];
  wrong.clear();
  drill = Study.newDrill();
  lastId = null;
  scope = 'all';
  refreshView();
  if(mode==='drill') startDrill();
  sync();
}

// --- filtering ---------------------------------------------------------
function inFilter(q){ return !multiOnly || q.kind==='multi'; }
function inScope(q, s){
  if(s==='wrong') return wrong.has(q.id);
  if(s==='due') return Study.isDue(srs[q.id], today());
  return true;
}
function countScope(s){ return DATA.filter(q=>inFilter(q) && inScope(q,s)).length; }
function poolIds(){ return order.map(i=>DATA[i].id); }
// dựng lại danh sách theo các bộ lọc; giữ nguyên câu keepId nếu nó còn trong danh sách
function refreshView(keepId){
  if(scope!=='all' && !countScope(scope)) scope='all';
  order = DATA.map((q,i)=> inFilter(q) && inScope(q,scope) ? i : -1).filter(i=>i>=0);
  idx = Math.max(0, order.findIndex(i=>DATA[i].id===keepId));
}
// đổi bộ lọc; câu mới vào danh sách ôn được xoá trắng câu trả lời
function applyFilters(change){
  const keepId = curQ()?.id;
  const before = new Set(scope==='all' ? [] : poolIds());
  change();
  refreshView(keepId);
  if(scope!=='all') poolIds().filter(id=>!before.has(id)).forEach(resetAnswer);
  if(mode==='drill') startDrill();
  sync();
}

function curQ(){
  if(mode==='drill') return BY_ID.get(drill.current)?.q;
  return DATA[order[idx]];
}

// --- drill (luyện thuộc) -----------------------------------------------
function drillNext(){
  drill = {...drill, current: drill.queue.length ? drill.queue[0] : null};
  if(drill.current!=null) resetAnswer(drill.current);
}
function startDrill(){ drill = Study.resumeDrill(drill, poolIds()); drillNext(); }

// --- helpers -----------------------------------------------------------
function cleanQuote(s){ return (s||'').replace(/�/g,'"').replace(/^HOTSPOT\s*/i,''); }
function escHtml(s){
  return String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// categories for classification/hotspot are quoted inside the question text
function parseCategories(text){
  const t = cleanQuote(text);
  // match things in straight or curly quotes, or single quotes
  let cats = [];
  const re = /[‘’'"“”]([^‘’'"“”]{2,60}?)[‘’'"“”]/g;
  let m;
  while((m = re.exec(t))){
    // bỏ dấu câu/khoảng trắng thừa ở đầu–cuối (vd "Long Structured Documents," -> "Long Structured Documents")
    const v = m[1].replace(/^[\s.,;:]+|[\s.,;:]+$/g,'').trim();
    if(v && !cats.includes(v)) cats.push(v);
  }
  return cats;
}

function normalizeCat(v){ return (v||'').toLowerCase().replace(/[^a-z0-9]/g,''); }

// is the chosen row value equal to the suggested (tolerant of abbreviations/punctuation)
function catEqual(a,b){
  const na=normalizeCat(a), nb=normalizeCat(b);
  // chuỗi rỗng (chưa chọn) không bao giờ khớp với một đáp án có nội dung
  if(!na || !nb) return na===nb;        // chỉ true khi cả hai cùng rỗng
  if(na===nb) return true;
  // một bên là tiền tố của bên kia (xử lý viết tắt), nhưng phải đủ đặc trưng
  if((na.startsWith(nb)||nb.startsWith(na)) && Math.min(na.length,nb.length)>=3) return true;
  // chứa nhau — chỉ khi cả hai đủ dài để tránh khớp nhầm
  if(na.length>4 && nb.length>4 && (na.includes(nb)||nb.includes(na))) return true;
  return false;
}

function suggestedOf(q){
  const s = q.suggested||{};
  return s.claude!=null ? s.claude : (s.source_c!=null?s.source_c:s.source_e);
}
function correctLetters(q){
  const sug = suggestedOf(q);
  return typeof sug==='string' ? sug.replace(/[^A-Z]/gi,'').toUpperCase().split('') : [];
}
function isRowKind(q){ return q.kind==='yesno'||q.kind==='classification'; }

// --- translation (on-demand, Google free endpoint) ---------------------
// cắt văn bản dài thành đoạn ngắn để URL không quá giới hạn
function splitText(text, max=1500){
  const parts = [];
  let rest = text;
  while(rest.length>max){
    const head = rest.slice(0,max);
    let cut = Math.max(head.lastIndexOf('\n'), head.lastIndexOf('. '));
    if(cut < max/2) cut = head.lastIndexOf(' ');
    if(cut <= 0) cut = max-1;
    parts.push(rest.slice(0,cut+1));
    rest = rest.slice(cut+1);
  }
  parts.push(rest);
  return parts.filter(p=>p.trim());
}
async function translatePart(text){
  const url='https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q='+encodeURIComponent(text);
  const r = await fetch(url);
  if(!r.ok) throw new Error('translate '+r.status);
  const j = await r.json();
  return (j[0]||[]).map(seg=>seg[0]).join('');
}
async function translate(text){
  const t = (text||'').trim();
  if(!t) return '';
  if(vnCache[t]) return vnCache[t];
  const out = [];
  for(const part of splitText(t)) out.push(await translatePart(part));
  const result = out.join('\n');
  if(result){ vnCache[t]=result; writeJSON(VN_KEY, vnCache); }
  return result;
}

async function applyTranslation(){
  const nodes = [...main.querySelectorAll('[data-en]')];
  for(const n of nodes){
    let vn = n.querySelector('.vn');
    if(!vnOn.global){ if(vn) vn.remove(); continue; }
    // skip explanation text that is currently collapsed
    const closedExp = n.closest('.exp-body'); if(closedExp && !closedExp.classList.contains('open')) continue;
    if(vn || !n.isConnected) continue; // already translated or no longer shown
    vn = document.createElement('span');
    vn.className='vn vn-loading';
    vn.textContent='Đang dịch…';
    n.appendChild(vn);
    try{ vn.textContent = await translate(n.getAttribute('data-en')); vn.classList.remove('vn-loading'); }
    catch(e){ vn.textContent='(Không dịch được – cần mạng)'; }
  }
}

// --- grading -----------------------------------------------------------
function isCorrect(q){
  const ua=state[q.id]; const sug=suggestedOf(q);
  if(!ua) return false;
  if(q.kind==='single'||q.kind==='hotspot'){
    return ua.sel.length===1 && ua.sel[0]===String(sug).trim();
  }
  if(q.kind==='multi'){
    const want=correctLetters(q).sort().join('');
    const got=[...ua.sel].map(x=>x.toUpperCase()).sort().join('');
    return want===got && got.length>0;
  }
  if(isRowKind(q)){
    if(typeof sug!=='object'||!sug) return false;
    return Object.keys(sug).every(k=> catEqual(ua.rows[k]||'', sug[k]));
  }
  return false;
}

function record(id, ok){
  if(ok) wrong.delete(id); else wrong.add(id);
  srs[id] = Study.schedule(srs[id], ok, today());
  if(mode==='drill') drill = Study.answerDrill(drill, id, ok);
}

function doCheck(){
  const q=curQ(); if(!q || mode==='read' || mode==='sheet') return;
  if(checked[q.id]){
    if(mode==='drill'){ drillNext(); sync(); }
    else { resetAnswer(q.id); render(); }   // Retry: làm lại từ trạng thái trống
    return;
  }
  checked[q.id]=true;
  record(q.id, isCorrect(q));
  render();
}

// trả lời đúng nhưng do đoán -> tính như chưa thuộc
function markGuess(){
  const q=curQ(); if(!q || (mode!=='quiz' && mode!=='drill')) return;
  if(!checked[q.id] || state[q.id].guess || !isCorrect(q)) return;
  state[q.id].guess = true;
  record(q.id, false);
  render();
}

function maybeAutoCheck(q){
  if(!prefs.autoCheck || checked[q.id]) return;
  const ua=state[q.id];
  if(isRowKind(q)){
    if((q.rows||[]).every(r=>ua.rows[r.letter])) doCheck();
  } else if(ua.sel.length===Study.requiredCount(q)) doCheck();
}

// --- question rendering ------------------------------------------------
function displayChoices(q){
  const choices = q.choices||[];
  if(!prefs.shuffle || mode==='read') return choices;
  if(!choiceOrder[q.id]) choiceOrder[q.id] = Study.shuffle(choices.map(c=>c.letter));
  return choiceOrder[q.id].map(L=>choices.find(c=>c.letter===L));
}

function disputeHtml(q, reveal){
  const others = Study.conflicts(q);
  if(!others.length) return '';
  const detail = reveal ? ` App chấm <b>${escHtml(suggestedOf(q))}</b>, nguồn khác chọn <b>${escHtml(others.join(' hoặc '))}</b>.` : '';
  return `<div class="dispute">⚠️ Đáp án câu này còn tranh cãi.${detail}</div>`;
}

function choicesHtml(q, ua, reveal){
  const right = correctLetters(q);
  const hideLetters = prefs.shuffle && !reveal;
  return displayChoices(q).map((c,pos)=>{
    const sel = ua.sel.includes(c.letter);
    let cls = '';
    if(reveal) cls = right.includes(c.letter) ? ' correct' : sel ? ' wrong' : mode==='read' ? ' dim' : '';
    else if(sel) cls = ' sel';
    return `<div class="choice${cls}${reveal?' locked':''}" data-letter="${c.letter}" role="button" tabindex="0" aria-pressed="${sel}">
      <span class="ltr">${hideLetters ? pos+1 : c.letter}</span>
      <span class="ctext" data-en="${escHtml(c.text)}">${escHtml(c.text)}</span>
    </div>`;
  }).join('');
}

function rowsHtml(q, ua){
  const sug = suggestedOf(q)||{};
  const opts = q.kind==='yesno' ? ['Yes','No'] : parseCategories(q.text);
  return (q.rows||[]).map(r=>{
    const label = `<span class="rtext"><b>${r.letter}.</b> <span data-en="${escHtml(r.text)}">${escHtml(r.text)}</span></span>`;
    if(mode==='read'){
      return `<div class="row">${label}<span class="rowans">✓ ${escHtml(sug[r.letter])}</span></div>`;
    }
    const rowOpts = (r.options&&r.options.length)?r.options:opts;
    const cur = ua.rows[r.letter]||'';
    if(q.kind==='yesno'){
      // câu yes/no: dùng 2 button cho nhanh, dễ bấm trên mobile
      return `<div class="row yesno" data-letter="${r.letter}">${label}
        <span class="ynbtns">${rowOpts.map(o=>`<button type="button" class="ynbtn${cur===o?' sel':''}" data-val="${escHtml(o)}">${escHtml(o)}</button>`).join('')}</span>
      </div>`;
    }
    return `<div class="row" data-letter="${r.letter}">${label}
      <select><option value="">— select —</option>${rowOpts.map(o=>`<option ${cur===o?'selected':''}>${escHtml(o)}</option>`).join('')}</select>
    </div>`;
  }).join('');
}

function renderQuestion(q){
  const reading = mode==='read';
  const reveal = reading || !!checked[q.id];
  if(!reading && !state[q.id]) state[q.id] = isRowKind(q) ? {rows:{}} : {sel:[]};
  const ua = reading ? {sel:[], rows:{}} : state[q.id];
  const need = Study.requiredCount(q);

  let html = `<div class="card">
    <div class="qmeta"><span class="tag">${q.kind}</span><span>ID ${q.id}</span>
      ${wrong.has(q.id)?'<span class="tag wrongtag">cần ôn</span>':''}
      ${q.kind==='multi'?`<span>• ${need?`chọn ${need} đáp án`:'select all that apply'}</span>`:''}</div>
    ${disputeHtml(q, false)}
    <div class="qtext" data-en="${escHtml(cleanQuote(q.text))}">${escHtml(cleanQuote(q.text))}</div>`;
  (q.images||[]).forEach(src=>{ if(src) html+=`<img class="qimg" src="${src}" alt="question figure">`; });
  html += isRowKind(q) ? rowsHtml(q, ua) : choicesHtml(q, ua, reveal);
  html += `<div class="explain" id="explain"></div></div>`;
  main.innerHTML = html;

  if(!reading) wireInputs(q, ua);
  if(reveal) showAnswer(q);
}

function wireInputs(q, ua){
  if(!isRowKind(q)){
    main.querySelectorAll('.choice').forEach(el=>{
      const pick = ()=>{
        if(checked[q.id]) return;
        const L = el.dataset.letter;
        if(q.kind==='multi') ua.sel = ua.sel.includes(L) ? ua.sel.filter(x=>x!==L) : [...ua.sel, L];
        else ua.sel = [L];
        main.querySelectorAll('.choice').forEach(c=>{
          const on = ua.sel.includes(c.dataset.letter);
          c.classList.toggle('sel', on); c.setAttribute('aria-pressed', on);
        });
        saveProgress(); maybeAutoCheck(q);
      };
      el.addEventListener('click', pick);
      el.addEventListener('keydown', e=>{
        if(e.key===' ' || (e.key==='Enter' && !checked[q.id] && !e.repeat)){ e.preventDefault(); e.stopPropagation(); pick(); }
      });
    });
    return;
  }
  // dropdown (classification)
  main.querySelectorAll('.row select').forEach(sel=>{
    const L = sel.closest('.row').dataset.letter;
    sel.disabled = !!checked[q.id];
    sel.addEventListener('change',()=>{ if(checked[q.id])return; ua.rows[L]=sel.value; saveProgress(); maybeAutoCheck(q); });
  });
  // button Yes/No (yesno)
  main.querySelectorAll('.row.yesno .ynbtn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      if(checked[q.id]) return;
      const row=btn.closest('.row'); const L=row.dataset.letter; const val=btn.dataset.val;
      // bấm lại nút đang chọn => bỏ chọn
      ua.rows[L] = (ua.rows[L]===val) ? '' : val;
      row.querySelectorAll('.ynbtn').forEach(b=>b.classList.toggle('sel', b.dataset.val===ua.rows[L]));
      saveProgress(); maybeAutoCheck(q);
    });
  });
}

// tô đúng/sai trên các hàng yes/no và classification
function markRows(q){
  const ua=state[q.id]; const sug=suggestedOf(q)||{};
  main.querySelectorAll('.row').forEach(row=>{
    const L=row.dataset.letter; const right=sug[L]||'';
    if(q.kind==='yesno'){
      const picked=ua.rows[L]||'';
      row.querySelectorAll('.ynbtn').forEach(btn=>{
        btn.disabled=true;
        btn.classList.remove('sel');
        if(catEqual(btn.dataset.val, right)) btn.classList.add('correct');   // nút đáp án đúng -> xanh
        else if(catEqual(btn.dataset.val, picked)) btn.classList.add('wrong'); // nút đã chọn nhưng sai -> đỏ
      });
      // chưa chọn gì: nhắc đáp án đúng
      if(!picked) row.querySelector('.ynbtns').insertAdjacentHTML('beforeend', `<span class="rowans">✓ ${escHtml(right)}</span>`);
      return;
    }
    const sel=row.querySelector('select');
    const rowOk = catEqual(sel.value, right);
    sel.classList.add(rowOk?'correct':'wrong');
    // hàng sai: hiện đáp án đúng ngay cạnh để dễ học
    if(!rowOk && right) sel.insertAdjacentHTML('afterend', `<span class="rowans">✓ ${escHtml(right)}</span>`);
  });
}

function verdictHtml(q){
  const ok=isCorrect(q); const guess=!!state[q.id].guess;
  let h = guess ? '<div class="verdict guess">🤔 Đúng nhưng do đoán – vẫn cần ôn</div>'
                : `<div class="verdict ${ok?'ok':'bad'}">${ok?'✅ Chính xác':'❌ Chưa đúng'}</div>`;
  if(mode==='drill'){
    const note = drill.mastered.includes(q.id) ? '🎯 Đã thuộc câu này'
      : drill.streak[q.id] ? 'Đúng 1/2 lần – câu này sẽ quay lại'
      : 'Câu này sẽ quay lại sau vài câu';
    h += `<div class="drillnote">${note}</div>`;
  }
  if(ok && !guess) h += '<button class="guess-btn" id="btnGuess" title="Phím G">🤔 Câu này mình đoán</button>';
  return h;
}

function showAnswer(q){
  const reading = mode==='read';
  if(!reading && isRowKind(q)) markRows(q);
  const sug=suggestedOf(q);
  const ansText = typeof sug==='object'
    ? Object.entries(sug).map(([k,v])=>`${k} → ${v}`).join('  |  ') : sug;
  const ex=q.explanations||{};
  let body='';
  if(ex.claude) body+=`<div class="exp-block" data-en="${escHtml(ex.claude)}"><h4>Giải thích</h4>${escHtml(ex.claude)}</div>`;
  if(ex.source_e) body+=`<div class="exp-block" data-en="${escHtml(ex.source_e)}"><h4>Thảo luận (cộng đồng)</h4>${escHtml(ex.source_e)}</div>`;

  let h = reading ? '' : verdictHtml(q);
  h += `<div class="ansline"><b>Đáp án:</b> ${escHtml(ansText)}</div>`;
  if(TIPS[q.id]) h += `<div class="tipbox">💡 ${escHtml(TIPS[q.id])}</div>`;
  h += disputeHtml(q, true);
  // trong chế độ ôn câu sai: nếu làm lại đúng, cho phép gỡ câu khỏi danh sách ôn
  if(mode==='quiz' && scope==='wrong' && isCorrect(q) && !state[q.id].guess){
    h += `<button class="master-btn" id="btnMaster">✓ Đã thuộc – gỡ khỏi ôn tập</button>`;
  }
  if(body){
    h += `<button class="exp-toggle" id="btnExp">${expOpen?'🔼 Ẩn giải thích':'🔽 Hiện giải thích'}</button>
          <div class="exp-body ${expOpen?'open':''}" id="expBody">${body}</div>`;
  }
  h += `<label class="note">📝 Mẹo của bạn
          <textarea id="noteInput" rows="2" placeholder="Ghi một dòng giúp bạn nhớ câu này…"></textarea></label>`;
  const exp=$('explain'); exp.classList.add('show'); exp.innerHTML=h;

  const noteInput=$('noteInput');
  noteInput.value = notes[q.id]||'';
  noteInput.addEventListener('input',()=>{
    if(noteInput.value.trim()) notes[q.id]=noteInput.value; else delete notes[q.id];
    writeJSON(NOTES_KEY, notes);
  });
  $('btnMaster')?.addEventListener('click', masterCurrent);
  $('btnGuess')?.addEventListener('click', markGuess);
  $('btnExp')?.addEventListener('click',(e)=>{
    expOpen=!expOpen;
    $('expBody').classList.toggle('open',expOpen);
    e.currentTarget.textContent = expOpen?'🔼 Ẩn giải thích':'🔽 Hiện giải thích';
    if(expOpen) applyTranslation();
  });
}

// Gỡ câu hiện tại khỏi danh sách ôn câu sai (dùng khi đã làm lại đúng)
function masterCurrent(){
  const q=curQ(); if(!q) return;
  wrong.delete(q.id);            // không còn tính là câu sai
  order = order.filter((_,i)=>i!==idx);
  idx = Math.max(0, Math.min(idx, order.length-1));
  if(!order.length){ scope='all'; refreshView(); }  // hết câu sai: quay về tất cả
  sync();
}

// --- other screens -----------------------------------------------------
function renderDrillBreak(){
  const pool = poolIds();
  const done = pool.filter(id=>drill.mastered.includes(id)).length;
  const finished = done===pool.length;
  main.innerHTML = `<div class="card">
    <div class="qtext">${finished ? `🎉 Bạn đã thuộc hết ${pool.length} câu!` : `✅ Xong cụm này – đã thuộc ${done}/${pool.length} câu.`}</div>
    <button class="primary" id="btnBatch">${finished ? '↺ Học lại từ đầu' : '▶ Cụm tiếp theo'}</button>
  </div>`;
  $('btnBatch').addEventListener('click',()=>{
    if(finished) drill = Study.newDrill();
    drill = Study.nextBatch(drill, pool);
    drillNext(); sync();
  });
}

function answerListHtml(q){
  if(isRowKind(q)){
    const sug=suggestedOf(q)||{};
    return (q.rows||[]).map(r=>`<li>${escHtml(r.text)} → <b>${escHtml(sug[r.letter])}</b></li>`).join('');
  }
  const right=correctLetters(q);
  return (q.choices||[]).filter(c=>right.includes(c.letter))
    .map(c=>`<li><b>${c.letter}.</b> ${escHtml(c.text)}</li>`).join('');
}

// bảng ôn nhanh: mỗi câu gồm mẹo và đáp án đúng
function renderSheet(){
  main.innerHTML = order.map(i=>{
    const q=DATA[i];
    return `<div class="card sheet-item" id="s-${q.id}">
      <div class="qmeta"><b>Câu ${i+1}</b><span>ID ${q.id}</span></div>
      ${TIPS[q.id]?`<div class="tipbox">💡 ${escHtml(TIPS[q.id])}</div>`:''}
      <ul>${answerListHtml(q)}</ul>
      ${notes[q.id]?`<div class="mynote">📝 ${escHtml(notes[q.id])}</div>`:''}
      ${disputeHtml(q, true)}
      <details><summary>Xem đề đầy đủ</summary><div class="stem">${escHtml(cleanQuote(q.text))}</div></details>
    </div>`;
  }).join('');
}

// --- sidebar question grid --------------------------------------------
function gridButton(di, classes, onClick){
  const b=document.createElement('button');
  b.textContent = di+1;          // số câu gốc, kể cả khi đang lọc
  b.title = 'Câu '+(di+1);
  classes.filter(Boolean).forEach(c=>b.classList.add(c));
  b.addEventListener('click', onClick);
  qgrid.appendChild(b);
}
function renderGrid(){
  qgrid.innerHTML='';
  if(mode==='drill'){
    drill.batch.forEach(id=>{
      const streak=drill.streak[id];
      const status = drill.mastered.includes(id) ? 'correct' : streak===1 ? 'half' : streak===0 ? 'wrong' : '';
      gridButton(BY_ID.get(id).i, [status, id===drill.current && 'cur'], closeSidebar);
    });
    return;
  }
  order.forEach((di,pos)=>{
    const q=DATA[di];
    let status = '';
    if(mode!=='quiz') status = '';
    else if(checked[q.id]) status = state[q.id]?.guess ? 'half' : isCorrect(q) ? 'correct' : 'wrong';
    else if(wrong.has(q.id)) status = 'wrong';
    gridButton(di, [status, mode!=='sheet' && pos===idx && 'cur'], ()=>{
      closeSidebar();
      if(mode==='sheet'){ $('s-'+q.id)?.scrollIntoView({block:'center'}); return; }
      idx=pos; sync();
    });
  });
}

// --- status bars -------------------------------------------------------
function updateScore(){
  const done = DATA.filter(q=>inFilter(q) && checked[q.id]);
  const correct = done.filter(q=>isCorrect(q) && !state[q.id]?.guess).length;
  scoreEl.innerHTML=`Điểm <b>${correct}/${done.length}</b>`;
}

function updateToolbar(){
  const toggle=(el,on)=>{ el.classList.toggle('primary', on); el.setAttribute('aria-pressed', on); };
  document.querySelectorAll('#modes button').forEach(b=>toggle(b, b.dataset.mode===mode));
  $('btnMulti').textContent = `☑️ Multiple (${DATA.filter(q=>q.kind==='multi').length})`;
  $('btnReview').textContent = `❌ Sai/đoán (${countScope('wrong')})`;
  $('btnDue').textContent = `📅 Hôm nay (${countScope('due')})`;
  toggle($('btnMulti'), multiOnly);
  toggle($('btnReview'), scope==='wrong');
  toggle($('btnDue'), scope==='due');
  toggle($('btnShuffle'), !!prefs.shuffle);
  toggle($('btnAuto'), !!prefs.autoCheck);
}

function updateStatus(){
  const q=curQ();
  let count, pos, progress, prev=false, next=false;
  if(mode==='drill'){
    const pool=poolIds();
    const total=pool.filter(id=>drill.mastered.includes(id)).length;
    const inBatch=drill.batch.filter(id=>drill.mastered.includes(id)).length;
    count=`Thuộc ${total} / ${pool.length}`;
    pos=`${inBatch} / ${drill.batch.length}`;
    progress=drill.batch.length ? inBatch/drill.batch.length : 1;
    next=!!(q && checked[q.id]);
  } else if(mode==='sheet'){
    count=`${order.length} câu`; pos=''; progress=0;
  } else {
    const label = scope==='wrong' ? 'Câu sai' : scope==='due' ? 'Ôn hôm nay' : 'Câu';
    count=`${label} ${idx+1} / ${order.length}`;
    pos=`${idx+1} / ${order.length}`;
    progress=(idx+1)/order.length;
    prev=idx>0; next=idx<order.length-1;
  }
  counter.textContent=count;
  $('pagepos').textContent=pos;
  progbar.style.width=(progress*100)+'%';
  $('btnPrev').disabled=!prev;
  $('btnNext').disabled=!next;
  $('btnCheck').disabled=!q;
  $('btnCheck').textContent = q&&checked[q.id] ? (mode==='drill'?'Tiếp →':'Retry') : 'Check';
  $('jumpInput').value=idx+1;
  $('jumpInput').max=order.length;
}

function render(){
  document.body.dataset.mode = mode;
  if(mode==='sheet') renderSheet();
  else if(curQ()) renderQuestion(curQ());
  else renderDrillBreak();
  if(mode!=='drill' && curQ()) lastId = curQ().id;
  renderGrid();
  updateStatus();
  updateScore();
  updateToolbar();
  applyTranslation();
  saveProgress();
}
function sync(){ render(); window.scrollTo(0,0); }

// --- events ------------------------------------------------------------
function goPrev(){ if(mode!=='drill' && mode!=='sheet' && idx>0){ idx--; sync(); } }
function goNext(){
  if(mode==='drill'){ const q=curQ(); if(q && checked[q.id]){ drillNext(); sync(); } }
  else if(mode!=='sheet' && idx<order.length-1){ idx++; sync(); }
}
function jump(){ const v=parseInt($('jumpInput').value,10); if(v>=1&&v<=order.length){idx=v-1;sync();} }
$('btnCheck').addEventListener('click', doCheck);
$('btnPrev').addEventListener('click', goPrev);
$('btnNext').addEventListener('click', goNext);
$('btnJump').addEventListener('click', jump);
$('jumpInput').addEventListener('keydown',e=>{if(e.key==='Enter')jump();});

// Phím tắt: 1–9 / A–F chọn, Enter chấm hoặc sang câu, ← → di chuyển, G đoán
document.addEventListener('keydown', e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||mode==='sheet') return;
  if(e.target.closest('input,textarea,select')) return;
  const q=curQ();
  if(e.key==='ArrowLeft') goPrev();
  else if(e.key==='ArrowRight') goNext();
  else if(e.key==='Enter'){
    if(e.target.closest('button,summary,a')) return;   // để nút đang focus tự xử lý
    e.preventDefault();
    if(!q) $('btnBatch')?.click();
    else if(mode==='read' || (mode==='quiz' && checked[q.id])) goNext();
    else doCheck();
  }
  else if(e.key.toLowerCase()==='g') markGuess();
  else if(q && !checked[q.id]){
    const choices=[...main.querySelectorAll('.choice')];
    const byLetter = prefs.shuffle ? null : choices.find(c=>c.dataset.letter===e.key.toUpperCase());
    (/^[1-9]$/.test(e.key) ? choices[e.key-1] : byLetter)?.click();
  }
});
// bấm chuột xong thì bỏ focus, để Enter chấm bài thay vì bấm lại nút / đáp án đó
document.addEventListener('click', e=>{ if(e.detail>0) e.target.closest('button,[role="button"]')?.blur(); });

// Chế độ học
$('modes').addEventListener('click', e=>{
  const next=e.target.closest('button')?.dataset.mode;
  if(!next || next===mode) return;
  const keepId=curQ()?.id;
  mode=next; savePrefs();
  if(mode==='drill') startDrill();
  else idx = Math.max(0, order.findIndex(i=>DATA[i].id===(keepId??lastId)));
  sync();
});

// Bộ lọc
$('btnMulti').addEventListener('click',()=>applyFilters(()=>{
  multiOnly=!multiOnly;
  writeRaw('ccap-multi', multiOnly?'1':'0');
}));
function toggleScope(next, emptyMessage){
  if(scope!==next && !countScope(next)){ alert(emptyMessage); return; }
  applyFilters(()=>{ scope = scope===next ? 'all' : next; });
}
$('btnReview').addEventListener('click',()=>toggleScope('wrong','Chưa có câu sai hoặc đoán nào. Hãy làm bài và bấm Check trước.'));
$('btnDue').addEventListener('click',()=>toggleScope('due','Hôm nay không có câu nào đến hạn ôn.'));
$('btnShuffle').addEventListener('click',()=>{
  prefs.shuffle=!prefs.shuffle; savePrefs();
  for(const k in choiceOrder) delete choiceOrder[k];
  render();
});
$('btnAuto').addEventListener('click',()=>{ prefs.autoCheck=!prefs.autoCheck; savePrefs(); updateToolbar(); });

// Sidebar toggle (mobile)
const sidebar=$('sidebar');
function closeSidebar(){ sidebar.classList.remove('open'); }
$('btnSidebar').addEventListener('click',()=>{ sidebar.classList.toggle('open'); });
$('btnSidebarClose').addEventListener('click',closeSidebar);
// chiều cao header thay đổi theo cỡ chữ / bề rộng -> sidebar bám theo
new ResizeObserver(([entry])=>{
  document.documentElement.style.setProperty('--header-h', entry.target.offsetHeight+'px');
}).observe(document.querySelector('header'));

// Translate
$('btnTranslate').addEventListener('click',(e)=>{
  vnOn.global=!vnOn.global;
  const btn=e.currentTarget;
  btn.querySelector('.tlabel').textContent = vnOn.global ? ' English' : ' Tiếng Việt';
  btn.classList.toggle('primary', vnOn.global);
  applyTranslation();
});

// Theme toggle (light / dark), remembered
const btnTheme=$('btnTheme');
function applyTheme(t){
  document.documentElement.setAttribute('data-theme',t);
  btnTheme.textContent = t==='light' ? '☀️' : '🌙';
  btnTheme.title = t==='light' ? 'Chuyển Dark' : 'Chuyển Light';
  writeRaw('ccap-theme',t);
}
btnTheme.addEventListener('click',()=>{
  const cur=document.documentElement.getAttribute('data-theme');
  applyTheme(cur==='light'?'dark':'light');
});
(function initTheme(){
  let t; try{ t=localStorage.getItem('ccap-theme'); }catch(e){}
  if(!t) t = window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches ? 'light':'dark';
  applyTheme(t);
})();

// Font size, remembered (default 20px)
let fs=20;
try{ const s=parseInt(localStorage.getItem('ccap-fs'),10); if(s>=12&&s<=30) fs=s; }catch(e){}
function applyFs(){ document.documentElement.style.setProperty('--fs',fs+'px'); writeRaw('ccap-fs',fs); }
$('btnFont').addEventListener('click',()=>{ fs=Math.min(30,fs+1); applyFs(); });
$('btnFontDown').addEventListener('click',()=>{ fs=Math.max(12,fs-1); applyFs(); });
applyFs();

// Clear localStorage: đưa trang về như mới (giữ lại theme, cỡ chữ, ghi chú)
$('btnClear').addEventListener('click',()=>{
  const done = Object.values(checked).filter(Boolean).length;
  const msg = (done ? `Xóa toàn bộ tiến trình đã làm (${done} câu), lịch ôn và làm lại từ đầu?`
                    : 'Xóa tiến trình và lịch ôn đã lưu?') + '\nGhi chú mẹo của bạn được giữ lại.';
  if(confirm(msg)) clearProgress();
});

// init
loadProgress();          // khôi phục tiến trình đã lưu trước khi render
refreshView(lastId);     // mở lại đúng câu đang học dở
if(mode==='drill') startDrill();
sync();
