// Among Words – Spiellogik. Läuft nur im Browser des Hosts, der Host entscheidet alles.
const SV={players:{},ph:'lobby',bodies:[],sab:null,sabCd:0,doors:{},dcd:0,mt:null,ej:null,end:null,loop:null,phaseUntil:0,cnt:0,watch:{},score:{},round:0,
set:{imp:1,kcd:45,disc:10,vote:30,tasks:4,lvl:1,vis:2,spd:2,bells:1,confirm:1,killq:1,sab:1,anon:0,vents:1,det:1,tea:1,eng:1,elec:1,prf:1}};
const R={kill:135,rep:150,use:100,bell:120,fix:130,vent:95,sec:110,prot:170};
const now=()=>Date.now();
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const plist=()=>Object.values(SV.players);
const impsAlive=()=>plist().filter(p=>p.role==='imp'&&p.alive).length;
const crewAlive=()=>plist().filter(p=>p.role==='crew'&&p.alive).length;
const ventById=id=>MAP.vents.find(v=>v.id===id);

function svInit(){NET.onJoin=id=>{};NET.onLeave=svLeave;NET.onMsg=svMsg;NET.onHostLocal=m=>svMsg('H',m);
 clearInterval(SV.loop);SV.loop=setInterval(svTick,NET.rate())}

function freeColor(want){const used=plist().map(p=>p.c);if(want!=null&&!used.includes(want))return want;for(let i=0;i<COLORS.length;i++)if(!used.includes(i))return i;return 0}
function cleanName(n,id){n=String(n||'').replace(/[<>]/g,'').trim().slice(0,14)||'Spieler';let base=n,k=2;while(plist().some(p=>p.id!==id&&p.n===n))n=base.slice(0,12)+' '+k++;return n}
const hatOk=h=>HATS.findIndex(x=>x.id===h)>=0?h:'none';

function svLeave(id){const p=SV.players[id];if(!p)return;delete SV.watch[id];
 if(SV.ph==='lobby'||SV.ph==='count'){delete SV.players[id];if(SV.ph==='count'&&plist().length<need())SV.ph='lobby'}
 else{p.conn=false;p.alive=false;p.vent=null;svEv({k:'toast',x:p.n+' hat das Spiel verlassen.'});if(SV.ph==='meeting'&&SV.mt.st==='vote'&&plist().filter(q=>q.alive).every(q=>q.id in SV.mt.votes))svTally();svCheck()}}
const need=()=>Math.max(3,SV.set.imp*2+1);

function sendMe(id){const p=SV.players[id];if(!p)return;const t=now();
 NET.send(id,{t:'me',id,role:p.role,role2:p.role2,team:p.role==='imp'?plist().filter(q=>q.role==='imp'&&q.id!==id).map(q=>q.id):[],tasks:p.tasks,done:p.done,
  kcd:Math.max(0,p.kcd-t),kcdUsed:p.kcdUsed?1:0,scd:Math.max(0,SV.sabCd-t),dcd:Math.max(0,SV.dcd-t),bells:p.bells,vent:p.vent,prot:p.role2==='tea'&&!p.protUsed?1:0,shield:p.shield&&p.shield>t?1:0,pcd:p.role2==='prf'?Math.max(0,(p.pcd||0)-t):0,exam:p.exam?1:0})}
const svEv=e=>NET.all(Object.assign({t:'ev'},e));
const impsMe=()=>plist().filter(q=>q.role==='imp').forEach(q=>sendMe(q.id));

