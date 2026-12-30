import {createRequire} from 'module';const require=createRequire(import.meta.url);
const {chromium}=require('/opt/node22/lib/node_modules/playwright');
import assert from 'assert';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1.5,hasTouch:true,isMobile:true});
await ctx.addInitScript(()=>{window.__c={sync:[],n:[]};window.Android={load:()=>localStorage.getItem('k53')||'',save:s=>localStorage.setItem('k53',s),sync:s=>__c.sync.push(JSON.parse(s)),canNotify:()=>true,askNotify(){__c.n.push('ask')},testNote(){__c.n.push('test')},share(t){__c.share=t},night:()=>false,buzz(){},bars(){},version:()=>'1.0',checkUpdate(){__c.n.push('check')},installUpdate(){__c.n.push('install')}}});
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));
const url=''+new URL('../build/site/index.html',import.meta.url)+'',shot=n=>pg.screenshot({path:`/tmp/s_${n}.png`});
const ok=(n,c)=>{console.log((c?'PASS ':'FAIL ')+n);if(!c)process.exitCode=1};
await pg.goto(url);await shot('1setup');
// ---- logic
const r=await pg.evaluate(()=>{const o={};const ids=Object.keys(Q);o.total=ids.length;o.by={};ids.forEach(i=>o.by[Q[i].sec]=(o.by[Q[i].sec]||0)+1);
 o.bad=[];const texts={};for(const id of ids){const q=Q[id];if(q.kind==='text'){if(texts[q.q+q.flag])o.bad.push('dup '+id);texts[q.q+q.flag]=1;if(new Set(q.opts).size<3||q.opts.some(x=>!x)||!q.why)o.bad.push('opts '+id)}
  for(let k=0;k<30;k++){const it=makeItem(id,false);if(it.opts.length!==3||it.opts.filter(x=>x.ok).length!==1||new Set(it.opts.map(x=>x.t)).size!==3){o.bad.push('item '+id);break}
   const a=it.opts.findIndex(x=>x.t==='All of these');if(a>=0&&a!==2){o.bad.push('all '+id);break}}}
 const mk=g=>({gearbox:g,testDate:null,goal:20,cards:{},ans:[],days:{},lessons:{},exams:[]});
 o.exam=true;for(const g of['manual','auto'])for(let i=0;i<100;i++){const p=mk(g),e=examIds(p);if(e.rules.length!==28||e.signs.length!==28||e.controls.length!==8||new Set([...e.rules,...e.signs,...e.controls]).size!==64||[...e.controls].some(x=>!allowed(p,x)))o.exam=false}
 // marking edges
 const p=mk('manual'),e=examIds(p),items=[...e.rules,...e.signs,...e.controls].map(i=>makeItem(i));const m=(a,b2,c)=>{let n={rules:a,signs:b2,controls:c};return markExam(items,items.map(it=>{const s=Q[it.id].sec;const good=it.opts.findIndex(x=>x.ok);return n[s]-->0?good:(good+1)%3})).pass};
 o.mark=[m(22,23,6),m(21,28,8),m(28,22,8),m(28,28,5)];
 // srs
 const q='spd-1';record(p,q,true,'2027-01-01');o.srs=[p.cards[q].due];record(p,q,true,'2027-01-02');o.srs.push(p.cards[q].due);record(p,q,false,'2027-01-04');o.srs.push(p.cards[q].due,p.cards[q].b);
 // streak
 const z=mk('manual');['2026-12-29','2026-12-30','2026-12-31','2027-01-01'].forEach(d=>z.days[d]={n:20,k:9});o.st=[streak(z,'2027-01-01'),streak(z,'2027-01-02'),streak(z,'2027-01-03'),bestStreak(z)];
 // full simulated study run: does the plan finish the lessons before the test?
 const y=mk('manual');y.testDate='2027-02-10';let d='2026-12-30',exams=0,maxL=0;while(d<'2027-02-10'){const pl=plan(y,d);for(const s of pl.steps){if(s.k==='lesson'){maxL=Math.max(maxL,s.n);unlearned(y).slice(0,s.n).forEach(l=>{y.lessons[l.id]=d;pick(y,10,l.topic,d).forEach(i=>record(y,i,Math.random()<.8,d))})}
   if(s.k==='review')dueCards(y,d).forEach(i=>record(y,i,Math.random()<.9,d));if(s.k==='quiz')pick(y,20,null,d).forEach(i=>record(y,i,true,d));if(s.k==='exam'){exams++;y.exams.push({date:d})}}
   if(!plan(y,d).done)o.bad.push('plan not done '+d+JSON.stringify(plan(y,d).steps));d=D.add(d,1)}
 o.sim={left:unlearned(y).length,exams,maxL,seen:Object.keys(y.cards).length,streak:streak(y,'2027-02-09')};
 const w=mk('manual');w.testDate='2027-01-02';o.short=plan(w,'2026-12-30');o.lessonIds=LESSONS.length;
 o.cov=Object.keys(SIGNS).filter(c=>!LESSONS.some(l=>l.b.some(b=>b.s?.includes(c)||b.all?.includes(SIGNS[c][1])))).concat(Object.keys(MARKS).filter(c=>!LESSONS.some(l=>l.b.some(b=>b.allm?.includes(MARKS[c][1])))));return o});
