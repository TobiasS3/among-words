// Among Words – Spiellogik. Läuft nur im Browser des Hosts, der Host entscheidet alles.
const SV={players:{},ph:'lobby',bodies:[],sab:null,sabCd:0,mt:null,ej:null,end:null,loop:null,phaseUntil:0,
set:{imp:1,kcd:25,disc:45,vote:30,tasks:4,lvl:1,vis:2,spd:2,bells:1,confirm:1,killq:0,sab:1,anon:0}};
const R={kill:135,rep:150,use:100,bell:120,fix:130};
const now=()=>Date.now();
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const plist=()=>Object.values(SV.players);
const impsAlive=()=>plist().filter(p=>p.role==='imp'&&p.alive).length;
const crewAlive=()=>plist().filter(p=>p.role==='crew'&&p.alive).length;

function svInit(){NET.onJoin=id=>{};NET.onLeave=svLeave;NET.onMsg=svMsg;NET.onHostLocal=m=>svMsg('H',m);
 clearInterval(SV.loop);SV.loop=setInterval(svTick,NET.rate())}

function freeColor(want){const used=plist().map(p=>p.c);if(want!=null&&!used.includes(want))return want;for(let i=0;i<COLORS.length;i++)if(!used.includes(i))return i;return 0}
function cleanName(n,id){n=String(n||'').replace(/[<>]/g,'').trim().slice(0,14)||'Spieler';let base=n,k=2;while(plist().some(p=>p.id!==id&&p.n===n))n=base.slice(0,12)+' '+k++;return n}

function svLeave(id){const p=SV.players[id];if(!p)return;
 if(SV.ph==='lobby'){delete SV.players[id]}else{p.conn=false;p.alive=false;svEv({k:'toast',x:p.n+' hat das Spiel verlassen.'});svCheck()}}

function sendMe(id){const p=SV.players[id];if(!p)return;const t=now();
 NET.send(id,{t:'me',id,role:p.role,team:p.role==='imp'?plist().filter(q=>q.role==='imp'&&q.id!==id).map(q=>q.id):[],tasks:p.tasks,done:p.done,kcd:Math.max(0,p.kcd-t),scd:Math.max(0,SV.sabCd-t),bells:p.bells})}
const svEv=e=>NET.all(Object.assign({t:'ev'},e));

