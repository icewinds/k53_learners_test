/* Drawings made for this app: traffic lights, road markings and the dashboard. */
const ART = (()=>{
const svg=(w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${b}</svg>`;
const G='#5E9150',T='#4A4F54',W='#F7F8F8',Y='#FFC20E',R='#D7202D';
const line=(x1,y1,x2,y2,c,w,d)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" fill="none" ${d?`stroke-dasharray="${d}"`:''}/>`;
// straight road seen from above, driver travels upwards on the left
const road=(b,edge=true)=>svg(240,170,`<rect width="240" height="170" fill="${G}"/><rect x="30" width="180" height="170" fill="${T}"/>${b}`);
const car=(x,y,c='#E8ECEF')=>`<g transform="translate(${x} ${y})"><rect width="26" height="46" rx="7" fill="${c}"/><path d="M4 14h18l-2 8H6zM6 34h14l2 6H4z" fill="#23303A"/></g>`;
const arrow=(x,y,k,s=1)=>{const p={up:'M-4 30V-8H-12L0 -30L12 -8H4V30Z',left:'M4 30V-4H-6V6L-24 -9L-6 -24V-14H4Q14 -14 14 -4V30Z',right:'M-4 30V-4H6V6L24 -9L6 -24V-14H-4Q-14 -14 -14 -4V30Z',ml:'M6 32L6 6L-8 -10L-15 -3L-17 -28L8 -24L0 -17L15 0V32Z',mr:'M-6 32L-6 6L8 -10L15 -3L17 -28L-8 -24L0 -17L-15 0V32Z'}[k];return `<path transform="translate(${x} ${y}) scale(${s})" d="${p}" fill="${W}"/>`};
const cen=line(120,0,120,170,W,4,'22 16');
const robot=(on,o={})=>{const lit={r:'#FF2A2A',a:'#FFB300',g:'#19C25A'},off={r:'#4B1212',a:'#4B3706',g:'#0B3B1D'};
 const L=(k,y)=>{const f=o.flash&&on===k?'<animate attributeName="opacity" values="1;1;.08;.08" keyTimes="0;.5;.5;1" dur="1.1s" repeatCount="indefinite"/>':'';
  const ar=o.arrow&&on===k; const A={left:'M22 0H-4V-13L-24 0L-4 13V0Z M22 -5H-6V5H22Z',right:'M-22 0H4V-13L24 0L4 13V0Z M-22 -5H6V5H-22Z',up:'M-5 22V-4H-13L0 -24L13 -4H5V22Z'}[o.arrow];
  return `<circle cx="120" cy="${y}" r="23" fill="${off[k]}"/>`+(on===k?`<g>${ar?`<circle cx="120" cy="${y}" r="23" fill="#10181C"/><path transform="translate(120 ${y})" d="${A}" fill="${lit[k]}"/>`:`<circle cx="120" cy="${y}" r="23" fill="${lit[k]}"/>`}${f}</g>`:'')};
 return svg(240,190,`<rect width="240" height="190" fill="#C9DDE8"/><rect x="112" y="170" width="16" height="20" fill="#59636A"/><rect x="85" y="6" width="70" height="168" rx="14" fill="#14191C" stroke="${W}" stroke-width="3"/>${L('r',36)}${L('a',90)}${L('g',144)}`)};
const ped=(on)=>{const man=(y,c,walk)=>`<g transform="translate(120 ${y})" fill="${c}" stroke="${c}" stroke-linecap="round" stroke-width="7"><circle cy="-22" r="6" stroke="none"/><path d="M0 -10V6" stroke-width="10"/><path fill="none" d="${walk?'M0 6L-10 24M0 6L11 23M0 -9L-12 2M0 -9L12 0':'M-3 6V25M3 6V25M-9 -8V6M9 -8V6'}"/></g>`;
 return svg(240,190,`<rect width="240" height="190" fill="#C9DDE8"/><rect x="82" y="14" width="76" height="160" rx="14" fill="#14191C" stroke="${W}" stroke-width="3"/>${man(56,on==='r'?'#FF2A2A':'#3A1212')}${man(130,on==='g'?'#19C25A':'#0B3B1D',1)}`)};
const over=(b)=>svg(240,150,`<rect width="240" height="150" fill="#C9DDE8"/><rect y="18" width="240" height="8" fill="#59636A"/><rect x="72" y="26" width="96" height="96" rx="8" fill="#14191C"/>${b}`);
const A={};
A.S_red=robot('r');A.S_amb=robot('a');A.S_grn=robot('g');A.S_fred=robot('r',{flash:1});A.S_famb=robot('a',{flash:1});
A.S_fgr=robot('g',{flash:1,arrow:'right'});A.S_grl=robot('g',{arrow:'left'});A.S_frl=robot('r',{flash:1,arrow:'left'});A.S_aar=robot('a',{arrow:'right'});
A.S_pr=ped('r');A.S_pg=ped('g');
A.S16=over(`<path d="M112 42H128V78H144L120 108L96 78H112Z" fill="#19C25A"/>`);
A.S17=over(`<path d="M92 46L148 102M148 46L92 102" stroke="#FF2A2A" stroke-width="13"/>`);
A.S18=over(`<path transform="translate(120 74) rotate(45)" d="M-8 -34H8V4H24L0 34L-24 4H-8Z" fill="#FFB300"/>`);
A.RTM1=road(cen+`<rect x="33" y="62" width="84" height="12" fill="${W}"/>`+car(62,92));
A.RTM2=road(cen+line(33,66,118,66,W,9,'14 9')+car(62,92));
A.RTM3=road(line(30,50,210,50,W,6)+line(30,92,210,92,W,6)+line(120,100,120,170,W,4,'22 16')+line(120,0,120,42,W,4,'22 16')+car(62,112));
A.RTM4=road([36,60,84,108,132,156,180].map(x=>`<rect x="${x}" y="44" width="14" height="42" fill="${W}"/>`).join('')+line(120,104,120,170,W,4,'22 16')+car(62,112));
A.RM1=road(line(120,0,120,170,W,5)+car(62,60)+car(152,30,'#9FC5E8'));
A.RM2=road(line(115,0,115,170,W,5)+line(126,0,126,170,W,5)+car(62,60)+car(152,30,'#9FC5E8'));
A.RM3=road(line(90,40,90,170,W,5)+line(90,0,90,34,W,4,'14 10')+line(150,40,150,170,W,5)+line(150,0,150,34,W,4,'14 10')+arrow(60,96,'left',.8)+arrow(120,96,'up',.8)+arrow(180,96,'right',.8));
A.RM4=road(cen+line(40,0,40,170,Y,5)+car(64,70));
A.RM5=road(`<path d="M120 10L142 60V120L120 165L98 120V60Z" fill="none" stroke="${W}" stroke-width="5"/>`+[50,70,90,110,130].map(y=>line(101,y+10,139,y-10,W,5)).join('')+car(56,70)+car(158,50,'#9FC5E8'));
A.RM6=svg(240,170,`<rect width="240" height="170" fill="${T}"/>${[30,90,150,210].map(x=>line(x,20,x,110,W,5)).join('')}${line(27,20,213,20,W,5)}${car(47,44)}`);
A.RM8=road(line(90,0,90,170,W,4,'22 16')+line(150,0,150,170,W,4,'22 16')+arrow(60,85,'left',1)+arrow(120,85,'up',1)+arrow(180,85,'right',1));
A.RM9=road(line(100,0,100,170,Y,5)+line(155,0,155,170,W,4,'22 16')+`<text x="65" y="78" font-family="Arial,sans-serif" font-weight="700" font-size="21" fill="${Y}" text-anchor="middle">BUS</text><text x="65" y="102" font-family="Arial,sans-serif" font-weight="700" font-size="21" fill="${Y}" text-anchor="middle">LANE</text>`);
A.RM10=svg(240,170,`<rect width="240" height="170" fill="${G}"/><rect x="60" width="120" height="170" fill="${T}"/><rect y="28" width="240" height="114" fill="${T}"/><clipPath id="c"><rect x="64" y="32" width="112" height="106"/></clipPath><g clip-path="url(#c)">${[-120,-84,-48,-12,24,60,96].map(o=>line(64+o,138,64+o+112,32,Y,4)+line(64+o,32,64+o+112,138,Y,4)).join('')}</g><rect x="64" y="32" width="112" height="106" fill="none" stroke="${Y}" stroke-width="5"/>`);
A.RM11=road(`<path d="M42 170V152L34 136L42 120L34 104L42 88V40" stroke="${W}" stroke-width="4" fill="none"/><path d="M116 170V152L108 136L116 120L108 104L116 88V40" stroke="${W}" stroke-width="4" fill="none"/>`+[36,60,84,108,132,156,180].map(x=>`<rect x="${x}" y="6" width="14" height="28" fill="${W}"/>`).join(''));
A.RM12=road(cen+line(37,0,37,170,R,7)+car(72,70));
A.RM13=road(cen+line(37,0,37,170,Y,7)+car(72,70));
A.RM14=road(line(66,0,66,170,Y,5)+line(140,0,140,170,W,4,'22 16')+`<g fill="none" stroke="${Y}" stroke-width="3" transform="translate(48 86)"><circle cy="16" r="9"/><circle cy="-16" r="9"/><path d="M0 16V-16M-7 -4H7"/></g>`+car(92,70));
A.WM1=road(cen+`<path d="M52 40L104 110M104 40L52 110" stroke="${W}" stroke-width="9"/>`);
A.WM2=road(line(85,0,85,170,W,8,'12 12')+line(150,0,150,170,W,4,'30 22')+arrow(57,90,'left',.8)+arrow(118,90,'up',.8));
A.WM3=road(cen+car(62,80)+car(152,30,'#9FC5E8'));
A.WM5=road(cen+`<path d="M52 52H104L78 116Z" fill="none" stroke="${W}" stroke-width="8"/>`);
A.WM6=road(line(120,0,120,170,W,4,'22 16')+arrow(166,85,'ml',1.2)+car(62,90));
A.WM8=road(line(120,0,120,60,W,5)+line(120,66,120,170,W,4,'22 16')+arrow(152,104,'ml',1)+car(62,96));
A.WM10=road(cen+`<rect x="30" y="50" width="180" height="42" fill="#6B7177"/>`+[38,70,102,134,166].map(x=>`<path d="M${x} 90L${x+14} 54L${x+28} 90Z" fill="${W}"/>`).join('')+car(62,108));
A.GM1=road(line(90,0,90,170,W,4,'22 16')+line(150,0,150,170,W,4,'22 16')+car(47,80)+car(107,40,'#F2C4C4')+car(167,90));
A.GM3=road(line(120,0,120,70,W,4,'22 16')+`<path d="M112 160V120Q112 104 92 92L98 84L68 78L78 106L84 99Q100 110 100 124V160ZM128 160V120Q128 104 148 92L142 84L172 78L162 106L156 99Q140 110 140 124V160Z" fill="${W}"/>`);
/* dashboard. auto=true leaves out the clutch */
A.dash=(auto)=>{const n=(x,y,t)=>`<g><circle cx="${x}" cy="${y}" r="13" fill="${Y}" stroke="#14191C" stroke-width="2"/><text x="${x}" y="${y+5}" font-family="Arial,sans-serif" font-weight="700" font-size="15" text-anchor="middle" fill="#14191C">${t}</text></g>`;
 const ped=(x,w,h,l)=>`<path d="M${x} 262V290" stroke="#7C878E" stroke-width="6"/><rect x="${x-w/2}" y="288" width="${w}" height="${h}" rx="5" fill="#9AA5AB" stroke="#14191C" stroke-width="2"/>`+n(x,288+h/2,l);
 return svg(400,350,`<rect width="400" height="350" fill="#DCE5EA"/>
 <path d="M40 20H360L392 150H8Z" fill="#B9D9EA" stroke="#2B353B" stroke-width="7"/><path d="M60 128L190 100M210 134L340 104" stroke="#2B353B" stroke-width="4"/>
 <rect x="160" y="26" width="80" height="26" rx="8" fill="#5D6B73" stroke="#14191C" stroke-width="2"/>${n(200,39,1)}
 <path d="M4 104h36v32H14Q4 136 4 126Z" fill="#5D6B73" stroke="#14191C" stroke-width="2"/>${n(23,120,3)}<path d="M396 104h-36v32h26q10 0 10-10Z" fill="#5D6B73" stroke="#14191C" stroke-width="2"/>${n(377,120,3)}
 <path d="M0 150H400V262H0Z" fill="#3A464D"/><rect x="18" y="172" width="110" height="46" rx="6" fill="#2B353B"/><rect x="208" y="156" width="124" height="40" rx="18" fill="#1B2327"/>
 <path d="M206 200L176 186" stroke="#A9B4BA" stroke-width="9" stroke-linecap="round"/><path d="M334 200L364 186" stroke="#A9B4BA" stroke-width="9" stroke-linecap="round"/>
 <circle cx="270" cy="214" r="54" fill="none" stroke="#0E1416" stroke-width="15"/><path d="M218 214H322M270 214V264" stroke="#0E1416" stroke-width="13"/><circle cx="270" cy="214" r="21" fill="#2B353B" stroke="#0E1416" stroke-width="3"/>
 ${n(270,214,11)}${n(270,162,4)}${n(170,183,2)}${n(370,183,5)}
 <path d="M112 350L122 236H176L182 350Z" fill="#59666D"/><path d="M150 292V250" stroke="#14191C" stroke-width="7"/><circle cx="150" cy="243" r="14" fill="#14191C"/>${n(150,243,6)}
 ${auto?`<text x="168" y="262" font-family="Arial" font-weight="700" font-size="12" fill="#fff"><tspan x="172">P</tspan><tspan x="172" dy="13">R</tspan><tspan x="172" dy="13">N</tspan><tspan x="172" dy="13">D</tspan></text>`:''}
 <path d="M164 340L146 312" stroke="#14191C" stroke-width="13" stroke-linecap="round"/>${n(146,316,7)}
 ${auto?'':ped(218,40,30,8)}${ped(274,auto?66:42,30,9)}${ped(330,28,44,10)}`)};
return A;})();

/* [art, topic, name, what it means, explanation is built from both] */
const MARKS = {
'S_red':['srob','rb','Red light: stop','Stop behind the line and wait for green.'],
'S_amb':['srob','rb','Amber light: stop, unless you are too close to stop safely','Red comes next. Stop unless braking would be dangerous.'],
'S_grn':['srob','rb','Green light: go if the way is clear','Look first. Let pedestrians and vehicles already in the intersection clear it.'],
'S_fred':['srob','rb','Flashing red: stop, then go when it is safe','Treat it like a stop sign.',['S_red']],
'S_famb':['srob','rb','Flashing amber: go carefully and give way to pedestrians','Slow down and be alert.'],
'S_fgr':['srob','rb','Flashing green arrow: you have right of way in that direction','Oncoming traffic is stopped, so you may turn if the way is clear.',['S_grn']],
'S_frl':['srob','rb','Flashing red arrow: stop, then turn left if it is safe','Stop first, give way to pedestrians and traffic, then turn left.',['S_fred','S_red']],
'S_pr':['srob','pl','Pedestrians may not start to cross','People on foot must wait for the green figure.'],
'S_pg':['srob','pl','Pedestrians may cross','People on foot may cross. Drivers turning must give way to them.'],
'S16':['srob','pl','Green arrow above a lane: the lane is open','You may drive in this lane.'],
'S17':['srob','pl','Red cross above a lane: the lane is closed','You may not drive in this lane.'],
'S18':['srob','pl','Yellow arrow above a lane: leave this lane in the direction of the arrow','The lane closes ahead. Change lanes when it is safe.'],
'RTM1':['smrk','mt','Stop line','Stop with your vehicle behind this line.'],
'RTM2':['smrk','mt','Yield line','Give way to traffic crossing your path. Stop at the line if you must.'],
'RTM3':['smrk','mt','Pedestrian crossing lines','Give way to pedestrians between the lines.',['RTM4']],
'RTM4':['smrk','mt','Block pedestrian crossing','Give way to pedestrians on the crossing.',['RTM3','RM11']],
'RM1':['smrk','ml','No-overtaking line','Do not cross this solid line to overtake. You may cross it to turn into a property or side road, or to pass a stationary obstruction.',['RM2','WM8']],
'RM2':['smrk','ml','No-crossing lines','Do not cross these double lines, except to pass a stationary obstruction.',['RM1']],
'RM3':['smrk','ml','Channelizing lines','Stay in your lane. Do not cross these solid lines between lanes.',['RM8','GM1']],
'RM4':['smrk','ml','Left edge line','The yellow line marks the left edge of the road. Do not drive to the left of it, except where using the shoulder is allowed.'],
'RM5':['smrk','mz','Painted island','Do not drive, stop or park on it.'],
'RM6':['smrk','mz','Parking bay','Park completely inside the lines.'],
'RM8':['smrk','ma','Mandatory direction arrows','You must go in the direction of the arrow in your lane.',['WM2','GM3']],
'RM9':['smrk','mz','Bus lane','Only buses may use this lane during the times shown.'],
'RM10':['smrk','mz','Box junction','Do not enter the box unless you can drive out of it. Never stop in it.'],
'RM11':['smrk','mt','Zigzag lines: pedestrian crossing ahead','Slow down. Do not stop, park or overtake in this area.',['RTM4']],
'RM12':['smrk','mk','No-stopping line','Red line: you may not stop here at all.'],
'RM13':['smrk','mk','No-parking line','Yellow line next to the kerb: you may stop briefly, but not park.',['RM4']],
'RM14':['smrk','mz','Bicycle lane','Only cyclists may use this lane.'],
'WM1':['smrk','mt','Railway crossing ahead','Slow down and be ready to stop for a train.'],
'WM2':['smrk','ml','Continuity line: the lane next to it will turn off or end','Change lanes in time if you want to go straight.',['GM1','RM8']],
'WM3':['smrk','ml','Dividing line','Traffic on the other side comes towards you. You may cross the broken line to overtake when it is safe.',['GM1']],
'WM5':['smrk','mt','Yield sign ahead','Slow down and prepare to give way.'],
'WM6':['smrk','ma','Lane reduction arrow: the right-hand lane ends','Merge to the left when it is safe.',['WM8']],
'WM8':['smrk','ma','No-overtaking line ahead','Move back to your left before the solid line starts.',['WM6','RM1']],
'WM10':['smrk','mt','Speed hump','Slow down before the hump.'],
'GM1':['smrk','ml','Lane lines','Traffic on both sides goes in the same direction. Drive in the middle of your lane.',['WM3','WM2','RM3']],
'GM3':['smrk','ma','Bifurcation arrow: the road gets more lanes ahead','Choose your lane in time.',['RM8']]
};
Object.assign(BANK,{
srob:[
["The traffic light is green and a traffic officer signals you to stop. What must you do?","Stop","Go, because the light is green","Slow down and go if it is safe","A traffic officer's signal overrides a traffic light."],
["The traffic light turns green while people are still crossing in front of you. What must you do?","Wait until they have crossed","Drive around them","Hoot and go","People already in the crossing must be allowed to finish."],
["In which order do the lights at a traffic light change?","Green, amber, red, green","Green, red, amber, green","Red, amber, green, red","Amber comes only between green and red in South Africa."],
["A traffic light shows a steady green arrow pointing left. In which direction may you go on this signal?","Only to the left","Left or straight","In any direction","A steady arrow allows only the direction it shows."]
],
smrk:[
["What colour is a line that means you may not stop next to it?","Red","White","Yellow","Red means no stopping. Yellow next to the kerb means no parking."],
["What does a single broken white line in the middle of a two-way road mean?","You may cross it to overtake when it is safe","You may never cross it","The road is one-way","A broken line divides opposite directions and may be crossed when it is safe."],
["There is a solid line on your side of the centre and a broken line on the other side. May you cross to overtake?","No, because the solid line is on your side","Yes, because there is a broken line","Yes, but only at night","The line nearest to you is the one you must obey."]
]});
