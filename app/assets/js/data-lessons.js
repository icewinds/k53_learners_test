/* Lessons. topic = question topics used for the check at the end.
   Blocks: p = text, h = heading, l = list, f = key fact [value,label], s = signs, m = drawings, t = tip */
const LESSONS = [
{id:'l01',t:'How the learner’s test works',topic:['lic'],b:[
 {p:'The test has 64 multiple-choice questions in three parts. You must pass every part. A high mark in one part cannot save a low mark in another.'},
 {f:[['22 / 28','Rules of the road'],['23 / 28','Road signs and markings'],['6 / 8','Vehicle controls']]},
 {p:'At most centres you now write on a computer. The questions are drawn at random from a pool of about 1 200, so nobody next to you has the same test.'},
 {h:'Licence codes'},{l:['Code 1: motorcycles, from 16','Code 2: cars and bakkies up to 3 500 kg, from 17','Code 3: heavy vehicles, from 18']},
 {h:'Rules to know'},{l:['A learner’s licence is valid for 24 months and cannot be extended.','You may only drive while someone licensed for that class of vehicle supervises you.','Carry your licence whenever you drive.','Report a new address within 14 days.','A vehicle licence disc lasts 12 months, with 21 days’ grace if the old disc is still displayed.']}]},
{id:'l02',t:'Know your controls',topic:['cid','cuse'],b:[
 {p:'The controls part shows a numbered drawing of a car. Learn what each number is first. These are the numbers used in the official NaTIS manual.'},
 {dash:1},{l:['1: inside rear-view mirror','2: windscreen wiper switch','3: outside rear-view mirrors','4: steering wheel','5: indicator switch','6: gear lever','7: hand brake (parking brake)','8: clutch (manual cars only)','9: brake','10: accelerator','11: hooter']},
 {t:'Pedals from left to right: Clutch, Brake, Accelerator. Remember C, B, A.'}]},
{id:'l03',t:'Using the controls',topic:['cuse'],b:[
 {p:'The questions ask which number you would use for a job. Picture yourself in the seat and work it out.'},{dash:1},
 {l:['Change gears: 6 and 8 together','Stop: 9','Stop without stalling a manual car: 9, then 8 just before you stop','Keep a parked car still: 7','See behind you: 1 and 3','Before you slow down or change direction: check 1 first','Warn someone of danger: 11']},
 {t:'An automatic car has no number 8. If a question is about an automatic, any answer with 8 in it is wrong.'}]},
{id:'l04',t:'Sign shapes and colours',topic:['sctl'],b:[
 {p:'You can often work out a sign from its shape and colour, even if you have never seen it.'},
 {s:['R1','R2','R107','R201-60','R305-P','W308','IN4']},
 {l:['Eight sides: stop','Triangle pointing down: yield','Blue circle: you must do this','Red circle: you may not do this, or this is the limit','Blue square with P or R: parking or reserved','Red triangle pointing up: warning','Yellow background: temporary sign, for example at road works']},
 {t:'Regulatory signs are law. Disobeying one is an offence.'}]},
{id:'l05',t:'Stop, yield and control signs',topic:['sctl'],b:[
 {p:'These signs control who goes first. Expect several of them in the test.'},{all:['ctl']},
 {t:'At a 3-way or 4-way stop, the first vehicle to stop is the first to go.'}]},
{id:'l06',t:'Right of way',topic:['row'],b:[
 {h:'At intersections'},{l:['3-way and 4-way stop: go in the order in which vehicles stopped.','Traffic circle: give way to traffic in the circle coming from your right. Drive clockwise.','Turning right: give way to oncoming traffic, unless you have a green arrow.','Turning left or right: let pedestrians who are crossing finish first.','Do not enter an intersection if you cannot clear it.']},
 {h:'Who always goes first'},{l:['A traffic officer’s signals override lights and signs.','Give way at once to vehicles using a siren and emergency lights.','Pedestrians on a marked crossing go first. Never pass a vehicle that has stopped for them.']}]},
{id:'l07',t:'Speed limits and following distance',topic:['spd'],b:[
 {f:[['60 km/h','in urban areas'],['100 km/h','outside urban areas'],['120 km/h','on freeways']]},
 {p:'These limits apply unless a sign shows another limit. They are maximums for good conditions, not targets.'},
 {l:['Goods vehicles over 9 000 kg: 80 km/h','Buses and minibuses carrying passengers for payment: 100 km/h','You may not break the limit to overtake.']},
 {h:'Following distance'},{f:[['2 seconds','behind the vehicle ahead, in a car']]},
 {p:'Watch the vehicle ahead pass a fixed point and count “one thousand and one, one thousand and two”. Leave more space in rain, in poor visibility or when someone follows you too closely.'}]},
{id:'l08',t:'Command signs',topic:['scmd'],b:[
 {p:'Blue circles tell you what you must do. If a blue circle shows a vehicle, only that kind of vehicle may use the road or lane.'},{all:['cmd','cmdv']},
 {t:'A diagonal arrow (keep left or right) is about passing an obstruction. A straight arrow is about the direction you must go.'}]},
{id:'l09',t:'Lanes and overtaking',topic:['ovt'],b:[
 {p:'Keep left and pass right. Only return to the left once you are well clear of the vehicle you passed.'},
 {h:'Do not overtake'},{l:['Near the top of a rise','On a curve, or anywhere you cannot see far enough','Across a solid line on your side','By using the shoulder or the verge']},
 {h:'Passing on the left is allowed only if it is safe and'},{l:['the vehicle ahead is turning right or signals a right turn, or','there are two or more lanes in your direction, or','a traffic officer tells you to.']},
 {h:'When someone overtakes you'},{p:'Keep left and do not speed up. In daylight, on a road with one lane each way, you may move onto the shoulder to let a vehicle pass if you can see clearly for at least 150 m.'}]},
{id:'l10',t:'Speed, size and movement prohibitions',topic:['spro'],b:[
 {p:'Red circles tell you what is not allowed or what the limit is.'},{all:['lim','no']},
 {t:'P with a line means no parking, but you may stop briefly. S with a line means no stopping at all.'}]},
{id:'l11',t:'Who may not enter',topic:['spro'],b:[
 {p:'A red circle with a vehicle or person and a line through it keeps that road user out.'},{all:['nov']}]},
{id:'l12',t:'Stopping and parking',topic:['stp'],b:[
 {p:'The distances are asked often, so learn them well.'},
 {h:'You may not stop'},{f:[['9 m','before a pedestrian crossing'],['6 m','from a tunnel, subway or bridge'],['9 m','road width: not beside another vehicle if it is narrower']]},
 {l:['On the right-hand side, facing oncoming traffic','In the railway reserve at a level crossing','Where you would obstruct or endanger others']},
 {h:'You may not park'},{f:[['5 m','from an intersection'],['1,5 m','from a fire hydrant'],['5,5 m','road width: not on a two-way road that is narrower']]},
 {l:['With your left wheels more than 450 mm into the road, in town','Within 1 m of the edge of the roadway, outside town','On a sidewalk or traffic island, or in front of an entrance']},
 {p:'A vehicle counts as abandoned after 24 hours outside an urban area, or after 7 days inside one.'},
 {t:'You may not park where you may not stop, so the 9 m and 6 m rules count for parking too.'}]},
{id:'l13',t:'Parking and reserved signs',topic:['sres'],b:[
 {p:'P means you may park. R means the space is reserved for the vehicle shown.'},{all:['park','res']}]},
{id:'l14',t:'Traffic lights and officers',topic:['srob'],b:[
 {p:'In South Africa the order is green, amber, red, green.'},{allm:['rb','pl']},
 {t:'A traffic officer overrides a traffic light. If the lights are out, treat the intersection as a four-way stop.'}]},
{id:'l15',t:'Road markings: lines across the road',topic:['smrk'],b:[
 {p:'Lines across your lane tell you to stop, yield or watch out.'},{allm:['mt']}]},
{id:'l16',t:'Road markings: lines along the road',topic:['smrk'],b:[
 {p:'A solid line usually means do not cross. A broken line may be crossed when it is safe.'},{allm:['ml','mk']},
 {t:'If there is a solid and a broken line, obey the one closest to you.'}]},
{id:'l17',t:'Road markings: arrows and areas',topic:['smrk'],b:[{p:'Arrows show where a lane may go or what is about to change.'},{allm:['ma','mz']}]},
{id:'l18',t:'Lights, signals and the hooter',topic:['lgt'],b:[
 {f:[['45 m','dipped beam must light up'],['100 m','main beam must light up'],['150 m','switch lights on if you cannot see this far']]},
 {l:['Headlamps must be on from sunset to sunrise.','Dip your lights for oncoming traffic and when you follow someone.','Never drive with only your parking lights on.','Front fog lamps are only for poor visibility.','Signal every time you turn or change lanes, and early enough to warn others.','The hooter is for safety only and must be heard from 90 m.']}]},
{id:'l19',t:'Warnings: junctions, bends and lanes',topic:['swrd'],b:[
 {p:'Red triangles warn you of what lies ahead. In junction signs the thicker line has priority.'},{all:['jn','bend']}]},
{id:'l20',t:'Warnings: people, animals and controls',topic:['swhz'],b:[
 {p:'Be ready to slow down or stop.'},{all:['ctrl','ppl']}]},
{id:'l21',t:'Warnings: road surface and structures',topic:['swhz'],b:[
 {p:'These signs tell you that the road itself needs care.'},{all:['str','surf','oth','mrk']}]},
{id:'l22',t:'Freeways and information signs',topic:['fwy','sinf'],b:[
 {all:['inf']},{h:'Not allowed on a freeway'},{l:['Pedestrians, cyclists and animals','Tractors and animal-drawn vehicles','Motorcycles of 50 cc or less']},
 {h:'Freeway rules'},{l:['Do not stop, except for a cause beyond your control or where it is allowed.','Never reverse or make a U-turn. If you miss an off-ramp, take the next one.','Keep left unless you are overtaking.','Let vehicles merge from an on-ramp.','No hand signals, except in an emergency.']}]},
{id:'l23',t:'Seat belts, phones and alcohol',topic:['saf'],b:[
 {h:'Seat belts'},{l:['The driver must make sure that everyone is buckled up.','Children under 3 must be in a proper child restraint.','A child is aged 3 to 14 and not taller than 1,5 m.','You may unbuckle only to reverse or to park.']},
 {h:'Alcohol'},{f:[['0,05 g','per 100 ml of blood, ordinary drivers'],['0,02 g','per 100 ml of blood, professional drivers'],['0,24 mg','per 1 000 ml of breath, ordinary drivers']]},
 {p:'Government has proposed a limit of zero. In December 2026 this was not yet law, so learn the numbers above and check the news before your test.'},
 {h:'Phones'},{p:'You may not hold a phone while driving, not even at a red light. Use a hands-free kit.'}]},
{id:'l24',t:'Crashes and emergencies',topic:['acc'],b:[
 {h:'If you are in a crash'},{l:['Stop immediately.','Check for injuries and help where you can.','Give your name, address and vehicle registration to anyone with a good reason to ask.','Report it to the police within 24 hours if no officer took your details at the scene.','Do not drink alcohol before you have reported it.','If someone is hurt, do not move the vehicles unless an officer allows it, or the road is completely blocked and you have marked their positions.']},
 {f:[['45 m','warning triangle from the vehicle'],['24 hours','to report a crash'],['112','from any cellphone']]}]},
{id:'l25',t:'Vehicle condition, loads and towing',topic:['veh'],b:[
 {f:[['1 mm','minimum tyre tread'],['3,5 m','longest tow-rope'],['30 km/h','fastest you may tow with a rope']]},
 {h:'Loads'},{l:['No more than 300 mm in front and 1,8 m behind','Mark a load that sticks out more than 300 mm at the back with a red flag by day and reflectors at night','Secure everything so that it cannot fall off']},
 {h:'Roadworthy'},{l:['A car needs a service brake, a parking brake and an emergency brake.','The windscreen must let through at least 70% of light.','Never put in fuel while the engine is running.','Nobody may travel in a caravan that is being towed.']}]}
];
