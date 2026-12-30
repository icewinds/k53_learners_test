/* Screens. Each view returns HTML; buttons carry data-a="action" and data-v="value". */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;
const pct=x=>Math.round(x*100)+'%';
const plural=(n,w)=>n+' '+w+(n===1?'':'s');
const uri=s=>'data:image/svg+xml,'+encodeURIComponent(s);
const signImg=(c,alt='')=>`<img src="signs/${c}.svg" alt="${esc(alt)}">`;
const artSrc=a=>uri(a==='dash'?ART.dash(false):a==='dashA'?ART.dash(true):ART[a]);
const N=window.Android||null;
let stack=[],S=null,timer=null;               // history, current question session
const cur=()=>stack[stack.length-1];
function go(name,v){stack.push({name,v});draw(true)}
function tab(name){stack=[{name}];draw(true)}
function swap(name,v){stack[stack.length-1]={name,v};draw(true)}
function back(){
  if(cur().name==='exam'){swap('examPause');return true}
  if(cur().name==='examPause'){tab('home');return true}
  if(stack.length>1){stack.pop();draw(true);return true}
  if(Store.p&&cur().name!=='home'){tab('home');return true}
  return false}
window.appBack=()=>back();
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2800)}
function theme(){const t=Store.d.theme;document.documentElement.dataset.theme=t==='auto'?((N?N.night():matchMedia('(prefers-color-scheme:dark)').matches)?'dark':'light'):t;
  if(N)N.bars(document.documentElement.dataset.theme==='dark')}
function sync(){ // hand the phone what it needs to send reminders
  if(!N)return;const p=Store.p;if(!p){N.sync('{"on":false}');return}
  const g=Object.keys(p.days).filter(d=>p.days[d].n>=p.goal).sort().pop()||'';
  N.sync(JSON.stringify({...p.reminder,name:p.name,testDate:p.result==='pass'?'':p.testDate||'',goalDate:g,streak:streak(p)}))}
/* Updates of the installed app. Android calls appUpdate(state, detail, notes). */
let U=null;
const updateBox=()=>{if(!U)return'';const b=(t,d,btn)=>`<div class="card" id="upd" role="status" style="box-shadow:inset 0 0 0 2px var(--act)"><b>${t}</b><p class="mut sm" style="margin:3px 0 0">${d}</p>${btn?`<button class="btn" data-a="update">${btn}</button>`:''}</div>`;
  return U.s==='available'?b('Version '+esc(U.d)+' is ready',esc(U.n)+' Your profile and progress stay as they are.','Update now'):U.s==='downloading'?b('Downloading the update',`${esc(U.d)}% done`):U.s==='installing'?b('Installing the update','The app closes for a moment. Open it again when the update is done.'):
  U.s==='blocked'?b('Your phone blocked the update','Allow installs from K53 Ready to get updates.','Try again'):U.s==='cancelled'?b('Update not installed','You can install it whenever you are ready.','Update now'):b('The update did not work','Check your internet connection and try again.','Try again')};
window.appUpdate=(s,d,n)=>{if(s==='latest'||s==='offline'){toast(s==='latest'?'You have the latest version':'No connection. Try again later');return}
  U={s,d,n};const e=$('#upd');if(e)e.outerHTML=updateBox();else if(['home','settings'].includes(cur()?.name))draw()};
function persist(){Store.save();sync()}
const bar=(t,r='')=>`<div class="bar"><button class="ib" data-a="back" aria-label="Back">${ic('arrow-left')}</button><div class="t">${t}</div>${r}</div>`;
const item=(a,v,lead,b,sub,right=ic('chevron-right'))=>`<button class="item" data-a="${a}" data-v="${esc(v??'')}">${lead}<span class="g"><b>${b}</b>${sub?`<span>${sub}</span>`:''}</span>${right}</button>`;
const tick=on=>`<span class="tick ${on?'on':''}">${on?ic('check-bold'):''}</span>`;
const srow=(img,b,t,wide)=>`<div class="srow"><div class="plate ${wide?'wide':''}">${img}</div><div><b>${esc(b)}</b><span>${esc(t)}</span></div></div>`;
const daysText=n=>n===0?'today':n===1?'tomorrow':n+' days';