function svMsg(id,m){const p=SV.players[id],t=now();if(!m||!m.t)return;
switch(m.t){
case'hello':{if(SV.ph!=='lobby'&&!p){NET.send(id,{t:'deny',why:'Das Spiel läuft schon. Warte, bis die Runde vorbei ist.'});return}
 if(plist().length>=12&&!p){NET.send(id,{t:'deny',why:'Die Lobby ist voll (12 Spieler).'});return}
 SV.players[id]={id,n:cleanName(m.n,id),c:freeColor(m.c),x:MAP.spawn.x,y:MAP.spawn.y,d:1,m:0,alive:true,role:null,tasks:[],done:[],bells:0,kcd:0,conn:true,right:0,wrong:0};
 NET.send(id,{t:'welcome',id});svEv({k:'join',x:SV.players[id].n});break}
case'color':if(p&&SV.ph==='lobby')p.c=freeColor(m.c);break;
case'pos':if(p&&(SV.ph==='play')){p.x=Math.max(0,Math.min(MAP.W,+m.x||0));p.y=Math.max(0,Math.min(MAP.H,+m.y||0));p.d=m.d<0?-1:1;p.m=m.m?1:0}break;
case'set':if(id==='H'&&SV.ph==='lobby'&&m.k in SV.set)SV.set[m.k]=+m.v;break;
case'start':if(id==='H')svStart();break;
case'lobby':if(id==='H')svLobby();break;
case'stat':if(p){p.right=+m.r||0;p.wrong=+m.w||0}break;
case'kill':{const v=SV.players[m.v];if(!p||!v||SV.ph!=='play'||p.role!=='imp'||!p.alive||!v.alive||v.role!=='crew')return;
 if(t<p.kcd){NET.send(id,{t:'ev',k:'toast',x:'Noch '+Math.ceil((p.kcd-t)/1000)+' s Abklingzeit.'});sendMe(id);return}
 if(dist(p,v)>R.kill*2.2){NET.send(id,{t:'ev',k:'toast',x:'Zu weit weg – geh näher hin!'});return}
 v.alive=false;SV.bodies.push({id:v.id,x:v.x,y:v.y,c:v.c});p.kcd=t+SV.set.kcd*1000;
 p.x=v.x;p.y=v.y;NET.send(v.id,{t:'ev',k:'killed'});NET.send(id,{t:'ev',k:'kill',x:v.x,y:v.y});sendMe(id);sendMe(v.id);svCheck();break}
case'killfail':if(p&&p.role==='imp'){p.kcd=t+Math.round(SV.set.kcd*600);sendMe(id)}break;
case'report':{const b=SV.bodies.find(x=>x.id===m.b);if(!p||!b||!p.alive||SV.ph!=='play'||dist(p,b)>R.rep*1.6)return;svMeeting(p,b);break}
case'bell':if(!p||!p.alive||SV.ph!=='play'||p.bells<=0||dist(p,MAP.bell)>R.bell*1.6)return;
 if(SV.sab&&SV.sab.k==='fire'){NET.send(id,{t:'ev',k:'toast',x:'Während des Feueralarms geht die Glocke nicht!'});return}
 p.bells--;svMeeting(p,null);break;
case'task':if(p&&SV.ph==='play'&&p.role==='crew'&&p.tasks.includes(m.s)&&!p.done.includes(m.s)){p.done.push(m.s);sendMe(id);svCheck()}break;
case'sab':if(p&&p.role==='imp'&&p.alive&&SV.ph==='play'&&SV.set.sab&&!SV.sab&&t>=SV.sabCd&&SABS[m.k]){
 SV.sab={k:m.k,until:m.k==='fire'?t+45000:0};SV.sabCd=t+35000;plist().filter(q=>q.role==='imp').forEach(q=>sendMe(q.id));svEv({k:'sab',s:m.k})}break;
case'sabfail':if(p&&p.role==='imp'){SV.sabCd=Math.max(SV.sabCd,t+15000);plist().filter(q=>q.role==='imp').forEach(q=>sendMe(q.id))}break;
case'fix':if(p&&p.alive&&SV.ph==='play'&&SV.sab&&SV.sab.k===m.k&&dist(p,MAP.fix[m.k])<=R.fix*1.6){SV.sab=null;SV.sabCd=Math.max(SV.sabCd,t+20000);plist().filter(q=>q.role==='imp').forEach(q=>sendMe(q.id));svEv({k:'fixed',s:m.k,x:p.n})}break;
case'vote':if(p&&p.alive&&SV.ph==='meeting'&&SV.mt.st==='vote'&&!(id in SV.mt.votes)&&(m.v==='skip'||(SV.players[m.v]&&SV.players[m.v].alive))){SV.mt.votes[id]=m.v;svEv({k:'voted'});
 if(plist().filter(q=>q.alive).every(q=>q.id in SV.mt.votes))svTally()}break;
case'chat':if(p&&p.alive&&SV.ph==='meeting'){const x=String(m.x||'').replace(/[<>]/g,'').trim().slice(0,120);if(x){SV.mt.chat.push([p.n,p.c,x]);if(SV.mt.chat.length>40)SV.mt.chat.shift()}}break}}

function svStart(){const ps=plist().filter(p=>p.conn),S=SV.set;if(ps.length<Math.max(3,S.imp*2+1))return;
 const ids=shuffleA(ps.map(p=>p.id)),t=now();
 ps.forEach(p=>{p.role=ids.indexOf(p.id)<S.imp?'imp':'crew';p.alive=true;p.done=[];p.bells=S.bells;p.kcd=t+12000;p.right=0;p.wrong=0;
  p.tasks=shuffleA(MAP.stations.map(s=>s.id)).slice(0,S.tasks)});
 SV.bodies=[];SV.sab=null;SV.sabCd=t+20000;SV.mt=null;SV.ej=null;SV.end=null;SV.ph='play';
 placeAll();ps.forEach(p=>sendMe(p.id));svEv({k:'start'})}

function placeAll(){const al=plist().filter(p=>p.conn);al.forEach((p,i)=>{const a=i/al.length*Math.PI*2;p.x=MAP.spawn.x+Math.cos(a)*120;p.y=MAP.spawn.y+Math.sin(a)*70;NET.send(p.id,{t:'tp',x:p.x,y:p.y})})}

function svMeeting(caller,body){const t=now(),S=SV.set;SV.ph='meeting';SV.sab=null;
 SV.mt={caller:caller.n,cc:caller.c,body:body?SV.players[body.id].n:null,bc:body?body.c:null,st:S.disc>0?'talk':'vote',until:t+(S.disc>0?S.disc:S.vote)*1000,votes:{},chat:[],res:null};
 svEv({k:'meeting',r:body?'report':'bell'})}