function svMsg(id,m){const p=SV.players[id],t=now();if(!m||!m.t)return;
switch(m.t){
case'hello':{if(SV.ph!=='lobby'&&!p){NET.send(id,{t:'deny',why:'Das Spiel läuft schon. Warte, bis die Runde vorbei ist.'});return}
 if(plist().length>=20&&!p){NET.send(id,{t:'deny',why:'Die Lobby ist voll (20 Spieler).'});return}
 const k=plist().length,ring=k<10?0:1,a=(k%10)/10*Math.PI*2+(ring?Math.PI/10:0);
 SV.players[id]={id,n:cleanName(m.n,id),c:freeColor(m.c),h:hatOk(m.h),lv:Math.max(1,Math.min(99,+m.lv||1)),x:MAP.spawn.x+Math.cos(a)*(ring?240:140),y:MAP.spawn.y+Math.sin(a)*(ring?115:66),d:1,m:0,alive:true,role:null,role2:null,tasks:[],done:[],bells:0,kcd:0,conn:true,right:0,wrong:0,vent:null,kills:0,fixes:0,vImp:0,vents:0};
 const P=SV.players[id];P.lock=t+600;NET.send(id,{t:'welcome',id});NET.send(id,{t:'tp',x:P.x,y:P.y});svEv({k:'join',x:P.n});break}
case'look':if(p){if(m.lv)p.lv=Math.max(1,Math.min(99,+m.lv));if(SV.ph==='lobby'||SV.ph==='count'){if(m.c!=null&&m.c!==p.c)p.c=freeColor(+m.c);if(m.h)p.h=hatOk(m.h)}}break;
case'pos':if(p&&(SV.ph==='play'||SV.ph==='lobby'||SV.ph==='count')&&!p.vent&&t>=(p.lock||0)){p.x=Math.max(0,Math.min(MAP.W,+m.x||0));p.y=Math.max(0,Math.min(MAP.H,+m.y||0));p.d=m.d<0?-1:1;p.m=m.m?1:0}break;
case'set':if(id==='H'&&SV.ph==='lobby'&&m.k in SV.set)SV.set[m.k]=+m.v;break;
case'start':if(id==='H'&&SV.ph==='lobby'&&plist().filter(q=>q.conn).length>=need()){SV.ph='count';SV.cnt=t+5000;svEv({k:'count'})}break;
case'cancel':if(id==='H'&&SV.ph==='count'){SV.ph='lobby';svEv({k:'toast',x:'Start abgebrochen.'})}break;
case'lobby':if(id==='H')svLobby();break;
case'stat':if(p){p.right=+m.r||0;p.wrong=+m.w||0}break;
case'kill':{const v=SV.players[m.v];if(!p||!v||SV.ph!=='play'||p.role!=='imp'||!p.alive||p.vent||!v.alive||v.role!=='crew'||v.vent)return;
 if(t<p.kcd){NET.send(id,{t:'ev',k:'toast',x:'Noch '+Math.ceil((p.kcd-t)/1000)+' s Abklingzeit.'});sendMe(id);return}
 if(dist(p,v)>R.kill*2.2){NET.send(id,{t:'ev',k:'toast',x:'Zu weit weg – geh näher hin!'});return}
 if(v.shield&&v.shield>t){v.shield=false;p.kcd=t+10000;const tea=plist().find(q=>q.role2==='tea'&&q.protWho===v.id);if(tea){tea.saved=1;NET.send(tea.id,{t:'ev',k:'saved',x:v.n})}
  NET.send(id,{t:'ev',k:'shielded',x:v.n});NET.send(v.id,{t:'ev',k:'protected'});sendMe(id);sendMe(v.id);return}
 v.alive=false;SV.bodies.push({id:v.id,x:v.x,y:v.y,c:v.c,h:v.h});p.kcd=t+SV.set.kcd*1000;p.kcdUsed=false;p.kills++;
 p.x=v.x;p.y=v.y;NET.send(v.id,{t:'ev',k:'killed',by:p.c,bh:p.h});NET.send(id,{t:'ev',k:'kill',x:v.x,y:v.y});sendMe(id);sendMe(v.id);svCheck();break}
// Prüfer (Impostor): schickt einem Spieler eine Prüfungsfrage – zweimal falsch = raus
case'exam':{const v=SV.players[m.v];if(!p||!v||p.role!=='imp'||p.role2!=='prf'||!p.alive||p.vent||SV.ph!=='play'||!v.alive||v.role!=='crew'||v.exam)return;
 if(t<(p.pcd||0)){NET.send(id,{t:'ev',k:'toast',x:'Noch '+Math.ceil((p.pcd-t)/1000)+' s bis zur nächsten Prüfung.'});sendMe(id);return}
 p.pcd=t+60000;
 if(v.shield&&v.shield>t){v.shield=false;const tea=plist().find(q=>q.role2==='tea'&&q.protWho===v.id);if(tea){tea.saved=1;NET.send(tea.id,{t:'ev',k:'saved',x:v.n})}
  NET.send(id,{t:'ev',k:'toast',x:v.n+' war beschützt – die Prüfung ist abgeprallt!'});NET.send(v.id,{t:'ev',k:'protected'});sendMe(id);sendMe(v.id);return}
 v.exam={by:id,tries:0,until:t+50000};NET.send(v.id,{t:'ev',k:'exam'});NET.send(id,{t:'ev',k:'toast',x:'Prüfungsfrage an '+v.n+' geschickt!'});sendMe(id);sendMe(v.id);break}
case'examans':{if(!p||!p.exam||!p.alive||SV.ph!=='play')return;const by=SV.players[p.exam.by];
 if(m.ok){p.exam=null;sendMe(id);if(by)NET.send(by.id,{t:'ev',k:'toast',x:p.n+' hat die Prüfung bestanden.'});break}
 p.exam.tries++;if(p.exam.tries<2){sendMe(id);break}
 svExamFail(p);break}
case'killfail':if(p&&p.role==='imp'){p.kcd=t+Math.round(SV.set.kcd*600);sendMe(id)}break;
// Impostor löst eine Aufgabe: Abklingzeit sofort vorbei (einmal pro Abklingzeit), falsch = 5 s Strafe
case'kcdreset':if(p&&p.role==='imp'&&p.alive&&SV.ph==='play'&&t<p.kcd&&!p.kcdUsed){p.kcdUsed=true;if(m.ok)p.kcd=t+Math.round((p.kcd-t)/2);else p.kcd+=5000;sendMe(id)}break;
case'report':{const b=SV.bodies.find(x=>x.id===m.b);if(!p||!b||!p.alive||SV.ph!=='play'||dist(p,b)>R.rep*1.6)return;svMeeting(p,b);break}
case'bell':if(!p||!p.alive||SV.ph!=='play'||p.bells<=0||dist(p,MAP.bell)>R.bell*1.6)return;
 if(SV.sab&&SV.sab.k==='fire'){NET.send(id,{t:'ev',k:'toast',x:'Während des Feueralarms geht die Glocke nicht!'});return}
 p.bells--;svMeeting(p,null);break;
case'task':if(p&&SV.ph==='play'&&p.role==='crew'&&p.tasks.includes(m.s)&&!p.done.includes(m.s)){p.done.push(m.s);sendMe(id);svCheck()}break;
case'sab':if(p&&p.role==='imp'&&p.alive&&SV.ph==='play'&&SV.set.sab&&!SV.sab&&t>=SV.sabCd&&SABS[m.k]){
 SV.sab={k:m.k,until:m.k==='fire'?t+45000:0};SV.sabCd=t+35000;impsMe();svEv({k:'sab',s:m.k})}break;
case'sabfail':if(p&&p.role==='imp'){SV.sabCd=Math.max(SV.sabCd,t+15000);impsMe()}break;
case'doors':if(p&&p.role==='imp'&&p.alive&&SV.ph==='play'&&SV.set.sab&&t>=SV.dcd&&MAP.rooms.some(r=>r.id===m.r)){SV.doors[m.r]=t+12000;SV.dcd=t+30000;impsMe();svEv({k:'doors',r:m.r})}break;
case'fix':if(p&&p.alive&&SV.ph==='play'&&SV.sab&&SV.sab.k===m.k&&dist(p,MAP.fix[m.k])<=R.fix*1.6){SV.sab=null;p.fixes++;SV.sabCd=Math.max(SV.sabCd,t+20000);impsMe();svEv({k:'fixed',s:m.k,x:p.n,by:id})}break;
case'vent':{if(!p||!(p.role==='imp'||p.role2==='eng')||!p.alive||SV.ph!=='play'||!SV.set.vents)return;
 if(m.a==='in'){const v=ventById(m.v);if(!v||p.vent||dist(p,v)>R.vent*1.8)return;p.vent=v.id;p.x=v.x;p.y=v.y;p.vents++;NET.send(id,{t:'tp',x:v.x,y:v.y});svEv({k:'vent',v:v.id,a:'in'})}
 else if(m.a==='go'){const v=ventById(p.vent);if(!v||!v.to.includes(m.v))return;const n=ventById(m.v);p.vent=n.id;p.x=n.x;p.y=n.y;p.vents++;NET.send(id,{t:'tp',x:n.x,y:n.y})}
 else if(m.a==='out'&&p.vent){const v=ventById(p.vent);p.vent=null;svEv({k:'vent',v:v.id,a:'out'})}
 sendMe(id);break}
case'protect':{const v=SV.players[m.v];if(!p||!v||p.role2!=='tea'||!p.alive||p.protUsed||!v.alive||v.id===id||SV.ph!=='play'||dist(p,v)>R.prot*1.6)return;
 v.shield=t+30000;p.protUsed=true;p.protWho=v.id;NET.send(id,{t:'ev',k:'toast',x:v.n+' ist jetzt 30 Sekunden beschützt.'});sendMe(v.id);sendMe(id);break}
case'cam':if(p){if(m.on&&SV.ph==='play'&&p.alive)SV.watch[id]=1;else delete SV.watch[id]}break;
case'vote':if(p&&p.alive&&SV.ph==='meeting'&&SV.mt.st==='vote'&&!(id in SV.mt.votes)&&(m.v==='skip'||(SV.players[m.v]&&SV.players[m.v].alive))){SV.mt.votes[id]=m.v;svEv({k:'voted'});
 if(plist().filter(q=>q.alive).every(q=>q.id in SV.mt.votes))svTally()}break;
case'chat':if(p&&p.alive&&SV.ph==='meeting'){const x=String(m.x||'').replace(/[<>]/g,'').trim().slice(0,120);if(x){SV.mt.chat.push([p.n,p.c,x]);if(SV.mt.chat.length>40)SV.mt.chat.shift()}}break}}