const getApp=`<a class="btn" href="k53-ready.apk" download>Download the Android app</a><p class="mut sm" style="margin-top:10px">Open the file after it downloads. Your phone will ask you to allow installs from your browser.</p>`;
const V={
/* ---------- set up ---------- */
setup(v){const first=!Store.d.profiles.length,s=v||{};return `${first?`<div class="board"><div><div class="row top"><span>Get ready for your learner’s test</span></div><div class="row"><span>A little every day</span><b>20 min</b></div><div class="row"><span>Works without internet</span><b>Always</b></div></div></div>`:bar('New learner')}
<h1>${first?'Create your profile':'Add a learner'}</h1>
<form id="setup" novalidate><div class="fld"><label for="nm">Your first name</label><input class="inp" id="nm" maxlength="24" autocomplete="given-name" value="${esc(s.name||'')}"><div class="err" id="e1" hidden>Type a name so that we know whose progress this is.</div></div>
<div class="fld"><label for="dt">Test date</label><input class="inp" id="dt" type="date" min="${D.today()}" value="${s.date||''}"><div class="err" id="e2" hidden>Choose today or a later date.</div><p class="mut sm" style="margin-top:7px">Not booked yet? Leave this empty and add it later. You can change it at any time.</p></div>
<div class="fld"><span class="lab">Vehicle: car (Code 2)</span><div class="seg" id="gb">${[['manual','Manual'],['auto','Automatic']].map(([k,t])=>`<button type="button" data-a="seg" data-v="${k}" aria-pressed="${k==='manual'}">${t}</button>`).join('')}</div></div>
<button class="btn" type="submit">Create profile</button></form><p class="mut sm" style="margin-top:14px">Your profile and progress stay on this phone.</p>${first?'<button class="btn alt" data-a="go" data-v="moveIn">I already have a progress code</button>':''}`},
reminders0(){const r=Store.p.reminder;if(!N)return `<h1>Want a daily reminder?</h1><p>Reminders need the Android app. In the browser you can use everything else, but it cannot remind you.</p>${getApp}<button class="btn alt" data-a="remSkip">Continue in the browser</button>`;return `<h1>When should we remind you?</h1><p>Choose a time when you usually have 20 quiet minutes. If you have already finished for the day, you will not be disturbed.</p>
<div class="fld"><label for="rt">Daily reminder</label><input class="inp" id="rt" type="time" value="${hm(r)}"></div><button class="btn" data-a="remOn">${ic('bell')}Turn on reminders</button><button class="btn alt" data-a="remSkip">Not now</button>`},
/* ---------- today ---------- */
home(){const p=Store.p,pl=plan(p),st=streak(p),hour=new Date().getHours();
  const L=pl.left, over=L!=null&&L<0;
  const board=`<div class="board"><div><div class="row top"><span>${p.result==='pass'?'Learner’s passed!':'Learner’s test'}</span><b>${p.result==='pass'?'':L==null?'No date':over?'Done?':daysText(L)}</b></div>
  ${Object.keys(SECTIONS).map(s=>{const x=secStats(p,s);return `<div class="row"><span>${SECTIONS[s].t}</span>${x.n<10?'<span class="n">no score yet</span>':`<b>${pct(x.acc)}</b>`}</div>`}).join('')}</div></div>`;
  if(over&&p.result!=='pass')return board+`<h1>How did it go, ${esc(p.name)}?</h1><p>Your test date was ${D.nice(p.testDate)}.</p><button class="btn" data-a="passed">I passed</button><button class="btn alt" data-a="retry">I need to write again</button><button class="btn alt" data-a="go" data-v="settings">The date was wrong</button>`;
  const run=p.running?`<div class="list">${item('resume','',ic('timer-outline','lead'),'Continue your mock test',Math.ceil(p.running.left/60)+' minutes left')}</div>`:'';
  const T={lesson:s=>['Learn '+plural(s.n,'lesson'),s.done?'Done':s.have?`${s.have} of ${s.n} done. Next: ${unlearned(p)[0]?.t||''}`:'Next: '+(unlearned(p)[0]?.t||'')],
    review:s=>['Review '+plural(s.n,'question'),'Ones you are due to see again'],quiz:s=>[`Answer ${s.n} questions today`,s.done?'Daily goal reached':s.have?`${s.have} of ${s.n} answered`:'Your daily goal'],exam:s=>['Write a mock test',s.done?'Done for today':'64 questions, like the real test']};
  const tip=L===0?'<div class="tip">Today is the day. Read every question twice, and do not rush.</div>':L===1?'<div class="tip">Your test is tomorrow. Do a light review, pack your documents and sleep early.</div>':'';
  return board+updateBox()+run+tip+`<h1>${hour<12?'Good morning':hour<18?'Good afternoon':'Good evening'}, ${esc(p.name)}</h1>
  <div class="list">${pl.steps.map(s=>{const [b,t]=T[s.k](s);return item('step',s.k,tick(s.done),b,esc(t))}).join('')}</div>
  ${pl.done?`<div class="fb"><b>All done for today</b>Come back tomorrow to keep your streak going.</div>`:''}
  <div class="card" style="display:flex;align-items:center;gap:14px"><span style="color:var(--act)">${ic('fire')}</span><div style="flex:1"><b>${st?plural(st,'day')+' in a row':'Start your streak today'}</b><div class="mut sm">Answer ${p.goal} questions a day to keep it going</div></div></div>
  <div class="list">${item('go','testday',ic('card-account-details','lead'),'Test day checklist','What to bring and what to expect')}${item('go','settings',ic('cog','lead'),'Profile and settings',p.testDate?'Test date: '+D.nice(p.testDate):'Add your test date')}</div>`},
testday(){const l=['Your South African ID book or smart ID card (or passport and permit)','Proof of your booking and the fee, or the receipt','ID photos, if your centre asks for them','Proof of address','Your glasses or contact lenses, if you wear them. There is an eye test.'];
  return bar('Test day')+`<h2>What to bring</h2><ul class="pts">${l.map(x=>`<li>${x}</li>`).join('')}</ul><div class="tip">Centres differ. Phone yours a week before to check the documents, the fee and how to pay.</div>
  <h2>How it works</h2><ul class="pts"><li>64 multiple-choice questions: 28 on rules, 28 on signs and 8 on controls.</li><li>You need 22, 23 and 6 correct. You must pass all three parts.</li><li>Allow about an hour for the test, and the whole morning at the centre.</li><li>Many centres use computers and show your result at once.</li></ul>
  <h2>While you write</h2><ul class="pts"><li>Read the question and every option before you choose.</li><li>Look for words such as “only”, “never” and “except”.</li><li>Skip hard questions and come back to them.</li><li>Answer everything. A guess is better than a blank.</li></ul>`},
/* ---------- learn ---------- */
learn(){const p=Store.p,n=LESSONS.filter(l=>p.lessons[l.id]).length;return `<h1>Learn</h1><div class="card"><div class="srow2"><span>${n} of ${LESSONS.length} lessons done</span></div><div class="mwrap"><div class="meter"><i style="width:${n/LESSONS.length*100}%"></i></div></div></div>
  <div class="list">${item('go','library',ic('octagon','lead'),'All signs and markings','Look up any sign')}</div>
  <div class="list">${LESSONS.map((l,i)=>item('lesson',l.id,tick(p.lessons[l.id]),`${i+1}. ${l.t}`,TOPICS[l.topic[0]].t===l.t?'':SECTIONS[TOPICS[l.topic[0]].s].t)).join('')}</div>`},
lesson(id){const l=LESSONS.find(x=>x.id===id),p=Store.p;const B=b=>{
    if(b.p)return `<p>${b.p}</p>`;if(b.h)return `<h3>${b.h}</h3>`;if(b.t)return `<div class="tip">${b.t}</div>`;
    if(b.l)return `<ul class="pts">${b.l.map(x=>`<li>${x}</li>`).join('')}</ul>`;
    if(b.f)return `<div class="facts">${b.f.map(x=>`<div><b>${x[0]}</b>${x[1]}</div>`).join('')}</div>`;
    if(b.dash)return `<div class="qimg art dash"><img src="${artSrc(p.gearbox==='auto'?'dashA':'dash')}" alt="Numbered drawing of the controls in a car"></div>`;
    const s=b.s||(b.all&&Object.keys(SIGNS).filter(c=>b.all.includes(SIGNS[c][1])));if(s)return s.map(c=>srow(signImg(c),SIGNS[c][2],SIGNS[c][3])).join('');
    return Object.keys(MARKS).filter(c=>b.allm.includes(MARKS[c][1])).map(c=>srow(`<img src="${artSrc(c)}" alt="">`,MARKS[c][2],MARKS[c][3],1)).join('')};
  return bar(SECTIONS[TOPICS[l.topic[0]].s].t)+`<h1>${l.t}</h1>${l.b.map(B).join('')}<div class="stick"><button class="btn" data-a="check" data-v="${l.id}">Check what you learned</button></div>`},
library(v){const q=(v||'').toLowerCase(),fam=['sctl','scmd','spro','sres','swrd','swhz','sinf','srob','smrk'];
  const all=[...Object.keys(SIGNS).map(c=>[c,SIGNS[c],0]),...Object.keys(MARKS).map(c=>[c,MARKS[c],1])].filter(x=>!q||(x[1][2]+' '+x[1][3]+' '+x[0]).toLowerCase().includes(q));
  return bar('Signs and markings')+`<input class="inp" id="find" type="search" placeholder="Search, for example “parking”" aria-label="Search signs" value="${esc(v||'')}"><div id="lib">${fam.map(f=>{const r=all.filter(x=>x[1][0]===f);return r.length?`<h2>${TOPICS[f].t}</h2><div class="sgrid">${r.map(([c,s,m])=>`<button data-a="sign" data-v="${c}"><span class="plate">${m?`<img src="${artSrc(c)}" alt="">`:signImg(c)}</span>${esc(s[2])}</button>`).join('')}</div>`:''}).join('')||'<p style="margin-top:20px">No signs match. Try a shorter word.</p>'}</div>`},
sign(c){const m=!SIGNS[c],s=m?MARKS[c]:SIGNS[c];return bar(TOPICS[s[0]].t)+`<div class="card"><div class="qimg ${m?'art':''}" style="margin:8px 0"><div class="${m?'':'plate'}">${m?`<img src="${artSrc(c)}" alt="">`:signImg(c)}</div></div><h1>${esc(s[2])}</h1><p>${esc(s[3])}</p>${m?'':`<p class="mut sm" style="margin:0">Sign number ${c.replace(/-(\d+)$/,'')}</p>`}</div>`},
/* ---------- practise ---------- */
practice(){const p=Store.p,due=dueCards(p).length,ts=topicStats(p),weak=ts.filter(x=>x.n>=5&&x.acc<.8).length;
  const row=t=>{const x=ts.find(y=>y.t===t);return item('topic',t,'',TOPICS[t].t,x.n?`${pct(x.acc)} correct lately`:'Not started')};
  return `<h1>Practise</h1><button class="btn" data-a="mixed">Mixed practice: 20 questions</button>
  <div class="list" style="margin-top:14px">${item('review','',ic('refresh','lead'),'Review',due?plural(due,'question')+' due today':'Nothing due right now')}${item('weak','',ic('target','lead'),'Weak spots',weak?plural(weak,'topic')+' below 80%':'Answer more questions to find them')}${item('go','examIntro',ic('clipboard-check-outline','lead'),'Mock test','64 questions, like the real test')}</div>
  ${Object.keys(SECTIONS).map(s=>`<h2>${SECTIONS[s].t}</h2><div class="list">${Object.keys(TOPICS).filter(t=>TOPICS[t].s===s).map(row).join('')}</div>`).join('')}`},
quiz(){const it=S.items[S.i],a=S.ans,done=a!=null;
  return `<div class="bar"><button class="ib" data-a="back" aria-label="Stop practice">${ic('close')}</button><div class="t"><div class="meter" role="progressbar" aria-valuenow="${S.i+1}" aria-valuemax="${S.items.length}" aria-label="Progress"><i style="width:${(S.i+(done?1:0))/S.items.length*100}%"></i></div></div><span class="mut sm">${S.i+1} of ${S.items.length}</span></div>
  ${question(it,a,true)}${done?`<div class="fb ${it.opts[a].ok?'':'no'}" role="status"><b>${it.opts[a].ok?'Correct':'Not quite'}</b>${it.pics?`The sign you want is “${esc(SIGNS[Q[it.id].code][2])}”. `:''}${esc(it.why)}</div><div class="stick"><button class="btn" data-a="next" id="nx">${S.i+1<S.items.length?'Next question':'See result'}</button></div>`:''}`},
quizEnd(){const n=S.total,k=S.right,p=Store.p,d=p.days[D.today()]?.n||0,l=S.lesson&&LESSONS.find(x=>x.id===S.lesson);const nx=l&&unlearned(p)[0];
  return `<div class="verdict"><h1>${k} of ${n} correct</h1><p>${l?(S.passed?'Lesson completed.':'Get at least 70% to complete this lesson. Read it once more and try again.'):k===n?'Perfect score.':'The ones you missed will come back tomorrow.'}</p></div>
  <div class="card"><div class="srow2"><span>Today’s goal</span><em>${Math.min(d,p.goal)} of ${p.goal}</em></div><div class="mwrap"><div class="meter"><i style="width:${Math.min(100,d/p.goal*100)}%"></i></div></div></div>
  ${S.missed.length?`<h2>Look at these again</h2>${S.missed.map(missRow).join('')}`:''}
  ${l&&!S.passed?`<button class="btn" data-a="lesson" data-v="${l.id}">Read the lesson again</button>`:nx?`<button class="btn" data-a="lesson" data-v="${nx.id}">Next lesson: ${nx.t}</button>`:l?'':'<button class="btn" data-a="mixed">Practise more</button>'}<button class="btn alt" data-a="tab" data-v="home">Back to today</button>`},
/* ---------- mock test ---------- */
examIntro(){const p=Store.p;return bar('Mock test')+`<h1>Write it like the real one</h1><div class="facts">${Object.keys(SECTIONS).map(s=>`<div><b>${SECTIONS[s].pass} / ${SECTIONS[s].n}</b>${SECTIONS[s].t}</div>`).join('')}</div>
  <ul class="pts"><li>You have 60 minutes.</li><li>You must pass all three parts.</li><li>You see your answers only at the end.</li><li>You can skip questions, flag them and come back.</li></ul><button class="btn" data-a="examStart">${p.running?'Start a new test':'Start'}</button>${p.running?'<button class="btn alt" data-a="resume">Continue the test you started</button>':''}
  ${p.exams.length?`<h2>Earlier tests</h2>${examList(p)}`:''}`},
exam(){const r=Store.p.running,i=r.i,it=r.items[i],s=Q[it.id].sec;
  return `<div class="bar"><button class="ib" data-a="back" aria-label="Pause test">${ic('close')}</button><div class="t">${SECTIONS[s].t}<div class="mut sm" style="font-weight:400">Question ${i+1} of ${r.items.length}</div></div><span id="clock" style="font-weight:700;font-variant-numeric:tabular-nums">${mmss(r.left)}</span><button class="ib r" data-a="flag" aria-label="Flag this question" aria-pressed="${!!r.flag[i]}" style="${r.flag[i]?'color:var(--red)':''}">${ic(r.flag[i]?'flag':'flag-outline')}</button></div>
  ${question(it,r.ans[i],false)}<div class="stick"><div class="seg"><button class="btn alt" style="border:0" data-a="exPrev" ${i?'':'disabled'}>Back</button><button class="btn" style="border:0;background:var(--act)" data-a="exNext">${i+1<r.items.length?(r.ans[i]==null?'Skip':'Next'):'Finish'}</button></div><button class="btn alt" style="box-shadow:none;min-height:44px;margin-top:4px" data-a="examPauseGo">See all questions</button></div>`},
examPause(){const r=Store.p.running,n=r.ans.filter(x=>x!=null).length;return bar('Your answers')+`<h1>${n} of ${r.items.length} answered</h1><p>${mmss(r.left)} minutes left. The clock is paused while you are here.</p><div class="card"><div class="dots">${r.items.map((_,i)=>`<button class="${r.ans[i]!=null?'a':''} ${r.flag[i]?'fl':''}" data-a="exJump" data-v="${i}" aria-label="Question ${i+1}${r.ans[i]!=null?', answered':''}${r.flag[i]?', flagged':''}">${i+1}</button>`).join('')}</div></div>
  <button class="btn" data-a="resume">Continue</button><button class="btn alt" data-a="examFinish">Hand in ${n<r.items.length?`with ${r.items.length-n} unanswered`:'test'}</button>`},
examResult(k){const e=Store.p.exams[k];return bar('Mock test, '+D.nice(e.date,{day:'numeric',month:'long'}))+`<div class="verdict ${e.pass?'':'no'}"><h1>${e.pass?'You passed':'Not a pass yet'}</h1><p>${e.pass?'You reached the pass mark in all three parts.':'You need the pass mark in every part. Work on: '+Object.keys(SECTIONS).filter(s=>e.s[s]<SECTIONS[s].pass).map(s=>SECTIONS[s].t.toLowerCase()).join(', ')+'.'}</p></div>
  <div class="card">${Object.keys(SECTIONS).map(s=>meter(SECTIONS[s].t,e.s[s]/SECTIONS[s].n,SECTIONS[s].pass/SECTIONS[s].n,`${e.s[s]} of ${SECTIONS[s].n}, need ${SECTIONS[s].pass}`)).join('')}</div>
  ${e.miss?.length?`<h2>What you missed</h2>${e.miss.map(missRow).join('')}`:''}<button class="btn" data-a="tab" data-v="home">Back to today</button>`},
/* ---------- progress ---------- */
progress(){const p=Store.p,td=D.today(),n=Object.values(p.days).reduce((a,x)=>a+x.n,0);
  const first=D.p(td.slice(0,8)+'01'),off=(first.getDay()+6)%7,len=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();
  const cal='MTWTFSS'.split('').map(x=>`<span>${x}</span>`).join('')+'<b></b>'.repeat(off)+Array.from({length:len},(_,i)=>{const d=td.slice(0,8)+String(i+1).padStart(2,'0'),x=p.days[d]?.n||0,t=d===p.testDate;return `<i class="${t?'x':x>=p.goal?'f':x?'p':''}" title="${x} answered">${i+1}</i>`}).join('');
  const ts=topicStats(p).filter(x=>x.n>=3).sort((a,b)=>a.acc-b.acc);
  return `<h1>Progress</h1><div class="facts"><div><b>${plural(streak(p),'day')}</b>streak now</div><div><b>${plural(bestStreak(p),'day')}</b>best streak</div><div><b>${n}</b>questions answered</div></div>
  <h2>Are you ready?</h2><div class="card">${Object.keys(SECTIONS).map(s=>{const x=secStats(p,s);return meter(SECTIONS[s].t,x.n<10?0:x.acc,x.need,x.n<10?'Answer 10 to see this':`${pct(x.acc)}, need ${pct(x.need)}`)+`<div class="mut sm" style="margin-bottom:14px">${x.seen} of ${x.total} questions seen</div>`}).join('')}<p class="mut sm" style="margin:0">Based on your last 50 answers in each part. The black line is the pass mark.</p></div>
  <h2>${D.nice(td,{month:'long',year:'numeric'})}</h2><div class="card"><div class="cal">${cal}</div><p class="mut sm" style="margin:12px 0 0">Filled: goal reached. Outlined: some practice.${p.testDate&&p.testDate.slice(0,7)===td.slice(0,7)?' Yellow: test day.':''}</p></div>
  <h2>Mock tests</h2>${p.exams.length?examList(p):'<div class="card"><p>You have not written one yet.</p><button class="btn alt" data-a="go" data-v="examIntro">Write a mock test</button></div>'}
  ${ts.length?`<h2>Topics, weakest first</h2><div class="card">${ts.map(x=>meter(TOPICS[x.t].t,x.acc,null,pct(x.acc))).join('')}</div>`:''}
  <button class="btn alt" data-a="share">${ic('share-variant')}Share my progress</button>`},
/* ---------- settings ---------- */
settings(){const p=Store.p,r=p.reminder,seg=(id,o,c)=>`<div class="seg">${o.map(([k,t])=>`<button data-a="${id}" data-v="${k}" aria-pressed="${String(c)===String(k)}">${t}</button>`).join('')}</div>`;
  const ok=!N||N.canNotify();
  return bar('Profile and settings')+`<div class="card"><div class="fld"><label for="sn">Name</label><input class="inp" id="sn" maxlength="24" value="${esc(p.name)}"></div>
  <div class="fld"><label for="sd">Test date</label><input class="inp" id="sd" type="date" min="${D.today()}" value="${p.testDate||''}"></div>
  <div class="fld"><span class="lab">Car</span>${seg('gear',[['manual','Manual'],['auto','Automatic']],p.gearbox)}</div>
  <div><span class="lab">Questions a day</span>${seg('goal',[[10,'10'],[20,'20'],[30,'30'],[50,'50']],p.goal)}</div></div>
  <h2>Reminders</h2><div class="card">${!N?`<p>Reminders need the Android app.</p>${getApp}`:`<div class="srow2" style="align-items:center"><span id="lr">Daily reminder</span><button class="sw" role="switch" aria-labelledby="lr" aria-checked="${r.on}" data-a="remToggle"></button></div>
  ${r.on?`${ok?'':`<p class="err">Notifications are blocked for this app on your phone.</p><button class="btn alt" data-a="askNotify">Allow notifications</button>`}
  <div class="fld" style="margin-top:16px"><label for="st">Time</label><input class="inp" id="st" type="time" value="${hm(r)}"></div>
  <div class="fld"><span class="lab">Days</span><div class="seg" style="gap:5px">${['M','T','W','T','F','S','S'].map((d,i)=>`<button data-a="day" data-v="${i}" aria-pressed="${!!r.days[i]}" aria-label="${['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'][i]}">${d}</button>`).join('')}</div></div>
  <div class="srow2" style="align-items:center"><span id="ln">Second nudge at 20:00 <em style="display:block">Only if you have not practised yet</em></span><button class="sw" role="switch" aria-labelledby="ln" aria-checked="${r.nudge}" data-a="nudge"></button></div>
  <button class="btn alt" style="margin-top:16px" data-a="testNote">Send a test reminder</button><p class="mut sm" style="margin:12px 0 0">Reminders may arrive a few minutes late. If they do not arrive at all, open your phone’s battery settings and allow this app to run in the background.</p>`:''}`}</div>
  <h2>Appearance</h2><div class="card">${seg('theme',[['auto','Same as phone'],['light','Light'],['dark','Dark']],Store.d.theme)}</div>
  <h2>Learners on this phone</h2><div class="list">${Store.d.profiles.map(x=>item('switch',x.id,ic('account-circle','lead'),esc(x.name),x.testDate?'Test: '+D.nice(x.testDate):'No test date yet',x.id===p.id?ic('check-bold'):ic('chevron-right'))).join('')}${item('go','setup',ic('plus','lead'),'Add a learner','')}</div>
  <h2>Move your progress</h2><div class="list">${item('go','moveOut','','Copy my progress','To use it on another phone or in the app')}${item('go','moveIn','','Paste progress','From another phone or the browser')}</div>
  <h2>About</h2>${updateBox()}<div class="card sm"><p>K53 Ready is a study aid. It is not an official app of the RTMC or the Department of Transport, and its questions are not the official test questions.</p><p>The content follows the NaTIS learner’s manuals and the National Road Traffic Regulations, checked in December 2026. Laws change, so check with your testing centre if you are unsure.</p><p style="margin:0">Sign drawings: Wikimedia Commons and @road-signs/za (MIT). Font: Overpass (OFL). Icons: Material Design Icons (Apache 2.0). Version ${N?N.version():'for browsers'}.</p>${N?'<button class="btn alt" data-a="checkUpdate">Check for updates</button>':''}</div>
  <button class="btn red" data-a="go" data-v="remove">Delete ${esc(p.name)}’s profile</button>`},
moveOut(){return bar('Copy my progress')+`<p>Copy this code and paste it on the other phone, or in the app, under Profile and settings, Paste progress.</p><textarea class="inp" id="code" rows="6" readonly aria-label="Progress code">${packOut(Store.p)}</textarea><button class="btn" data-a="copy">Copy code</button>`},
moveIn(){return bar('Paste progress')+`<p>Paste the code here. It is added as a new learner, so nothing on this phone is lost.</p><textarea class="inp" id="code" rows="6" aria-label="Progress code"></textarea><div class="err" id="e3" hidden>This code is not complete. Copy it again and paste all of it.</div><button class="btn" data-a="importGo">Add progress</button>`},
remove(){const p=Store.p;return bar('Delete profile')+`<h1>Delete ${esc(p.name)}’s profile?</h1><p>This removes the test date and all progress for ${esc(p.name)} from this phone. You cannot undo it.</p><button class="btn red" data-a="reallyRemove">Delete profile and progress</button><button class="btn" data-a="back">Keep it</button>`}
};
const hm=r=>String(r.h).padStart(2,'0')+':'+String(r.m).padStart(2,'0');
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const meter=(t,v,need,txt)=>`<div style="margin-bottom:10px"><div class="srow2"><span>${t}</span><em>${txt}</em></div><div class="mwrap"><div class="meter"><i style="width:${v*100}%"></i></div>${need?`<u style="left:${need*100}%"></u>`:''}</div></div>`;
const examList=p=>`<div class="list">${p.exams.map((e,k)=>[e,k]).reverse().slice(0,10).map(([e,k])=>item('examOpen',k,tick(e.pass),e.pass?'Passed':'Not passed',`${D.nice(e.date,{day:'numeric',month:'short'})}: rules ${e.s.rules}, signs ${e.s.signs}, controls ${e.s.controls}`)).join('')}</div>`;
function missRow(id){const q=Q[id];if(!q)return'';if(q.kind==='text')return `<div class="card"><b>${esc(q.q)}</b><div style="color:var(--ok);font-weight:700;margin:5px 0">${esc(q.opts[0])}</div><span class="mut sm">${esc(q.why)}</span></div>`;
  const m=q.kind==='mark',s=m?MARKS[q.code]:SIGNS[q.code];return srow(m?`<img src="${artSrc(q.code)}" alt="">`:signImg(q.code),s[2],s[3],m)}