function svTally(){const mt=SV.mt,cnt={};for(const v in mt.votes){const k=mt.votes[v];(cnt[k]=cnt[k]||[]).push(v)}
 let best=null,max=0,tie=false;for(const k in cnt){const n=cnt[k].length;if(n>max){max=n;best=k;tie=false}else if(n===max)tie=true}
 const out=(!best||tie||best==='skip')?null:best;mt.st='res';mt.until=now()+5000;mt.res={cnt,out};
 if(out)SV.players[out].alive=false}

function svCheck(){if(SV.ph==='end'||SV.ph==='lobby')return;
 const crew=plist().filter(p=>p.role==='crew'),total=crew.length*SV.set.tasks,done=crew.reduce((a,p)=>a+p.done.length,0);
 if(impsAlive()===0)return svEnd('crew','Alle Impostors wurden enttarnt!');
 if(total&&done>=total)return svEnd('crew','Alle Aufgaben sind erledigt!');
 if(SV.ph!=='meeting'&&SV.ph!=='eject'&&impsAlive()>=crewAlive())return svEnd('imp','Die Impostors sind in der Überzahl.')}

function svEnd(w,why){SV.ph='end';SV.sab=null;SV.end={w,why,roles:plist().map(p=>[p.n,p.c,p.role,p.alive?1:0,p.done.length,p.right,p.wrong])};svEv({k:'end'})}

function svLobby(){for(const id in SV.players){const p=SV.players[id];if(!p.conn){delete SV.players[id];continue}p.role=null;p.alive=true;p.tasks=[];p.done=[]}
 SV.ph='lobby';SV.mt=null;SV.ej=null;SV.end=null;SV.sab=null;SV.bodies=[];svEv({k:'lobby'})}

function prog(){const crew=plist().filter(p=>p.role==='crew'),total=crew.length*SV.set.tasks;return total?crew.reduce((a,p)=>a+p.done.length,0)/total:0}

function svTick(){const t=now(),S=SV.set;
 if(SV.ph==='play'&&SV.sab&&SV.sab.k==='fire'&&t>SV.sab.until){svEnd('imp','Der Feueralarm wurde nicht rechtzeitig gestoppt!')}
 if(SV.ph==='meeting'){const mt=SV.mt;
  if(mt.st==='talk'&&t>=mt.until){mt.st='vote';mt.until=t+S.vote*1000}
  else if(mt.st==='vote'&&t>=mt.until)svTally();
  else if(mt.st==='res'&&t>=mt.until){const o=mt.res.out?SV.players[mt.res.out]:null;
   SV.ej=o?{n:o.n,c:o.c,imp:S.confirm?(o.role==='imp'?1:0):-1,left:S.confirm?impsAlive():-1}:{n:null};SV.ph='eject';SV.phaseUntil=t+6000;svEv({k:'eject'})}}
 if(SV.ph==='eject'&&t>=SV.phaseUntil){SV.ej=null;SV.mt=null;SV.bodies=[];SV.ph='play';svCheck();
  if(SV.ph==='play'){plist().forEach(p=>{if(p.role==='imp')p.kcd=t+S.kcd*1000});SV.sabCd=Math.max(SV.sabCd,t+15000);placeAll();plist().forEach(p=>sendMe(p.id))}}
 const mt=SV.mt;
 NET.all({t:'s',ph:SV.ph,set:S,
  pl:plist().map(p=>[p.id,p.n,p.c,Math.round(p.x),Math.round(p.y),p.d,p.m,p.alive?1:0,p.conn?1:0]),
  bo:SV.bodies.map(b=>[b.id,Math.round(b.x),Math.round(b.y),b.c]),
  pr:prog(),sab:SV.sab?{k:SV.sab.k,left:SV.sab.until?Math.max(0,SV.sab.until-t):0}:null,
  mt:mt?{caller:mt.caller,cc:mt.cc,body:mt.body,bc:mt.bc,st:mt.st,left:Math.max(0,mt.until-t),voted:Object.keys(mt.votes),chat:mt.chat,
   res:mt.res?{cnt:S.anon?Object.fromEntries(Object.entries(mt.res.cnt).map(([k,v])=>[k,v.map(()=>'?')])):mt.res.cnt,out:mt.res.out}:null}:null,
  ej:SV.ej,end:SV.end})}
const shuffleA=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