function svStart(){const ps=plist().filter(p=>p.conn),S=SV.set;if(ps.length<need()){SV.ph='lobby';return}
 const ids=shuffleA(ps.map(p=>p.id)),t=now();SV.round++;
 ps.forEach(p=>{p.role=ids.indexOf(p.id)<S.imp?'imp':'crew';p.role2=null;p.alive=true;p.done=[];p.bells=S.bells;p.kcd=t+Math.max(20000,SV.set.kcd*600);p.kcdUsed=false;p.right=0;p.wrong=0;p.vent=null;p.shield=false;p.exam=null;p.pcd=t+45000;p.protUsed=false;p.protWho=null;p.saved=0;p.kills=0;p.fixes=0;p.vImp=0;p.vents=0;
  p.tasks=shuffleA(MAP.stations.map(s=>s.id)).slice(0,S.tasks)});
 // Sonderrollen: zufällige Reihenfolge, es bleibt immer mindestens ein normales Crew-Mitglied
 if(S.prf){const imps=shuffleA(ps.filter(p=>p.role==='imp'));if(imps.length)imps[0].role2='prf'}
 const crew=shuffleA(ps.filter(p=>p.role==='crew'));for(const r of shuffleA(['det','tea','eng','elec'].filter(r=>S[r])))if(crew.length>=2)crew.pop().role2=r;
 SV.bodies=[];SV.sab=null;SV.sabCd=t+20000;SV.doors={};SV.dcd=t+20000;SV.watch={};SV.mt=null;SV.ej=null;SV.end=null;SV.ph='play';SV.gid=(SV.gid||0)+1;
 placeAll();ps.forEach(p=>sendMe(p.id));svEv({k:'start'})}