function question(it,a,show){const done=show&&a!=null;
  const cls=(o,i)=>done?(o.ok?'good':i===a?'bad':''):(i===a?'sel':''),mark=(o,i)=>done&&o.ok?ic('check-bold'):done&&i===a?ic('close'):'ABC'[i];
  const img=it.img?`<div class="qimg"><div class="plate">${signImg(it.img,'Road sign')}</div></div>`:it.art?`<div class="qimg art ${it.art.startsWith('dash')?'dash':''}"><img src="${artSrc(it.art)}" alt="${it.art.startsWith('dash')?'Numbered drawing of the controls in a car':'Drawing for this question'}"></div>`:'';
  return img+`<h1 class="q" tabindex="-1">${esc(it.q)}</h1><div class="${it.pics?'pics':''}">${it.opts.map((o,i)=>`<button class="opt ${cls(o,i)}" data-a="ans" data-v="${i}" ${done?'disabled style="opacity:1"':''} ${show?'':`aria-pressed="${i===a}"`} aria-label="${'ABC'[i]}${it.pics?'':': '+esc(o.t)}${done&&o.ok?', correct answer':''}">${it.pics?`<span class="plate">${signImg(o.t)}</span>`:''}<span class="l">${mark(o,i)}</span>${it.pics?'':`<span>${esc(o.t)}</span>`}</button>`).join('')}</div>`}