console.log(JSON.stringify(r));
ok('questions valid',!r.bad.length);ok('exam shape',r.exam);ok('marking',r.mark.join()==='true,false,false,false');ok('srs',r.srs.join()==='2027-01-02,2027-01-04,2027-01-05,0');ok('streak',r.st.join()==='4,4,0,4');ok('plan finishes',r.sim.left===0&&r.sim.exams>=5);ok('all signs taught',!r.cov.length);
// ---- user journey
await pg.click('button[type=submit]');ok('name required',await pg.isVisible('#e1'));
await pg.fill('#nm','<b>Sam</b>');const td=await pg.evaluate(()=>D.add(D.today(),45));await pg.fill('#dt',td);await pg.click('button[type=submit]');await shot('2rem');
await pg.click('text=Turn on reminders');ok('name escaped',(await pg.textContent('main')).includes('<b>Sam</b>'));
await pg.evaluate(()=>{Store.p.name='Sam';persist();draw()});await shot('3home');ok('countdown',(await pg.textContent('.board')).includes('45 days'));
await pg.click('[data-v=lesson]');await pg.screenshot({path:'/tmp/s_4lesson.png'});await pg.click('[data-a=check]');
const answer=async(right)=>{const i=await pg.evaluate(r=>S.items[S.i].opts.findIndex(o=>o.ok===r),right);await pg.click(`[data-a=ans][data-v="${i}"]`)};
await answer(false);await shot('5wrong');await pg.click('#nx');while(await pg.$('[data-a=ans]')){await answer(true);await pg.click('#nx')}
await shot('6end');ok('lesson completed',await pg.evaluate(()=>!!Store.p.lessons.l01));
await pg.click('text=Next lesson');await shot('7dash');await pg.click('[data-a=back]');
await pg.click('#nav >> text=Learn');await shot('8learn');await pg.click('text=All signs');await pg.fill('#find','cattle');ok('search',await pg.locator('.sgrid button').count()===2);await pg.fill('#find','');await shot('9lib');await pg.click('.sgrid button >> nth=0');await pg.evaluate(()=>appBack());await pg.evaluate(()=>appBack());ok('back',await pg.isVisible('#nav'));
await pg.click('#nav >> text=Practise');await shot('10prac');
await pg.evaluate(()=>{const it=makeItem('sb-R2');S={items:[it],i:0,ans:null,right:0,missed:[],total:1};go('quiz')});await shot('11pick');
await pg.evaluate(()=>{const it=makeItem('sa-R217');S={items:[it],i:0,ans:null,right:0,missed:[],total:1};swap('quiz')});await answer(true);await shot('12sign');
await pg.evaluate(()=>tab('practice'));await pg.click('text=Mock test');await pg.click('[data-a=examStart]');await pg.click('[data-v="0"]');await pg.click('[data-a=flag]');await pg.click('[data-a=exNext]');await shot('13exam');
await pg.reload();ok('exam survives restart',await pg.isVisible('text=Continue your mock test'));await pg.click('text=Continue your mock test');ok('answer kept',await pg.evaluate(()=>Store.p.running.ans[0]===0&&Store.p.running.i===1));
await pg.evaluate(()=>{const r=Store.p.running;r.ans=r.items.map((it,i)=>i%9?it.opts.findIndex(o=>o.ok):null)});await pg.click('text=See all questions');await shot('14pause');await pg.click('[data-a=examFinish]');await shot('15result');
ok('exam saved',await pg.evaluate(()=>Store.p.exams.length===1&&!Store.p.running));
await pg.evaluate(()=>{const p=Store.p;for(let i=1;i<9;i++)p.days[D.add(D.today(),-i)]={n:i==4?8:22,k:18};tab('progress')});await pg.screenshot({path:'/tmp/s_16prog.png',fullPage:true});
await pg.evaluate(()=>{tab('home');go('settings')});await pg.screenshot({path:'/tmp/s_17set.png',fullPage:true});
await pg.click('[data-a=theme][data-v=dark]');await pg.evaluate(()=>tab('home'));await shot('18dark');
await pg.evaluate(()=>{Store.p.testDate=D.add(D.today(),-1);tab('home')});ok('after test',await pg.isVisible('text=I need to write again'));
await pg.evaluate(()=>{go('settings')});await pg.click('text=Add a learner');await pg.fill('#nm','Thandi');await pg.click('button[type=submit]');await pg.click('text=Not now');ok('second profile separate',await pg.evaluate(()=>Store.d.profiles.length===2&&!Object.keys(Store.p.days).length));
const sy=await pg.evaluate(()=>{Store.d.active=Store.d.profiles[0].id;Store.p.testDate=D.add(D.today(),9);persist();return __c.sync.at(-1)});ok('reminder data reaches phone',sy.on===true&&sy.h===17&&sy.name==='Sam'&&!!sy.goalDate&&sy.testDate.length===10);
await pg.evaluate(()=>{tab('home');appUpdate('available','1.1','More questions.')});await shot('19update');await pg.click('text=Update now');ok('update button',await pg.evaluate(()=>__c.n.includes('install')));
await pg.evaluate(()=>appUpdate('downloading','40',''));ok('update progress',await pg.isVisible('text=40% done'));await pg.evaluate(()=>{U=null;A.share()});ok('share text',(await pg.evaluate(()=>__c.share)).includes('Last mock test: passed'));
const mv=await pg.evaluate(()=>{const a=Store.p,c=packOut(a),b=packIn(c),same=JSON.stringify([a.days,a.lessons,Object.keys(a.cards)])===JSON.stringify([b.days,b.lessons,Object.keys(b.cards)])&&a.exams.length===b.exams.length;const n=Store.d.profiles.length;go('moveIn');return{same,n,len:c.length}});
await pg.fill('#code','K53:rubbish');await pg.click('[data-a=importGo]');ok('progress moves, bad code refused',mv.same&&await pg.isVisible('#e3')&&await pg.evaluate(n=>Store.d.profiles.length===n,mv.n));
await pg.evaluate(()=>{const evil='K53:'+btoa(JSON.stringify({n:'<img src=x onerror=boom()>',t:'"><script>',c:[['spd-1','x']],e:[{date:'2027-01-01',s:{rules:'<b>',signs:1,controls:1}}]}));packIn(evil);['home','progress','settings'].forEach(v=>{stack=[{name:v}];draw()})});ok('pasted code is safe',await pg.evaluate(()=>!document.querySelector('main img[src=x]')&&Store.p.testDate===null&&!Store.p.exams.length));
// overflow check on small phone with every view
await pg.setViewportSize({width:320,height:600});const over=await pg.evaluate(()=>{Store.d.active=Store.d.profiles[0].id;const o=[];const views=[['home'],['learn'],['practice'],['progress'],['settings'],['testday'],['examIntro'],['library'],['examResult',0],['remove'],['setup'],['reminders0'],['moveOut'],['moveIn'],...LESSONS.map(l=>['lesson',l.id])];for(const [n,v] of views){stack=[{name:n,v}];draw();if(document.documentElement.scrollWidth>320)o.push(n+(v||''))}return o});ok('no overflow at 320px '+over,!over.length);
ok('no page errors '+errs.join('|'),!errs.length);
// ---- browser version, served like GitHub Pages
import http from 'http';import fs from 'fs';import path from 'path';const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'../build/site');const ty={html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml',png:'image/png',json:'application/json',webmanifest:'application/manifest+json'};
const srv=http.createServer((q,r)=>{const f=root+decodeURIComponent(q.url.split('?')[0]).replace('/k53_learners_test/','/').replace(/\/$/,'/index.html');if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':ty[f.split('.').pop()]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(8123);
const c2=await b.newContext({viewport:{width:390,height:844}}),w=await c2.newPage();const e2=[];w.on('pageerror',e=>e2.push(e.message));w.on('console',m=>m.type()==='error'&&e2.push(m.text()));
await w.goto('http://localhost:8123/k53_learners_test/');await w.evaluate(()=>navigator.serviceWorker.ready);await w.fill('#nm','Web');await w.click('button[type=submit]');ok('browser version offers the app',await w.isVisible('text=Download the Android app'));await w.click('text=Continue in the browser');
srv.close();srv.closeAllConnections();await c2.setOffline(true);await w.reload();ok('works offline',await w.isVisible('text=Learner’s test'));await w.evaluate(()=>go('library'));await w.waitForTimeout(300);ok('signs offline',await w.evaluate(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0)));ok('no browser errors '+e2.join('|'),!e2.length);
const vj=JSON.parse(fs.readFileSync(root+'/version.json'));const {createHash}=await import('crypto');ok('version file matches APK',vj.sha256===createHash('sha256').update(fs.readFileSync(root+'/k53-ready.apk')).digest('hex'));
await b.close();
