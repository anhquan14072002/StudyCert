// Logic học tập thuần (không đụng DOM): lịch ôn, luyện theo cụm, đảo đáp án.
(function(root){
  const BATCH_SIZE = 10;
  const RETURN_AFTER = 3;          // câu sai quay lại sau chừng này câu
  const MASTER_STREAK = 2;         // đúng liên tiếp chừng này lần = thuộc
  const INTERVALS = [0, 1, 3, 7];  // số ngày chờ theo box

  // --- lịch ôn theo ngày ----------------------------------------------
  function dayString(date){
    const p = n=>String(n).padStart(2,'0');
    return `${date.getFullYear()}-${p(date.getMonth()+1)}-${p(date.getDate())}`;
  }
  function addDays(day, n){
    const [y,m,d] = day.split('-').map(Number);
    return dayString(new Date(y, m-1, d+n));
  }
  function isDue(card, today){ return !!card && card.due <= today; }

  // Sai (hoặc đoán) -> ôn lại ngay hôm nay. Đúng -> giãn 1, 3, 7 ngày.
  // Đúng khi chưa tới hạn thì giữ nguyên, để làm lặp trong ngày không nhảy bậc.
  function schedule(card, ok, today){
    if(!ok) return {box:0, due:today};
    if(card && !isDue(card, today)) return card;
    const box = Math.min((card ? card.box : 0) + 1, INTERVALS.length-1);
    return {box, due:addDays(today, INTERVALS[box])};
  }

  // --- luyện theo cụm -------------------------------------------------
  function newDrill(){ return {mastered:[], batch:[], queue:[], streak:{}, current:null}; }

  function nextBatch(drill, pool){
    const batch = pool.filter(id=>!drill.mastered.includes(id)).slice(0, BATCH_SIZE);
    return {...drill, batch, queue:[...batch], streak:{}, current:null};
  }

  // Giữ cụm đang học nếu vẫn thuộc danh sách hiện tại, nếu không thì lập cụm mới.
  function resumeDrill(drill, pool){
    const usable = drill.queue.length > 0 && drill.batch.every(id=>pool.includes(id));
    return usable ? drill : nextBatch(drill, pool);
  }

  function answerDrill(drill, id, ok){
    const queue = drill.queue.filter(x=>x!==id);
    const mastered = drill.mastered.filter(x=>x!==id);
    const streak = ok ? (drill.streak[id]||0) + 1 : 0;
    if(streak >= MASTER_STREAK) mastered.push(id);
    else if(ok) queue.push(id);
    else queue.splice(Math.min(RETURN_AFTER, queue.length), 0, id);
    return {...drill, queue, mastered, streak:{...drill.streak, [id]:streak}};
  }

  // --- câu hỏi --------------------------------------------------------
  function shuffle(list, random=Math.random){
    const out = [...list];
    for(let i=out.length-1; i>0; i--){
      const j = Math.floor(random()*(i+1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  // Số đáp án mà đề yêu cầu chọn; null nếu đề không nói rõ.
  function requiredCount(q){
    if(q.kind==='single' || q.kind==='hotspot') return 1;
    if(q.kind!=='multi') return null;
    const m = q.text.match(/\((?:select|choose)\s+(two|three|2|3)\b/i);
    if(!m) return null;
    return {two:2, three:3, '2':2, '3':3}[m[1].toLowerCase()];
  }

  // Nguồn khác chọn đáp án nằm ngoài đáp án app đang chấm (thiếu bớt thì không tính).
  function conflicts(q){
    const s = q.suggested||{};
    if(typeof s.claude!=='string') return [];
    const others = Object.entries(s).filter(([k,v])=>k!=='claude' && typeof v==='string');
    return [...new Set(others.map(([,v])=>v).filter(v=>[...v].some(c=>!s.claude.includes(c))))];
  }

  const Study = {BATCH_SIZE, dayString, addDays, isDue, schedule, newDrill, nextBatch,
    resumeDrill, answerDrill, shuffle, requiredCount, conflicts};
  if(typeof module!=='undefined' && module.exports) module.exports = Study;
  else root.Study = Study;
})(this);