/* ---------- drawing ---------- */
const TABS=[['home','Today','home'],['learn','Learn','book-open-variant'],['practice','Practise','target'],['progress','Progress','chart-line']];
function draw(top){const c=cur(),nav=TABS.some(t=>t[0]===c.name)&&Store.p;
  clearInterval(timer);if(c.name==='exam')timer=setInterval(tickClock,1000);
  $('#app').innerHTML=V[c.name](c.v);$('#app').className=nav?'':'full';
  $('#nav').hidden=!nav;if(nav)$('#nav').innerHTML=TABS.map(([k,t,i])=>`<button data-a="tab" data-v="${k}" ${k===c.name?'aria-current="page"':''}>${ic(i)}${t}</button>`).join('');
  if(top)scrollTo(0,0)}
function tickClock(){const r=Store.p?.running;if(!r||document.hidden)return;r.left--;const e=$('#clock');if(e)e.textContent=mmss(Math.max(0,r.left));if(r.left%15===0)Store.save();if(r.left<=0){finishExam();toast('Time is up')}}
/* ---------- practice sessions ---------- */
function start(ids,o={}){if(!ids.length){toast('Nothing to practise here right now');return}
  const auto=Store.p.gearbox==='auto';S={items:ids.map(id=>makeItem(id,auto)),i:0,ans:null,right:0,missed:[],total:ids.length,...o};stack=stack.filter(x=>!['quiz','quizEnd','lesson'].includes(x.name));if(!stack.length)stack=[{name:'home'}];go('quiz')}
