/* Logic only, no screens: questions, saved data, spaced repetition, daily plan, mock exams. */
const Q = {};               // id -> question definition
(function build(){
  for(const t in BANK) BANK[t].forEach((r,i)=>{const id=t+'-'+(i+1);
    Q[id]={id,topic:t,sec:TOPICS[t].s,kind:'text',q:r[0],opts:[r[1],r[2],r[3]],why:r[4],flag:r[5]||''}});
  for(const c in SIGNS){const s=SIGNS[c];
    Q['sa-'+c]={id:'sa-'+c,topic:s[0],sec:'signs',kind:'name',code:c,grp:s[1]};
    Q['sb-'+c]={id:'sb-'+c,topic:s[0],sec:'signs',kind:'pick',code:c,grp:s[1]};}
  for(const c in MARKS){const s=MARKS[c];
    Q['ma-'+c]={id:'ma-'+c,topic:s[0],sec:'signs',kind:'mark',code:c,grp:s[1]};}
})();
const rnd = n => Math.floor(Math.random()*n);
const shuffle = a => {a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const clash=(T,a,b)=>((T[a][4]||[]).includes(b)||(T[b][4]||[]).includes(a)||T[a][2]===T[b][2]);
function distract(T,code,n){
  const g=T[code][1],tp=T[code][0],ok=c=>c!==code&&!clash(T,code,c);
  const same=shuffle(Object.keys(T).filter(c=>T[c][1]===g&&ok(c)));
  const near=shuffle(Object.keys(T).filter(c=>T[c][1]!==g&&T[c][0]===tp&&ok(c)));
  const out=[];
  for(const c of [...same,...near]){ if(out.length===n)break; if(!out.some(o=>T[o][2]===T[c][2])) out.push(c); }
  return out;
}
/* Turn a definition into something to show: options in random order, "All of these" always last. */
function makeItem(id,auto){
  const d=Q[id]; let q,opts,img=null,art=null,why,pics=false;
  if(d.kind==='text'){ q=d.q; opts=d.opts.map((t,i)=>({t,ok:i===0})); why=d.why; if(d.flag.includes('D')) art=auto||d.flag.includes('A')?'dashA':'dash'; }
  else if(d.kind==='pick'){ q='Which sign means: “'+SIGNS[d.code][2]+'”?'; pics=true; why=SIGNS[d.code][3];
    opts=[{t:d.code,ok:true},...distract(SIGNS,d.code,2).map(t=>({t,ok:false}))]; }
  else { const T=d.kind==='mark'?MARKS:SIGNS; const m=T[d.code];
    q=d.kind==='name'?'What does this sign mean?':d.code.startsWith('S_f')?'This light is flashing. What does it mean?':/^(S_p|S1|S_)/.test(d.code)?'What does this signal mean?':'What does this road marking mean?';
    if(d.kind==='name') img=d.code; else art=d.code; why=m[3];
    opts=[{t:m[2],ok:true},...distract(T,d.code,2).map(c=>({t:T[c][2],ok:false}))]; }
  opts=shuffle(opts); opts.sort((a,b)=>(a.t==='All of these')-(b.t==='All of these'));
  return {id,q,img,art,pics,opts,why};
}
/* ---------- dates (local, YYYY-MM-DD) ---------- */
const D={
  s:d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),
  p:s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12)},
  today:()=>D.s(new Date()), add:(s,n)=>{const d=D.p(s);d.setDate(d.getDate()+n);return D.s(d)},
  diff:(a,b)=>Math.round((D.p(b)-D.p(a))/864e5),
  nice:(s,o)=>D.p(s).toLocaleDateString('en-ZA',o||{day:'numeric',month:'long',year:'numeric'})
};
/* ---------- saved data. Swap `disk` for a server later to add online accounts. ---------- */
const disk={
  load(){try{const r=window.Android?Android.load():localStorage.getItem('k53');return r?JSON.parse(r):null}catch(e){return null}},
  save(o){const r=JSON.stringify(o);try{window.Android?Android.save(r):localStorage.setItem('k53',r)}catch(e){console.error('save failed',e)}}
};
const Store={
  d:null,
  init(){this.d=disk.load()||{v:1,active:null,profiles:[],theme:'auto'}},
  save(){disk.save(this.d)},
  get p(){return this.d.profiles.find(x=>x.id===this.d.active)||null},
  add(name,testDate,gearbox){
    const p={id:'p'+Date.now().toString(36)+rnd(1e6).toString(36),name,testDate:testDate||null,gearbox:gearbox||'manual',created:D.today(),
      goal:20,result:null,cards:{},ans:[],days:{},lessons:{},exams:[],running:null,reminder:{on:false,h:17,m:0,days:[1,1,1,1,1,1,1],nudge:true}};
    this.d.profiles.push(p);this.d.active=p.id;this.save();return p},
  remove(id){this.d.profiles=this.d.profiles.filter(p=>p.id!==id);if(this.d.active===id)this.d.active=this.d.profiles[0]?.id||null;this.save()}
};
const allowed=(p,id)=>{const f=Q[id].flag||'';return p.gearbox==='auto'?!f.includes('M'):!f.includes('A')};
/* ---------- answers and spaced repetition ---------- */
const GAP=[1,1,2,4,8,16];
function record(p,id,ok,today=D.today()){
  const c=p.cards[id]||(p.cards[id]={b:0,n:0,k:0,due:today});
  c.n++; if(ok)c.k++; c.b=ok?Math.min(5,c.b+1):0; c.due=D.add(today,GAP[c.b]);
  if(p.testDate&&c.due>=p.testDate&&D.diff(today,p.testDate)>1) c.due=D.add(p.testDate,-1);
  const d=p.days[today]||(p.days[today]={n:0,k:0}); d.n++; if(ok)d.k++;
  p.ans.push([today,Q[id].topic,ok?1:0]); if(p.ans.length>2000)p.ans.splice(0,p.ans.length-2000);
}
const dueCards=(p,today=D.today())=>Object.keys(p.cards).filter(id=>Q[id]&&allowed(p,id)&&p.cards[id].due<=today);
const unlearned=p=>LESSONS.filter(l=>!p.lessons[l.id]);
function studied(p){const s=new Set();LESSONS.forEach(l=>p.lessons[l.id]&&l.topic.forEach(t=>s.add(t)));return s}
/* Pick n questions: due first, then weak, then new, then the rest. */
function pick(p,n,topics,today=D.today()){
  const set=topics&&new Set(topics);
  const ids=shuffle(Object.keys(Q).filter(id=>allowed(p,id)&&(!set||set.has(Q[id].topic))));
  const rank=id=>{const c=p.cards[id];if(!c)return 2;if(c.due<=today)return 0;if(c.k/c.n<.7)return 1;return 3+c.b};
  const out=[],codes=new Set();
  for(const id of ids.sort((a,b)=>rank(a)-rank(b))){const c=Q[id].code;if(c&&codes.has(c))continue;c&&codes.add(c);out.push(id);if(out.length===n)break}
  return shuffle(out);
}
/* ---------- mock exam: 28 rules, 28 signs, 8 controls, spread over the topics ---------- */
function examIds(p){
  const out={};
  for(const s in SECTIONS){
    const topics=shuffle(Object.keys(TOPICS).filter(t=>TOPICS[t].s===s)),n=SECTIONS[s].n,used=new Set(),got=[];
    const pool={};topics.forEach(t=>pool[t]=shuffle(Object.keys(Q).filter(id=>Q[id].topic===t&&allowed(p,id))));
    let i=0;while(got.length<n){const t=topics[i++%topics.length],id=pool[t].pop();if(!id)continue;const c=Q[id].code;if(c&&used.has(c))continue;c&&used.add(c);got.push(id)}
    out[s]=shuffle(got);
  }
  return out;
}
function markExam(items,answers){
  const r={};for(const s in SECTIONS)r[s]=0;const wrong=[];
  items.forEach((it,i)=>{const ok=answers[i]!=null&&it.opts[answers[i]].ok;if(ok)r[Q[it.id].sec]++;else wrong.push(i)});
  return {s:r,pass:Object.keys(SECTIONS).every(s=>r[s]>=SECTIONS[s].pass),wrong};
}
/* ---------- progress ---------- */
function streak(p,today=D.today()){let n=0,d=today;if((p.days[d]?.n||0)<p.goal)d=D.add(d,-1);while((p.days[d]?.n||0)>=p.goal){n++;d=D.add(d,-1)}return n}
function bestStreak(p){let best=0,cur=0,prev=null;Object.keys(p.days).sort().forEach(d=>{if(p.days[d].n>=p.goal){cur=prev&&D.diff(prev,d)===1?cur+1:1;prev=d;best=Math.max(best,cur)}});return best}
function secStats(p,s){
  const a=p.ans.filter(x=>TOPICS[x[1]]?.s===s).slice(-50),ids=Object.keys(Q).filter(id=>Q[id].sec===s&&allowed(p,id));
  return {n:a.length,acc:a.length?a.reduce((t,x)=>t+x[2],0)/a.length:0,need:SECTIONS[s].pass/SECTIONS[s].n,seen:ids.filter(id=>p.cards[id]).length,total:ids.length};
}
function topicStats(p){return Object.keys(TOPICS).map(t=>{const a=p.ans.filter(x=>x[1]===t).slice(-20);return{t,n:a.length,acc:a.length?a.reduce((k,x)=>k+x[2],0)/a.length:null}})}
/* ---------- today's plan ---------- */
function plan(p,today=D.today()){
  const left=p.testDate?D.diff(today,p.testDate):null, span=left==null?35:left;
  const doneToday=LESSONS.filter(l=>p.lessons[l.id]===today).length, open=unlearned(p).length;
  const days=Math.max(1,span-6), quota=Math.min(6,Math.ceil((open+doneToday)/days));
  const steps=[];
  if(open+doneToday>0&&quota>0){const n=Math.min(quota,open+doneToday);steps.push({k:'lesson',n,have:Math.min(n,doneToday),done:doneToday>=n})}
  const due=dueCards(p,today).length;
  if(due>0&&Object.keys(p.lessons).length)steps.push({k:'review',n:due,done:false});
  const n=p.days[today]?.n||0; steps.push({k:'quiz',n:p.goal,have:Math.min(n,p.goal),done:n>=p.goal});
  const last=p.exams.length?p.exams[p.exams.length-1].date:null, ex=last===today;
  const gap=last?D.diff(last,today):99, every=span<=14?2:7, ready=open+doneToday<=LESSONS.length/2||span<=14;
  if(ex||(ready&&gap>=every&&span>0))steps.push({k:'exam',done:ex});
  return {left,steps,done:steps.every(s=>s.done)};
}
if(typeof module!=='undefined')module.exports={};