// Alle um den Tisch in der Aula verteilen (2 Ringe bei vielen Spielern); kurz keine alten Positionen annehmen
function placeAll(){const al=plist().filter(p=>p.conn),t=now(),inner=Math.min(al.length,10);al.forEach((p,i)=>{const ring=i<inner?0:1,n=ring?al.length-inner:inner,k=ring?i-inner:i,a=k/n*Math.PI*2+(ring?Math.PI/n:0);
 p.x=MAP.spawn.x+Math.cos(a)*(ring?230:130);p.y=MAP.spawn.y+Math.sin(a)*(ring?110:62);p.m=0;p.vent=null;p.lock=t+700;NET.send(p.id,{t:'tp',x:p.x,y:p.y})})}

function svExamFail(p){const by=SV.players[p.exam&&p.exam.by];p.exam=null;p.alive=false;SV.bodies.push({id:p.id,x:p.x,y:p.y,c:p.c,h:p.h});
 if(by){by.kills=(by.kills||0)+1;NET.send(by.id,{t:'ev',k:'toast',x:p.n+' ist bei der Prüfung durchgefallen!'})}
 NET.send(p.id,{t:'ev',k:'killed',by:by?by.c:0,bh:by?by.h:'',exam:1});sendMe(p.id);svCheck()}