function finishExam(){const p=Store.p,r=p.running;clearInterval(timer);const m=markExam(r.items,r.ans),td=D.today();
  r.items.forEach((it,i)=>record(p,it.id,r.ans[i]!=null&&it.opts[r.ans[i]].ok,td));
  p.exams.push({date:td,s:m.s,pass:m.pass,secs:3600-r.left,miss:m.wrong.map(i=>r.items[i].id)});p.running=null;persist();
  stack=[{name:'home'},{name:'examResult',v:p.exams.length-1}];draw(true)}
function reviewIds(p){const s=new Set(),o=[];for(const id of shuffle(dueCards(p))){const c=Q[id].code;if(c&&s.has(c))continue;c&&s.add(c);o.push(id);if(o.length===20)break}return o}
function remOn(){const p=Store.p;p.reminder.on=true;persist();if(N&&!N.canNotify())N.askNotify()}
/* Move a profile as text. Everything read back in is checked, because it can come from anywhere. */
const packOut=p=>'K53:'+btoa(unescape(encodeURIComponent(JSON.stringify({n:p.name,t:p.testDate,g:p.gearbox,goal:p.goal,c:Object.entries(p.cards).map(([k,c])=>[k,c.b,c.n,c.k,c.due]),a:p.ans.slice(-400),d:Object.entries(p.days).map(([k,d])=>[k,d.n,d.k]),l:p.lessons,e:p.exams.slice(-20)}))));
function packIn(txt){
  const m=txt.trim().replace(/\s+/g,'');if(!m.startsWith('K53:'))throw 0;
  const o=JSON.parse(decodeURIComponent(escape(atob(m.slice(4))))),day=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x),num=x=>Number.isInteger(x)&&x>=0;
  if(typeof o.n!=='string'||!o.n.trim())throw 0;
  const p=Store.add(o.n.trim().slice(0,24),day(o.t)?o.t:null,o.g==='auto'?'auto':'manual');
  if([10,20,30,50].includes(o.goal))p.goal=o.goal;
  for(const [k,b,n,c,due] of o.c||[])if(Q[k]&&num(b)&&b<6&&num(n)&&num(c)&&day(due))p.cards[k]={b,n,k:c,due};
  p.ans=(o.a||[]).filter(x=>day(x[0])&&TOPICS[x[1]]).map(x=>[x[0],x[1],x[2]?1:0]);
  for(const [k,n,c] of o.d||[])if(day(k)&&num(n)&&num(c))p.days[k]={n,k:c};
  LESSONS.forEach(l=>{if(day(o.l?.[l.id]))p.lessons[l.id]=o.l[l.id]});
  p.exams=(o.e||[]).filter(e=>day(e.date)&&Object.keys(SECTIONS).every(s=>num(e.s?.[s]))).map(e=>({date:e.date,s:{rules:e.s.rules,signs:e.s.signs,controls:e.s.controls},pass:!!e.pass,secs:0,miss:(e.miss||[]).filter(id=>Q[id])}));
  persist();return p}