function svMeeting(caller,body){const t=now(),S=SV.set;SV.ph='meeting';SV.mid=(SV.mid||0)+1;SV.sab=null;SV.doors={};SV.watch={};
 plist().forEach(p=>{p.vent=null;p.shield=false;p.exam=null;if(p.role2==='tea')p.protUsed=false;sendMe(p.id)});
 SV.mt={caller:caller.n,cc:caller.c,ch:caller.h,body:body?SV.players[body.id].n:null,bc:body?body.c:null,st:S.disc>0?'talk':'vote',until:t+2500+(S.disc>0?S.disc:S.vote)*1000,votes:{},chat:[],res:null};
 svEv({k:'meeting',r:body?'report':'bell',c:caller.c,h:caller.h,n:caller.n,bc:body?body.c:null,bn:body?SV.players[body.id].n:null})}

function svTally(){const mt=SV.mt,cnt={};for(const v in mt.votes){const k=mt.votes[v];(cnt[k]=cnt[k]||[]).push(v);const tg=SV.players[k];if(tg&&tg.role==='imp'&&SV.players[v])SV.players[v].vImp++}
 let best=null,max=0,tie=false;for(const k in cnt){const n=cnt[k].length;if(n>max){max=n;best=k;tie=false}else if(n===max)tie=true}
 const out=(!best||tie||best==='skip')?null:best;mt.st='res';mt.until=now()+5000;mt.res={cnt,out};
 if(out)SV.players[out].alive=false}

function svCheck(){if(SV.ph==='end'||SV.ph==='lobby'||SV.ph==='count')return;
 const crew=plist().filter(p=>p.role==='crew'),total=crew.length*SV.set.tasks,done=crew.reduce((a,p)=>a+p.done.length,0);
 if(impsAlive()===0)return svEnd('crew','Alle Impostors wurden enttarnt!');
 if(total&&done>=total)return svEnd('crew','Alle Aufgaben sind erledigt!');
 if(SV.ph!=='meeting'&&SV.ph!=='eject'&&impsAlive()>=crewAlive())return svEnd('imp','Die Impostors sind in der Überzahl.')}

function svEnd(w,why){SV.ph='end';SV.sab=null;SV.doors={};SV.watch={};plist().forEach(p=>{if(p.vent){p.vent=null;sendMe(p.id)}});
 plist().forEach(p=>{const win=(p.role==='imp')===(w==='imp');let pts=(win?(p.role==='imp'?3:2):0)+(p.role==='crew'&&p.done.length>=SV.set.tasks?1:0)+Math.min(2,p.vImp);
  const s=SV.score[p.n]||(SV.score[p.n]={c:p.c,h:p.h,pts:0,wins:0,games:0});s.c=p.c;s.h=p.h;s.pts+=pts;s.games++;if(win)s.wins++;p.lastPts=pts});
 SV.end={w,why,roles:plist().map(p=>[p.n,p.c,p.role,p.alive?1:0,p.done.length,p.right,p.wrong,p.h,p.role2||'',p.kills,p.fixes,p.vImp,p.vents,p.saved||0,p.lastPts,p.id])};svEv({k:'end'})}

function svLobby(){for(const id in SV.players){const p=SV.players[id];if(!p.conn){delete SV.players[id];continue}p.role=null;p.role2=null;p.alive=true;p.tasks=[];p.done=[];p.vent=null;p.exam=null}
 SV.ph='lobby';SV.mt=null;SV.ej=null;SV.end=null;SV.sab=null;SV.doors={};SV.bodies=[];SV.watch={};placeAll();plist().forEach(p=>sendMe(p.id));svEv({k:'lobby'})}

function prog(){const crew=plist().filter(p=>p.role==='crew'),total=crew.length*SV.set.tasks;return total?crew.reduce((a,p)=>a+p.done.length,0)/total:0}
const scoreList=()=>Object.entries(SV.score).map(([n,s])=>[n,s.c,s.h,s.pts,s.wins,s.games]).sort((a,b)=>b[3]-a[3]);

function svTick(){const t=now(),S=SV.set;
 for(const p of plist()){if(p.shield&&p.shield<=t){p.shield=false;sendMe(p.id)}if(p.exam&&SV.ph==='play'&&(t>p.exam.until||!p.conn))svExamFail(p)}
 if(SV.ph==='count'&&t>=SV.cnt)svStart();
 if(SV.ph==='play'&&SV.sab&&SV.sab.k==='fire'&&t>SV.sab.until){svEnd('imp','Der Feueralarm wurde nicht rechtzeitig gestoppt!')}
 for(const r in SV.doors)if(t>=SV.doors[r])delete SV.doors[r];
 if(SV.ph==='meeting'){const mt=SV.mt;
  if(mt.st==='talk'&&t>=mt.until){mt.st='vote';mt.until=t+S.vote*1000}
  else if(mt.st==='vote'&&t>=mt.until)svTally();
  else if(mt.st==='res'&&t>=mt.until){const o=mt.res.out?SV.players[mt.res.out]:null;
   SV.ej=o?{n:o.n,c:o.c,h:o.h,imp:S.confirm?(o.role==='imp'?1:0):-1,left:S.confirm?impsAlive():-1}:{n:null};SV.ph='eject';SV.phaseUntil=t+6500;svEv({k:'eject'})}}
 if(SV.ph==='eject'&&t>=SV.phaseUntil){SV.ej=null;SV.mt=null;SV.bodies=[];SV.ph='play';svCheck();
  if(SV.ph==='play'){plist().forEach(p=>{if(p.role==='imp'){p.kcd=t+S.kcd*1000;p.kcdUsed=false}});SV.sabCd=Math.max(SV.sabCd,t+15000);placeAll();plist().forEach(p=>sendMe(p.id))}}
 const mt=SV.mt;
 NET.all({t:'s',ph:SV.ph,set:S,gid:SV.gid||0,mid:SV.mid||0,cnt:SV.ph==='count'?Math.max(0,SV.cnt-t):0,
  pl:plist().map(p=>[p.id,p.n,p.c,Math.round(p.x),Math.round(p.y),p.d,p.m,p.alive?1:0,p.conn?1:0,p.h,p.lv,p.vent?1:0]),
  bo:SV.bodies.map(b=>[b.id,Math.round(b.x),Math.round(b.y),b.c,b.h]),
  pr:prog(),sab:SV.sab?{k:SV.sab.k,left:SV.sab.until?Math.max(0,SV.sab.until-t):0}:null,dr:Object.keys(SV.doors),cw:Object.keys(SV.watch).length?1:0,
  sc:(SV.ph==='lobby'||SV.ph==='end'||SV.ph==='count')?scoreList():null,
  mt:mt?{caller:mt.caller,cc:mt.cc,ch:mt.ch,body:mt.body,bc:mt.bc,st:mt.st,left:Math.max(0,mt.until-t),voted:Object.keys(mt.votes),chat:mt.chat,
   res:mt.res?{cnt:S.anon?Object.fromEntries(Object.entries(mt.res.cnt).map(([k,v])=>[k,v.map(()=>'?')])):mt.res.cnt,out:mt.res.out}:null}:null,
  ej:SV.ej,end:SV.end})}
const shuffleA=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