const A={
  copy:()=>{const t=$('#code');t.focus();t.select();t.setSelectionRange(0,t.value.length);toast(document.execCommand('copy')?'Copied':'Select the text and copy it')},
  importGo:()=>{const n=Store.d.profiles.length,was=Store.d.active;try{packIn($('#code').value);tab('home');toast('Progress added')}catch(e){Store.d.profiles.length=n;Store.d.active=was;Store.save();$('#e3').hidden=false}},
  back:()=>back(),tab,go:v=>go(v),
  seg:(v,e)=>e.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===e)),
  remOn:()=>{setTime($('#rt').value);remOn();tab('home')},remSkip:()=>tab('home'),
  step:k=>k==='lesson'?(unlearned(Store.p)[0]?go('lesson',unlearned(Store.p)[0].id):tab('learn')):k==='review'?A.review():k==='exam'?go('examIntro'):A.mixed(),
  lesson:v=>{stack=stack.filter(x=>!['quizEnd','lesson'].includes(x.name));go('lesson',v)},
  check:v=>{const l=LESSONS.find(x=>x.id===v),p=Store.p;let ids;const codes=l.b.flatMap(b=>b.s||[...Object.keys(SIGNS).filter(c=>b.all?.includes(SIGNS[c][1])),...Object.keys(MARKS).filter(c=>b.allm?.includes(MARKS[c][1]))]);
    if(codes.length&&!['l04','l22'].includes(v)){const own=shuffle(codes).slice(0,8).map(c=>MARKS[c]?'ma-'+c:(rnd(3)?'sa-':'sb-')+c);const txt=shuffle(l.topic.flatMap(t=>(BANK[t]||[]).map((_,i)=>t+'-'+(i+1)))).slice(0,2);ids=shuffle([...own,...txt])}
    else ids=pick(p,10,l.topic);start(ids,{lesson:v})},
  review:()=>start(reviewIds(Store.p)),
  mixed:()=>{const p=Store.p,t=studied(p);start(pick(p,20,t.size>=3?[...t]:null))},
  weak:()=>{const t=topicStats(Store.p).filter(x=>x.n>=5&&x.acc<.8).map(x=>x.t);t.length?start(pick(Store.p,20,t)):toast('No weak spots found yet')},
  topic:t=>start(pick(Store.p,15,[t])),
  sign:v=>go('sign',v),
  ans:v=>{v=+v;if(cur().name==='exam'){const r=Store.p.running;r.ans[r.i]=v;Store.save();draw();return}
    if(S.ans!=null)return;S.ans=v;const it=S.items[S.i],ok=it.opts[v].ok,p=Store.p,was=(p.days[D.today()]?.n||0)>=p.goal;record(p,it.id,ok);if(ok)S.right++;else if(!S.missed.includes(it.id))S.missed.push(it.id);
    persist();if(N)N.buzz(ok);draw();$('.fb').scrollIntoView({block:'nearest'});$('#nx').focus({preventScroll:true});if(!was&&p.days[D.today()].n>=p.goal)toast('Daily goal reached. Well done!')},
  next:()=>{if(S.i+1<S.items.length){S.i++;S.ans=null;draw(true);return}
    if(S.lesson){S.passed=S.right/S.total>=.7;if(S.passed&&!Store.p.lessons[S.lesson])Store.p.lessons[S.lesson]=D.today();persist()}swap('quizEnd')},
  examStart:()=>{const p=Store.p,e=examIds(p),ids=[...e.rules,...e.signs,...e.controls];p.running={items:ids.map(id=>makeItem(id,p.gearbox==='auto')),ans:ids.map(()=>null),flag:{},i:0,left:3600};Store.save();stack=[{name:'home'}];go('exam')},
  resume:()=>{stack=[{name:'home'}];go('exam')},
  exNext:()=>{const r=Store.p.running;if(r.i+1<r.items.length){r.i++;Store.save();draw(true)}else swap('examPause')},
  exPrev:()=>{const r=Store.p.running;if(r.i){r.i--;draw(true)}},exJump:v=>{Store.p.running.i=+v;swap('exam')},
  flag:()=>{const r=Store.p.running;r.flag[r.i]=!r.flag[r.i];Store.save();draw()},examPauseGo:()=>swap('examPause'),examFinish:()=>finishExam(),
  examOpen:v=>go('examResult',+v),
  gear:v=>{Store.p.gearbox=v;persist();draw()},goal:v=>{Store.p.goal=+v;persist();draw()},theme:v=>{Store.d.theme=v;Store.save();theme();draw()},
  remToggle:()=>{const r=Store.p.reminder;if(r.on){r.on=false;persist()}else remOn();draw()},nudge:()=>{const r=Store.p.reminder;r.nudge=!r.nudge;persist();draw()},
  day:v=>{const d=Store.p.reminder.days;d[+v]=d[+v]?0:1;persist();draw()},askNotify:()=>N&&N.askNotify(),
  testNote:()=>{if(!N)toast('Reminders work in the Android app');else if(!N.canNotify())N.askNotify();else{sync();N.testNote()}},
  switch:v=>{Store.d.active=v;persist();tab('home')},reallyRemove:()=>{Store.remove(Store.d.active);sync();Store.p?tab('home'):tab('setup')},
  passed:()=>{Store.p.result='pass';persist();draw(true)},retry:()=>{Store.p.testDate=null;persist();go('settings')},
  update:()=>N.installUpdate(),checkUpdate:()=>N.checkUpdate(),
  share:()=>{const p=Store.p,t=summary(p);if(N)N.share(t);else if(navigator.share)navigator.share({text:t}).catch(()=>{});else toast('Sharing works in the Android app')}
};
function summary(p){const e=p.exams[p.exams.length-1],l=LESSONS.filter(x=>p.lessons[x.id]).length,n=p.days[D.today()]?.n||0;
  return [`${p.name}’s K53 progress`,p.testDate?`Test: ${D.nice(p.testDate)} (${D.diff(D.today(),p.testDate)} days to go)`:'Test date not set',`Today: ${plural(n,'question')} answered (goal ${p.goal})`,`Streak: ${plural(streak(p),'day')}`,`Lessons: ${l} of ${LESSONS.length}`,
  ...Object.keys(SECTIONS).map(s=>{const x=secStats(p,s);return `${SECTIONS[s].t}: ${x.n<10?'not enough answers yet':pct(x.acc)+' (need '+pct(x.need)+')'}`}),e?`Last mock test: ${e.pass?'passed':'not passed'} (rules ${e.s.rules}/28, signs ${e.s.signs}/28, controls ${e.s.controls}/8)`:'No mock test yet'].join('\n')}
function setTime(v){if(!/^\d\d:\d\d$/.test(v))return;const r=Store.p.reminder;[r.h,r.m]=v.split(':').map(Number)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)A[b.dataset.a](b.dataset.v,b)});
document.addEventListener('submit',e=>{e.preventDefault();const n=$('#nm').value.trim(),d=$('#dt').value,bad=d&&d<D.today();$('#e1').hidden=!!n;$('#e2').hidden=!bad;if(!n){$('#nm').focus();return}if(bad)return;
  Store.add(n,d,$('#gb [aria-pressed=true]').dataset.v);persist();stack=[{name:'reminders0'}];draw(true)});
document.addEventListener('change',e=>{const p=Store.p,t=e.target;if(t.id==='sn'){if(t.value.trim())p.name=t.value.trim();else t.value=p.name;persist()}
  if(t.id==='sd'){if(t.value&&t.value<D.today()){toast('Choose today or a later date');t.value=p.testDate||'';return}p.testDate=t.value||null;p.result=null;persist();toast(t.value?'Test date saved':'Test date removed')}
  if(t.id==='st'){setTime(t.value);persist();toast('Reminder time saved')}});
document.addEventListener('input',e=>{if(e.target.id==='find'){cur().v=e.target.value;const d=document.createElement('div');d.innerHTML=V.library(e.target.value);$('#lib').replaceWith(d.querySelector('#lib'))}});
window.appResume=()=>{theme();if(['home','settings','progress'].includes(cur()?.name))draw()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)Store.save()});
Store.init();theme();stack=[{name:Store.p?'home':'setup'}];draw();sync();
if(location.protocol==='https:'||location.hostname==='localhost')navigator.serviceWorker?.register('sw.js').catch(()=>{});
