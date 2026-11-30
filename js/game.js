// Among Words – Spieler-Client: Menü, Lobby, Bewegung, Zeichnen, Aufgaben, Meetings, Effekte
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={get(k,d){try{const v=localStorage.getItem('aw-'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('aw-'+k,JSON.stringify(v))}catch(e){}}};

/* ---------- Figuren (eigene Sprechblasen-Wesen) ---------- */
function blobSVG(c,mood,size){mood=mood||'';const sz=size?` width="${size}" height="${size}"`:'';
const eyes=mood==='x'?'<path d="M32 40l12 12M44 40L32 52M56 40l12 12M68 40L56 52" stroke="#111" stroke-width="5" stroke-linecap="round"/>':
mood==='sus'?`<ellipse cx="38" cy="46" rx="8" ry="9" fill="#fff"/><ellipse cx="62" cy="46" rx="8" ry="9" fill="#fff"/><circle cx="42" cy="48" r="4" fill="#111"/><circle cx="66" cy="48" r="4" fill="#111"/><path d="M29 40h18M53 40h18" stroke="${c}" stroke-width="8"/><path d="M29 43l18-3M71 43l-18-3" stroke="#111" stroke-width="3" stroke-linecap="round"/>`:
'<ellipse cx="38" cy="45" rx="8" ry="10" fill="#fff"/><ellipse cx="62" cy="45" rx="8" ry="10" fill="#fff"/><circle cx="40" cy="47" r="4.2" fill="#111"/><circle cx="64" cy="47" r="4.2" fill="#111"/><circle cx="41.5" cy="45" r="1.4" fill="#fff"/><circle cx="65.5" cy="45" r="1.4" fill="#fff"/>';
const mouth=mood==='x'?'<path d="M42 66q8-6 16 0" stroke="#111" stroke-width="3.5" fill="none" stroke-linecap="round"/>':mood==='sus'?'<path d="M43 64h14" stroke="#111" stroke-width="3.5" stroke-linecap="round"/>':'<path d="M42 62q8 7 16 0" stroke="#111" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
const P='M18 18H82A12 12 0 0 1 94 30V66A12 12 0 0 1 82 78H44L26 91L30 78H18A12 12 0 0 1 6 66V30A12 12 0 0 1 18 18Z';
return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"${sz} aria-hidden="true"><defs><linearGradient id="awsh" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient></defs><ellipse cx="50" cy="96" rx="28" ry="4" fill="#000" opacity=".3"/><path d="M50 18V8" stroke="${c}" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="6" r="4.5" fill="#ffd23f"/><path d="${P}" fill="${c}"/><path d="${P}" fill="url(#awsh)"/><path d="M16 26q2-4 8-4h22" stroke="#fff" stroke-opacity=".5" stroke-width="4" fill="none" stroke-linecap="round"/>${eyes}${mouth}</svg>`}
const blob=(ci,mood,size,cls)=>`<span class="${cls||''}">${blobSVG(typeof ci==='number'?COLORS[ci]:ci,mood,size||48)}</span>`;
const IMG={};
function blobImg(ci,mood){const k=ci+'|'+(mood||'');if(!IMG[k]){const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(blobSVG(COLORS[ci],mood,200));IMG[k]=im}return IMG[k]}

/* ---------- Zustand ---------- */
let ME={id:null,role:null,team:[],tasks:[],done:[],kcdUntil:0,scdUntil:0,bells:0};
let SN=null,PH='menu',code='',others={},my={x:MAP.spawn.x,y:MAP.spawn.y,d:1,m:0},input={x:0,y:0},keys={};
let modal=null,stats={r:0,w:0,mist:[]},lastSend=0,lastSent='',stepT=0,mtShowAt=0,lobbySig='',menuColor=store.get('color',Math.floor(Math.random()*12)),myName=store.get('name','');
A.fx=store.get('fx',true);
const amHost=()=>NET.isHost;
const meP=()=>SN&&SN.pl.find(p=>p[0]===ME.id);
const alive=()=>{const p=meP();return p?!!p[7]:true};

/* ---------- Sternenhimmel (Menü) ---------- */
const sky=$('sky'),sx=sky.getContext('2d');let stars=[];
function skySize(){const d=Math.min(2,devicePixelRatio||1);sky.width=innerWidth*d;sky.height=innerHeight*d;stars=Array.from({length:160},()=>({x:Math.random()*sky.width,y:Math.random()*sky.height,z:Math.random()*.85+.15}))}
skySize();addEventListener('resize',()=>{skySize();resize()});
let parts=[];
function skyDraw(){sx.clearRect(0,0,sky.width,sky.height);if(PH!=='play'||parts.length){for(const s of stars){s.x-=(RM?0:.15)*s.z;if(s.x<0)s.x=sky.width;sx.globalAlpha=.25+s.z*.7;sx.fillStyle='#fff';sx.fillRect(s.x,s.y,s.z*2,s.z*2)}}
 for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.vy+=.25;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;sx.save();sx.globalAlpha=1;sx.translate(p.x,p.y);sx.rotate(p.r);sx.fillStyle=p.c;sx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);sx.restore();if(p.y>sky.height+40)parts.splice(i,1)}sx.globalAlpha=1}
function confetti(cs){if(RM)return;sky.style.zIndex=16;for(let i=0;i<200;i++)parts.push({x:sky.width/2+(Math.random()-.5)*sky.width*.4,y:sky.height*.3,vx:(Math.random()-.5)*26,vy:-Math.random()*20-6,r:Math.random()*6,vr:(Math.random()-.5)*.4,s:10+Math.random()*12,c:pick(cs)});setTimeout(()=>sky.style.zIndex=0,6000)}

/* ---------- UI-Helfer ---------- */
const scr=$('scr');
function toast(x,ms){const d=document.createElement('div');d.className='toast';d.textContent=x;document.body.append(d);setTimeout(()=>d.remove(),ms||2600)}
function splash(cls,title,text,ms,color){const d=document.createElement('div');d.className='splash '+cls;d.innerHTML=`<div><div class="ttl" style="color:${color||'#fff'}">${title}</div>${text?`<p>${text}</p>`:''}</div>`;document.body.append(d);setTimeout(()=>d.remove(),ms||2200);return d}
const on=(id,f)=>{const e=$(id);if(e)e.onclick=ev=>{A.init();sfx.click();f(ev)}};
function soundBtns(){$('snd').classList.toggle('off',!A.fx);$('mus').classList.toggle('off',!A.mu)}
$('snd').onclick=()=>{A.init();A.fx=!A.fx;store.set('fx',A.fx);soundBtns();sfx.click()};
$('mus').onclick=()=>{A.init();A.music(!A.mu);store.set('mu',A.mu);soundBtns()};
document.addEventListener('pointerdown',()=>{A.init();if(store.get('mu',false)&&!A.mu){A.music(true);soundBtns()}},{once:true});
function setScreen(name){PH=name;$('scr').classList.toggle('hide',name==='play');$('game').classList.toggle('hide',name!=='play');document.querySelectorAll('.hud').forEach(h=>h.classList.toggle('hide',name!=='play'))}

/* ---------- Menü ---------- */
function showMenu(err){setScreen('menu');const qc=(new URLSearchParams(location.search).get('code')||'').toUpperCase().slice(0,4);
scr.innerHTML=`<div class="wrap">
<h1 class="logo"><small>Among</small><b>WORDS</b></h1>
<p class="tag">Ein Impostor versteckt sich zwischen den Wörtern.<br>Erledigt Stilmittel-Aufgaben – und findet ihn!</p>
<div class="crowd">${[0,1,9,3,4].map((c,i)=>`<span class="fl" style="animation-delay:${i*-.6}s">${blobSVG(i===2?'#ff4b3e':COLORS[c],i===2?'sus':'',i===2?90:62)}</span>`).join('')}</div>
<div class="panel"><h2>Dein Name</h2><input id="nm" maxlength="14" placeholder="z. B. Tobias" value="${esc(myName)}">
<h2 style="margin-top:14px">Deine Farbe</h2><div class="colors">${COLORS.map((c,i)=>`<button data-c="${i}" class="${i===menuColor?'on':''}" aria-label="${COLOR_NAMES[i]}">${blobSVG(c,'',40)}</button>`).join('')}</div></div>
<div class="panel"><h2>Lobby beitreten</h2><div class="row"><input id="cd" class="code-in" maxlength="4" placeholder="CODE" value="${esc(qc)}" autocomplete="off"><button class="alt" id="jn" style="flex:none">Beitreten</button></div></div>
<button class="big" id="mk">Neue Lobby erstellen</button>
<p class="err" id="er">${esc(err||'')}</p>
<button class="ghost" id="how">So geht's</button>
<p class="mut" style="text-align:center;font-size:13px;margin:0">Funktioniert am Handy, Tablet und PC. Alle brauchen Internet.</p>
</div>`;
$('nm').oninput=e=>{myName=e.target.value;store.set('name',myName)};
scr.querySelectorAll('.colors button').forEach(b=>b.onclick=()=>{A.init();sfx.click();menuColor=+b.dataset.c;store.set('color',menuColor);scr.querySelectorAll('.colors button').forEach(x=>x.classList.toggle('on',x===b))});
$('cd').oninput=e=>{e.target.value=e.target.value.toUpperCase().replace(/[^A-Z]/g,'')};
const need=()=>{if(!myName.trim()){$('er').textContent='Gib zuerst deinen Namen ein.';$('nm').focus();return false}return true};
on('mk',()=>{if(!need())return;$('er').textContent='Lobby wird erstellt …';svInit();NET.onLocal=onMsg;
 NET.host({ready:c=>{code=c;svMsg('H',{t:'hello',n:myName,c:menuColor});ME.id='H'},error:t=>$('er').textContent=t})});
on('jn',()=>{if(!need())return;const c=$('cd').value.trim().toUpperCase();if(c.length!==4){$('er').textContent='Der Code hat 4 Buchstaben.';return}
 $('er').textContent='Verbinde …';NET.onMsg=(f,m)=>onMsg(m);code=c;
 NET.join(c,{open:()=>NET.up({t:'hello',n:myName,c:menuColor}),close:()=>lost(),error:t=>{$('er').textContent=t;NET.close()}})});
on('how',showHow)}
function lost(){if(PH==='menu')return;NET.close();PH='menu';closeAll();showMenu('Die Verbindung zum Host ist abgebrochen.')}

function showHow(){const d=document.createElement('div');d.className='ov';d.innerHTML=`<div class="box"><div class="head"><h2 style="margin:0">So geht's</h2><button class="x" id="hx" aria-label="Schließen">×</button></div>
<div class="steps">
<div>${blob(0,'',52)}<p><b>Lobby & Code</b>Einer erstellt eine Lobby, alle anderen geben den 4-stelligen Code ein. Ab 4 Spielern macht's richtig Spaß.</p></div>
<div>${blob(2,'',52)}<p><b>Crew: Aufgaben lösen</b>In jedem Raum der Schule warten Stilmittel-Aufgaben: erkennen, zuordnen, Klimax bauen, Sprint … Wenn alle Aufgaben erledigt sind, gewinnt die Crew.</p></div>
<div>${blob('#ff4b3e','sus',52)}<p><b>Impostor: ausschalten & sabotieren</b>Der Impostor schaltet heimlich Crew-Mitglieder aus und sabotiert: Stromausfall, WLAN weg, Feueralarm. Je nach Einstellung muss er dafür erst eine Stilmittel-Frage richtig beantworten!</p></div>
<div>${blob(4,'',52)}<p><b>Melden & Glocke</b>Wer eine ausgeschaltete Figur findet, meldet sie. In der Aula hängt die Schulglocke für ein Notfall-Meeting.</p></div>
<div>${blob(5,'',52)}<p><b>Diskutieren & abstimmen</b>Im Meeting wird diskutiert und abgestimmt. Wer die meisten Stimmen hat, fliegt raus. Die Crew gewinnt, wenn alle Impostors draußen sind.</p></div>
<div>${blob(3,'x',52)}<p><b>Als Geist weitermachen</b>Ausgeschaltete Spieler werden Geister: Sie gehen durch Wände und können weiter Aufgaben erledigen.</p></div>
</div>
<p class="mut" style="margin:0">Steuerung: Joystick links (oder WASD/Pfeiltasten), Knöpfe rechts. Tastatur: E benutzen, R melden, Q ausschalten, F sabotieren, M Karte.</p>
<button class="big" id="hok">Alles klar!</button></div>`;document.body.append(d);const c=()=>{sfx.click();d.remove()};$('hx').onclick=c;$('hok').onclick=c}

/* ---------- Lobby ---------- */
const SETS=[['imp','Impostors',[[1,'1'],[2,'2'],[3,'3']]],['kcd','Ausschalt-Abklingzeit',[[15,'15 s'],[25,'25 s'],[35,'35 s'],[45,'45 s']]],
['disc','Diskussion',[[0,'aus'],[30,'30 s'],[45,'45 s'],[60,'60 s'],[90,'90 s'],[120,'2 min']]],['vote','Abstimmung',[[15,'15 s'],[30,'30 s'],[45,'45 s'],[60,'60 s']]],
['tasks','Aufgaben pro Spieler',[[3,'3'],[4,'4'],[5,'5'],[6,'6']]],['lvl','Schwierigkeit',[[1,'Leicht'],[2,'Mittel'],[3,'Schwer']]],
['vis','Sicht der Crew',[[1,'klein'],[2,'normal'],[3,'groß']]],['spd','Lauftempo',[[1,'langsam'],[2,'normal'],[3,'schnell']]],
['bells','Notfall-Glocke pro Spieler',[[0,'0'],[1,'1'],[2,'2']]],['killq','Impostor-Quiz vorm Ausschalten',[[1,'an'],[0,'aus']]],
['sab','Sabotage',[[1,'an'],[0,'aus']]],['confirm','Rolle beim Rauswurf zeigen',[[1,'an'],[0,'aus']]],['anon','Anonyme Abstimmung',[[0,'aus'],[1,'an']]]];
function showLobby(){setScreen('lobby');const s=SN,host=amHost(),n=s.pl.length,need=Math.max(3,s.set.imp*2+1),mine=meP();
const sig=JSON.stringify([s.pl.map(p=>[p[0],p[1],p[2]]),s.set,host]);if(sig===lobbySig&&scr.querySelector('#lobbyw'))return;lobbySig=sig;
const link=location.origin+location.pathname+'?code='+code+(NET.mode==='local'?'&local':NET.mode==='peer'?'&p2p':'');
const used=s.pl.map(p=>p[2]);
scr.innerHTML=`<div class="wrap" id="lobbyw">
<p class="mut" style="text-align:center;margin:8px 0 0">Lobby-Code</p><div class="code">${esc(code)}</div>
<div class="two"><button id="cp">Link kopieren</button><button class="ghost" id="lv">Verlassen</button></div>
<div class="panel"><h2>Spieler (${n}/12)</h2><div class="plist">${s.pl.map(p=>`<div>${blobSVG(COLORS[p[2]],'',54)}<br>${esc(p[1])}${p[0]===ME.id?' (du)':''}${p[0]==='H'?'<span class="hostb">Host</span>':''}</div>`).join('')}</div>
<p class="mut" style="margin:10px 0 0;font-size:14px">${n<need?`Noch ${need-n} Spieler nötig (mindestens ${need} bei ${s.set.imp} Impostor${s.set.imp>1?'s':''}).`:'Bereit! Mehr Spieler = mehr Spaß.'}</p></div>
<div class="panel"><h2>Deine Farbe</h2><div class="colors">${COLORS.map((c,i)=>`<button data-c="${i}" class="${mine&&mine[2]===i?'on':used.includes(i)?'taken':''}" aria-label="${COLOR_NAMES[i]}">${blobSVG(c,'',36)}</button>`).join('')}</div></div>
<div class="panel"><h2>Einstellungen${host?'':' <small class="mut" style="font-size:13px">(nur der Host kann ändern)</small>'}</h2><div class="set">${SETS.map(([k,l,o])=>`<div class="r"><span>${l}</span><div class="seg ${host?'':'ro'}" data-k="${k}">${o.map(([v,t])=>`<button data-v="${v}" class="${s.set[k]==v?'on':''}">${t}</button>`).join('')}</div></div>`).join('')}</div></div>
${host?`<button class="big" id="go" ${n<need?'disabled':''}>Spiel starten</button><p class="mut" style="text-align:center;font-size:13px;margin:0">Du bist Host: Lass diesen Tab offen und das Display an, sonst bricht das Spiel für alle ab.</p>`:'<p class="mut" style="text-align:center">Warte, bis der Host das Spiel startet …</p>'}
</div>`;
on('cp',()=>{try{navigator.clipboard.writeText(link).then(()=>toast('Link kopiert!'),()=>toast(link,6000))}catch(e){toast(link,6000)}});
on('lv',leave);
scr.querySelectorAll('.colors button').forEach(b=>b.onclick=()=>{A.init();sfx.click();menuColor=+b.dataset.c;store.set('color',menuColor);NET.up({t:'color',c:menuColor})});
if(host){scr.querySelectorAll('.seg').forEach(g=>g.querySelectorAll('button').forEach(b=>b.onclick=()=>{A.init();sfx.click();NET.up({t:'set',k:g.dataset.k,v:+b.dataset.v})}));on('go',()=>NET.up({t:'start'}))}}
function leave(){NET.close();location.href=location.pathname+(NET.mode==='local'?'?local':NET.mode==='peer'?'?p2p':'')}

/* ---------- Nachrichten ---------- */
function onMsg(m){if(!m)return;switch(m.t){
case'welcome':ME.id=m.id;NET.gotWelcome=true;break;
case'deny':NET.close();PH='x';showMenu(m.why);break;
case'me':ME.role=m.role;ME.team=m.team;ME.tasks=m.tasks;ME.done=m.done;ME.kcdUntil=Date.now()+m.kcd;ME.scdUntil=Date.now()+m.scd;ME.bells=m.bells;hudTasks();break;
case'tp':my.x=m.x;my.y=m.y;break;
case's':onSnap(m);break;
case'ev':onEv(m);break}}

function onSnap(s){const prev=SN?SN.ph:null;SN=s;
 for(const p of s.pl){const o=others[p[0]];if(!o)others[p[0]]={x:p[3],y:p[4],tx:p[3],ty:p[4],d:p[5],m:p[6]};else{o.tx=p[3];o.ty=p[4];o.d=p[5];o.m=p[6];if(Math.hypot(o.x-o.tx,o.y-o.ty)>300){o.x=o.tx;o.y=o.ty}}}
 if(s.ph==='lobby'){if(PH!=='lobby'||prev!=='lobby')closeAll();showLobby();return}
 if(PH==='menu'||PH==='lobby'){if(s.ph==='play')startGame()}
 if(s.ph==='play'&&PH!=='play')setScreen('play');
 if(s.ph==='meeting'){if(Date.now()>=mtShowAt)meetingUI()}
 else if($('mtov'))$('mtov').remove();
 if(s.ph==='end'&&!$('endov'))endUI();
 if(s.ph==='eject'&&!$('ejov'))ejectUI()}

function onEv(e){switch(e.k){
case'join':if(PH==='lobby'||PH==='menu'){sfx.join()}break;
case'toast':toast(e.x);break;
case'start':break;
case'kill':sfx.kill();const f=document.createElement('div');f.className='flash';document.body.append(f);setTimeout(()=>f.remove(),700);buzz(80);break;
case'killed':closeModal();sfx.kill();setTimeout(sfx.dead,300);buzz([200,100,400]);splash('sp-role','ERWISCHT!','Du bist jetzt ein Geist. Du kannst durch Wände gehen und weiter Aufgaben erledigen – aber nicht mehr reden, melden oder abstimmen.',4200,'#ff4b3e');break;
case'meeting':closeModal();stopAlarm();mtShowAt=Date.now()+2300;
 if(e.r==='report'){sfx.siren();splash('sp-alarm','GEFUNDEN!','Eine ausgeschaltete Figur wurde gemeldet.',2300)}else{sfx.bell();splash('sp-alarm','NOTFALL!','Die Schulglocke wurde geläutet.',2300)}buzz([300,100,300]);break;
case'sab':if(e.s==='light'){sfx.power()}else sfx.sab();buzz([100,50,100]);
 if(ME.role!=='imp')toast(SABS[e.s].n+'! '+SABS[e.s].fix+' reparieren.',3500);if(e.s==='fire')A.loop('fire',sfx.alarm,1100);break;
case'fixed':stopAlarm();sfx.fixed();toast(e.x+' hat '+SABS[e.s].n+' behoben!');if(modal&&modal.fix===e.s)closeModal();break;
case'voted':sfx.vote();break;
case'end':closeModal();stopAlarm();break;
case'lobby':closeAll();stats={r:0,w:0,mist:[]};break}}
const stopAlarm=()=>A.stop('fire');
function closeAll(){closeModal();stopAlarm();['mtov','ejov','endov'].forEach(i=>$(i)&&$(i).remove())}

/* ---------- Spielstart ---------- */
function startGame(){setScreen('play');resize();stats={r:0,w:0,mist:[]};
 const imp=ME.role==='imp',n=SN.set.imp;
 setTimeout(()=>{if(imp){sfx.evil();const tm=ME.team.map(id=>{const p=SN.pl.find(q=>q[0]===id);return p?esc(p[1]):''}).filter(Boolean);
  splash('sp-role','IMPOSTOR',`Schalte die Crew aus, ohne erwischt zu werden – und sabotiere die Schule.${tm.length?'<br>Dein Komplize: <b>'+tm.join(', ')+'</b>':''}`,4300,'#ff4b3e')}
 else{sfx.crew();splash('sp-role','CREW',`Erledige deine Stilmittel-Aufgaben und finde ${n>1?'die '+n+' Impostors':'den Impostor'}!`,4300,'#46d5e6')}},150);hudTasks()}

/* ---------- Spielfeld zeichnen ---------- */
const cv=$('cv'),cx=cv.getContext('2d');let CW=0,CH=0,DPR=1,Z=1;
function resize(){DPR=Math.min(2,devicePixelRatio||1);CW=innerWidth;CH=innerHeight;cv.width=CW*DPR;cv.height=CH*DPR;Z=Math.max(.55,Math.min(1.6,Math.sqrt(CW*CH)/640))}
resize();
let MAPC=null;
function rnd(seed){let s=seed;return()=>(s=(s*16807)%2147483647)/2147483647}
function buildMap(){const c=document.createElement('canvas');c.width=MAP.W;c.height=MAP.H;const g=c.getContext('2d'),R=rnd(7);
 const rect=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
 const rr=(x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.fill()};
 rect(0,0,MAP.W,MAP.H,'#0d1017');
 const hallF='#4b5263';
 for(const h of MAP.halls){rect(h.x,h.y,h.w,h.h,hallF);g.strokeStyle='#ffffff10';g.lineWidth=2;for(let x=h.x;x<h.x+h.w;x+=40){g.beginPath();g.moveTo(x,h.y);g.lineTo(x,h.y+h.h);g.stroke()}}
 for(const r of MAP.rooms){rect(r.x,r.y,r.w,r.h,r.f);g.strokeStyle='#ffffff0d';g.lineWidth=2;
  if(['bib','aula','turn','dir'].includes(r.id)){for(let y=r.y;y<r.y+r.h;y+=22){g.beginPath();g.moveTo(r.x,y);g.lineTo(r.x+r.w,y);g.stroke()}}
  else if(r.id==='kan'){for(let x=r.x;x<r.x+r.w;x+=40)for(let y=r.y;y<r.y+r.h;y+=40)if(((x-r.x)/40+(y-r.y)/40)%2<1)rect(x,y,40,40,'#ffffff08')}
  else{for(let x=r.x;x<r.x+r.w;x+=48){g.beginPath();g.moveTo(x,r.y);g.lineTo(x,r.y+r.h);g.stroke()}for(let y=r.y;y<r.y+r.h;y+=48){g.beginPath();g.moveTo(r.x,y);g.lineTo(r.x+r.w,y);g.stroke()}}
  rect(r.x,r.y,r.w,26,'#00000040')}
 g.strokeStyle='#07090d';g.lineWidth=18;for(const r of [...MAP.rooms,...MAP.halls])g.strokeRect(r.x-4,r.y-4,r.w+8,r.h+8);
 for(const d of MAP.doors){rect(d.x,d.y,d.w,d.h,hallF)}
 // Spinde im Gang
 for(let x=120;x<2240;x+=46){if(MAP.doors.some(d=>x+40>d.x&&x<d.x+d.w))continue;rr(x,524,40,18,3,['#3d6fb5','#c0503a','#3e8e5c','#b59a3d'][Math.floor(x/46)%4]);rect(x+18,528,4,10,'#0006')}
 // Möbel
 for(const o of MAP.obst){if(o.k==='desk'){rr(o.x,o.y,o.w,o.h,6,'#8a6a45');for(let x=o.x+12;x<o.x+o.w-30;x+=60)rr(x,o.y+4,40,24,3,'#1d2a38')}
  else if(o.k==='shelf'){rect(o.x,o.y,o.w,o.h,'#5a3c22');for(let x=o.x+4;x<o.x+o.w-6;x+=9)rect(x,o.y+4+R()*6,7,o.h-10-R()*6,['#c0503a','#3d6fb5','#e0c070','#3e8e5c','#8a5aa8'][Math.floor(R()*5)])}
  else if(o.k==='bench'){rr(o.x,o.y,o.w,o.h,6,'#cfd8dc');for(let x=o.x+20;x<o.x+o.w;x+=50){g.fillStyle=['#46d5e6','#ff5fa2','#b4e04a'][Math.floor(R()*3)];g.beginPath();g.arc(x,o.y+o.h/2,9,0,7);g.fill()}}
  else if(o.k==='table'){rr(o.x,o.y,o.w,o.h,8,'#a8876a');for(let x=o.x+18;x<o.x+o.w;x+=40)rr(x-12,o.y+8,24,24,4,'#e8e2d4')}
  else if(o.k==='piano'){rr(o.x,o.y,o.w,o.h,6,'#111');for(let x=o.x+6;x<o.x+o.w-6;x+=9)rect(x,o.y+o.h-20,7,16,'#f4f4f4')}
  else if(o.k==='rack'){rr(o.x,o.y,o.w,o.h,4,'#10151b');g.strokeStyle='#2a3a4a';g.lineWidth=2;g.strokeRect(o.x,o.y,o.w,o.h)}}
 // Raumdeko
 const R2=MAP.rooms.reduce((a,r)=>(a[r.id]=r,a),{});
 rect(R2.kla.x+120,R2.kla.y+2,280,20,'#1f4a34');rect(R2.chem.x+100,R2.chem.y+2,200,20,'#1d2b40');
 for(let i=0;i<8;i++)for(let j=0;j<3;j++)rect(R2.chem.x+104+i*24,R2.chem.y+4+j*6,20,4,['#ff8a3d','#46d5e6','#b4e04a'][j]);
 const au=R2.aula;rect(au.x,au.y,au.w,46,'#6a1f24');for(let x=au.x;x<au.x+au.w;x+=24)rect(x,au.y,10,46,'#00000025');
 for(let row=0;row<3;row++)for(let x=au.x+60;x<au.x+au.w-60;x+=44){if(Math.abs(x-MAP.spawn.x)<70)continue;rr(x,au.y+250+row*48,30,22,4,'#2b2f3d')}
 const tu=R2.turn;g.strokeStyle='#ffffffaa';g.lineWidth=4;g.strokeRect(tu.x+40,tu.y+60,tu.w-80,tu.h-110);g.beginPath();g.moveTo(tu.x+tu.w/2,tu.y+60);g.lineTo(tu.x+tu.w/2,tu.y+tu.h-50);g.stroke();g.beginPath();g.arc(tu.x+tu.w/2,tu.y+(tu.h+10)/2,60,0,7);g.stroke();
 g.strokeStyle='#ff8a3d';g.lineWidth=5;g.beginPath();g.arc(tu.x+70,tu.y+(tu.h+10)/2,16,0,7);g.stroke();g.beginPath();g.arc(tu.x+tu.w-70,tu.y+(tu.h+10)/2,16,0,7);g.stroke();
 rr(R2.dir.x+160,R2.dir.y+120,120,60,8,'#6b4a2e');g.fillStyle='#3e8e5c';g.beginPath();g.arc(R2.dir.x+40,R2.dir.y+320,22,0,7);g.fill();
 rr(R2.kan.x+20,R2.kan.y+30,200,30,6,'#9aa3b2');
 g.fillStyle='#ffd23f22';g.beginPath();g.ellipse(R2.bib.x+260,R2.bib.y+320,120,40,0,0,7);g.fill();
 for(let i=0;i<4;i++){g.fillStyle='#2a2a2a';g.beginPath();g.arc(R2.mus.x+300+i*30,R2.mus.y+200,14,0,7);g.fill()}
 rr(R2.haus.x+20,R2.haus.y+180,80,100,4,'#4a4a4a');rr(R2.haus.x+250,R2.haus.y+30,90,30,4,'#6b5a3a');
 rr(R2.edv.x+300,R2.edv.y+30,140,24,4,'#e8e8e8');
 // Aufgabenstationen (Grundform)
 for(const s of MAP.stations){rr(s.x-22,s.y-18,44,36,8,'#20283a');rr(s.x-16,s.y-12,32,18,4,'#46d5e655');g.fillStyle='#ffd23f';g.fillRect(s.x-6,s.y+10,12,4)}
 for(const k in MAP.fix){const f=MAP.fix[k];rr(f.x-24,f.y-24,48,48,8,k==='fire'?'#8a1d16':'#3a4252');g.fillStyle='#fff';g.font='bold 24px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(k==='fire'?'!':k==='light'?'⚡':'≋',f.x,f.y+1)}
 // Raumnamen
 g.textAlign='left';g.textBaseline='top';g.font='700 30px "Chakra Petch", sans-serif';
 for(const r of MAP.rooms){g.fillStyle='#ffffff26';g.fillText(r.n.toUpperCase(),r.x+16,r.y+r.h-44)}
 MAPC=c}

const inRect=(x,y,r)=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;
const WALK=[...MAP.rooms,...MAP.halls,...MAP.doors];
const okPt=(x,y)=>WALK.some(r=>inRect(x,y,r))&&!MAP.obst.some(o=>inRect(x,y,o));
const okPos=(x,y)=>{const r=16;return okPt(x,y)&&okPt(x+r,y)&&okPt(x-r,y)&&okPt(x,y+r)&&okPt(x,y-r)&&okPt(x,y+r*.6+4)};

function visR(){const base=[0,210,280,360][SN.set.vis||2];if(ME.role==='imp')return 380;return SN.sab&&SN.sab.k==='light'?base*.38:base}
function draw(t){const g=cx;g.setTransform(DPR,0,0,DPR,0,0);g.fillStyle='#07090d';g.fillRect(0,0,CW,CH);if(!MAPC||!SN)return;
 const ghost=!alive(),z=Z,vw=CW/z,vh=CH/z,camx=my.x-vw/2,camy=my.y-vh/2;
 g.drawImage(MAPC,camx,camy,vw,vh,0,0,CW,CH);
 g.save();g.scale(z,z);g.translate(-camx,-camy);
 const pulse=.5+.5*Math.sin(t/250);
 // eigene Aufgaben leuchten
 if(ME.role==='crew')for(const id of ME.tasks){if(ME.done.includes(id))continue;const s=MAP.stations.find(q=>q.id===id);g.strokeStyle=`rgba(255,210,63,${.4+.6*pulse})`;g.lineWidth=4;g.beginPath();g.roundRect?g.roundRect(s.x-28,s.y-24,56,48,10):g.rect(s.x-28,s.y-24,56,48);g.stroke()}
 if(SN.sab){const f=MAP.fix[SN.sab.k];g.strokeStyle=`rgba(255,75,62,${.4+.6*pulse})`;g.lineWidth=6;g.beginPath();g.arc(f.x,f.y,40+pulse*8,0,7);g.stroke()}
 // Server-LEDs
 for(const o of MAP.obst)if(o.k==='rack')for(let y=o.y+10;y<o.y+o.h-6;y+=14){g.fillStyle=Math.sin(t/120+y)>0?'#7cdb6b':'#1f3a2a';g.fillRect(o.x+8,y,6,4);g.fillStyle=Math.sin(t/90+y*3)>.3?'#46d5e6':'#123';g.fillRect(o.x+22,y,6,4)}
 // Schulglocke
 const b=MAP.bell;g.fillStyle='#b8860b';g.beginPath();g.arc(b.x,b.y,30,0,7);g.fill();g.fillStyle='#ffd23f';g.beginPath();g.arc(b.x,b.y-3,24,0,7);g.fill();g.fillStyle='#7a5a00';g.beginPath();g.arc(b.x,b.y+14,5,0,7);g.fill();
 if(alive()&&ME.bells>0){g.strokeStyle=`rgba(255,210,63,${.3*pulse})`;g.lineWidth=4;g.beginPath();g.arc(b.x,b.y,40,0,7);g.stroke()}
 const R=visR();
 // ausgeschaltete Figuren
 for(const bo of SN.bo){if(!ghost&&Math.hypot(bo[1]-my.x,bo[2]-my.y)>R+40)continue;const im=blobImg(bo[3],'x');g.save();g.translate(bo[1],bo[2]+10);g.rotate(Math.PI/2.2);if(im.complete)g.drawImage(im,-28,-28,56,56);g.restore();
  g.fillStyle='#ff4b3e';g.font='bold 20px sans-serif';g.textAlign='center';g.fillText('!',bo[1]+24,bo[2]-20)}
 // Figuren
 const list=[];for(const p of SN.pl){if(!p[8])continue;const self=p[0]===ME.id,o=others[p[0]];const x=self?my.x:o.x,y=self?my.y:o.y;
  if(!p[7]&&!ghost&&!self)continue;if(!self&&!ghost&&Math.hypot(x-my.x,y-my.y)>R+30)continue;list.push({p,x,y,self,d:self?my.d:o.d,m:self?my.m:o.m})}
 list.sort((a,b)=>a.y-b.y);
 for(const e of list){const p=e.p,dead=!p[7],teamImp=ME.role==='imp'&&(ME.team.includes(p[0])||e.self);
  const im=blobImg(p[2],'');const bob=e.m?Math.abs(Math.sin(t/90))*6:Math.sin(t/400)*1.5;
  g.save();g.globalAlpha=dead?.45:1;g.translate(e.x,e.y-bob);if(e.d<0)g.scale(-1,1);if(dead){g.translate(0,Math.sin(t/300)*4-6)}
  if(im.complete)g.drawImage(im,-32,-46,64,64);g.restore();
  g.globalAlpha=dead?.6:1;g.font='600 15px Inter, sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#000a';g.strokeText(p[1],e.x,e.y-52);g.fillStyle=teamImp?'#ff4b3e':'#fff';g.fillText(p[1],e.x,e.y-52);g.globalAlpha=1}
 g.restore();
 // Sicht / Nebel
 if(!ghost){const r=R*z,gr=g.createRadialGradient(CW/2,CH/2,r*.55,CW/2,CH/2,r);gr.addColorStop(0,'rgba(5,7,11,0)');gr.addColorStop(1,'rgba(5,7,11,.93)');g.fillStyle=gr;g.fillRect(0,0,CW,CH)}
 else{g.fillStyle='rgba(70,213,230,.06)';g.fillRect(0,0,CW,CH)}
 if(SN.sab&&SN.sab.k==='fire'){g.fillStyle=`rgba(255,40,30,${.08+.12*pulse})`;g.fillRect(0,0,CW,CH)}
 // Pfeil zur Sabotage
 if(SN.sab&&alive()){const f=MAP.fix[SN.sab.k],dx=f.x-my.x,dy=f.y-my.y,dd=Math.hypot(dx,dy);if(dd>R*.8){const a=Math.atan2(dy,dx),rad=Math.min(CW,CH)/2-50,ax=CW/2+Math.cos(a)*rad,ay=CH/2+Math.sin(a)*rad;
  g.save();g.translate(ax,ay);g.rotate(a);g.fillStyle=`rgba(255,75,62,${.6+.4*pulse})`;g.beginPath();g.moveTo(22,0);g.lineTo(-12,-16);g.lineTo(-12,16);g.closePath();g.fill();g.restore()}}}

/* ---------- Bewegung ---------- */
function update(dt){if(!SN||SN.ph!=='play')return;let ix=input.x,iy=input.y;
 if(keys.ArrowLeft||keys.a)ix=-1;if(keys.ArrowRight||keys.d)ix=1;if(keys.ArrowUp||keys.w)iy=-1;if(keys.ArrowDown||keys.s)iy=1;
 const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}if(modal){ix=0;iy=0}
 const ghost=!alive(),sp=[0,170,220,275][SN.set.spd||2]*(ghost?1.2:1);
 const nx=my.x+ix*sp*dt,ny=my.y+iy*sp*dt;
 if(ghost){my.x=Math.max(20,Math.min(MAP.W-20,nx));my.y=Math.max(20,Math.min(MAP.H-20,ny))}
 else{if(okPos(nx,my.y))my.x=nx;if(okPos(my.x,ny))my.y=ny}
 if(Math.abs(ix)>.1)my.d=ix<0?-1:1;my.m=l>.15?1:0;
 if(my.m&&!ghost){stepT-=dt;if(stepT<=0){sfx.step();stepT=.32}}
 const now=performance.now(),k=Math.round(my.x)+','+Math.round(my.y)+','+my.d+','+my.m;
 if(now-lastSend>NET.rate()&&(k!==lastSent||now-lastSend>600)){NET.up({t:'pos',x:my.x,y:my.y,d:my.d,m:my.m});lastSend=now;lastSent=k}
 for(const id in others){if(id===ME.id)continue;const o=others[id];const f=Math.min(1,dt*12);o.x+=(o.tx-o.x)*f;o.y+=(o.ty-o.y)*f}}

let lt=performance.now(),hudT=0;
function frame(t){const dt=Math.min(.05,(t-lt)/1000);lt=t;skyDraw();
 if(PH==='play'){update(dt);draw(t);hudT-=dt;if(hudT<=0){hud();hudT=.15}}
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);

/* ---------- Steuerung ---------- */
const joy=$('joy'),stick=$('stick'),knob=stick.firstElementChild;let jid=null,jx=0,jy=0;
joy.addEventListener('pointerdown',e=>{A.init();jid=e.pointerId;jx=e.clientX;jy=e.clientY;joy.setPointerCapture(jid);stick.style.display='block';stick.style.left=jx+'px';stick.style.top=jy+'px';knob.style.transform=''});
joy.addEventListener('pointermove',e=>{if(e.pointerId!==jid)return;let dx=e.clientX-jx,dy=e.clientY-jy;const l=Math.hypot(dx,dy),m=55;if(l>m){dx=dx/l*m;dy=dy/l*m}input.x=dx/m;input.y=dy/m;knob.style.transform=`translate(${dx}px,${dy}px)`});
const jend=e=>{if(e.pointerId!==jid)return;jid=null;input.x=0;input.y=0;stick.style.display='none'};
joy.addEventListener('pointerup',jend);joy.addEventListener('pointercancel',jend);
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const k=e.key.length===1?e.key.toLowerCase():e.key;keys[k]=true;
 if(PH!=='play'||modal)return;if(k==='e'||k===' ')$('bUse').click();if(k==='r')$('bRep').click();if(k==='q')$('bKill').click();if(k==='f')$('bSab').click();if(k==='m')$('bMap').click()});
addEventListener('keyup',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;keys[k]=false});
addEventListener('blur',()=>{keys={};input.x=0;input.y=0});

/* ---------- HUD + Aktionen ---------- */
let near={};
function hud(){if(!SN)return;const t=Date.now(),a=alive(),imp=ME.role==='imp',wifi=SN.sab&&SN.sab.k==='wifi';
 near={};
 if(a||ME.role==='crew'){for(const id of ME.tasks){if(ME.done.includes(id))continue;const s=MAP.stations.find(q=>q.id===id);if(Math.hypot(s.x-my.x,s.y-my.y)<R.use){near.task=s;break}}}
 if(imp)near.task=null;
 if(a&&SN.sab){const f=MAP.fix[SN.sab.k];if(Math.hypot(f.x-my.x,f.y-my.y)<R.fix)near.fix=SN.sab.k}
 if(a&&ME.bells>0&&Math.hypot(MAP.bell.x-my.x,MAP.bell.y-my.y)<R.bell)near.bell=1;
 if(a){let best=null,bd=1e9;for(const b of SN.bo){const d=Math.hypot(b[1]-my.x,b[2]-my.y);if(d<R.rep&&d<bd){bd=d;best=b}}near.body=best}
 if(a&&imp){let best=null,bd=1e9;for(const p of SN.pl){if(p[0]===ME.id||!p[7]||!p[8]||ME.team.includes(p[0]))continue;const o=others[p[0]];const d=Math.hypot(o.x-my.x,o.y-my.y);if(d<R.kill&&d<bd){bd=d;best=p[0]}}near.kill=best}
 const bu=$('bUse');bu.disabled=!(near.fix||near.task||near.bell);bu.querySelector('span').textContent=near.fix?'Reparieren':near.bell&&!near.task?'Glocke':'Benutzen';
 $('bRep').disabled=!near.body;$('bRep').classList.toggle('hide',!a);
 const kb=$('bKill'),sb=$('bSab');kb.classList.toggle('hide',!(imp&&a));sb.classList.toggle('hide',!(imp&&a&&SN.set.sab));
 const kcd=Math.ceil((ME.kcdUntil-t)/1000),scd=Math.ceil((ME.scdUntil-t)/1000);
 kb.disabled=!near.kill||kcd>0;kb.querySelector('.cd').textContent=kcd>0?kcd:'';kb.querySelector('.cd').classList.toggle('hide',kcd<=0);
 sb.disabled=!!SN.sab||scd>0;sb.querySelector('.cd').textContent=scd>0&&!SN.sab?scd:'';sb.querySelector('.cd').classList.toggle('hide',!(scd>0&&!SN.sab));
 $('taskBar').firstElementChild.style.width=(wifi?0:SN.pr*100)+'%';$('prT').textContent=wifi?'??? %':Math.round(SN.pr*100)+' %';
 const room=roomAt(my.x,my.y);$('roomTag').textContent=room?room.n:'';
 const bn=$('sabBanner');if(SN.sab){bn.classList.remove('hide');const s=SN.sab;bn.textContent=s.k==='fire'?`FEUERALARM ${Math.ceil(s.left/1000)} s – Direktion!`:s.k==='light'?'STROMAUSFALL – Hausmeister-Raum':'WLAN WEG – Serverraum'}else{bn.classList.add('hide');stopAlarm()}
 if(SN.sab&&SN.sab.k==='fire'&&SN.sab.left<10000)A.loop('fire',sfx.alarm,600);
 if(hudTasks.sig!==(wifi?'w':'')+ME.done.join()+ME.tasks.join()+ME.role)hudTasks()}
function hudTasks(){if(!SN)return;const wifi=SN.sab&&SN.sab.k==='wifi',imp=ME.role==='imp';hudTasks.sig=(wifi?'w':'')+ME.done.join()+ME.tasks.join()+ME.role;
 $('tlTitle').textContent=imp?'Tarn-Aufgaben':'Deine Aufgaben';
 $('taskList').innerHTML=wifi?'<li>⚠ WLAN weg – Liste nicht verfügbar</li>':ME.tasks.map(id=>{const s=MAP.stations.find(q=>q.id===id),r=MAP.rooms.find(q=>q.id===s.r);return`<li class="${ME.done.includes(id)?'ok':''}">${esc(r.n)}: ${esc(TASKNAMES[s.k])}</li>`}).join('')+(imp?'<li style="color:#ff4b3e">Du bist Impostor – tu nur so!</li>':'')}
$('tlTitle').parentElement.onclick=()=>$('taskBox').classList.toggle('closed');

on('bUse',()=>{if(modal)return;if(near.fix)openFix(near.fix);else if(near.task)openTask(near.task);else if(near.bell){NET.up({t:'bell'})}});
on('bRep',()=>{if(near.body)NET.up({t:'report',b:near.body[0]})});
on('bKill',()=>{const v=near.kill;if(!v||modal)return;if(SN.set.killq)miniQuiz('Ausschalten','Beantworte die Frage richtig, um auszuschalten!',ok=>{if(ok)NET.up({t:'kill',v});else{NET.up({t:'killfail'});toast('Falsch! Abklingzeit läuft.')}});else NET.up({t:'kill',v})});
on('bSab',()=>{if(modal)return;const d=openBox('Sabotage','Was willst du sabotieren?',`<div class="opts">${Object.entries(SABS).map(([k,s])=>`<button data-k="${k}"><b>${s.n}</b><br><span class="mut" style="font-size:14px">${s.t}</span></button>`).join('')}</div>`);
 d.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;closeModal();if(SN.set.killq)miniQuiz('Sabotage: '+SABS[k].n,'Erst die Frage, dann die Sabotage!',ok=>{if(ok)NET.up({t:'sab',s:k,k});else{NET.up({t:'sabfail'});toast('Falsch! Sabotage gescheitert.')}});else NET.up({t:'sab',k})})});
on('bMap',showMap);

function showMap(){if(modal)return;const d=openBox('Schulplan','Gelb = deine Aufgaben · Rot = Sabotage','<canvas id="mapc" style="width:100%;border-radius:12px;background:#07090d"></canvas>');
 const c=$('mapc'),w=Math.min(900,innerWidth-60),h=w*MAP.H/MAP.W;c.width=w*DPR;c.height=h*DPR;c.style.height=h+'px';const g=c.getContext('2d'),s=w/MAP.W*DPR;g.scale(s,s);g.drawImage(MAPC,0,0);
 g.textAlign='center';g.font='700 46px "Chakra Petch",sans-serif';g.fillStyle='#fffc';for(const r of MAP.rooms)g.fillText(r.n,r.x+r.w/2,r.y+r.h/2);
 if(ME.role==='crew'&&!(SN.sab&&SN.sab.k==='wifi'))for(const id of ME.tasks){if(ME.done.includes(id))continue;const st=MAP.stations.find(q=>q.id===id);g.fillStyle='#ffd23f';g.beginPath();g.arc(st.x,st.y,26,0,7);g.fill()}
 if(SN.sab){const f=MAP.fix[SN.sab.k];g.fillStyle='#ff4b3e';g.beginPath();g.arc(f.x,f.y,34,0,7);g.fill()}
 const mp=meP();g.drawImage(blobImg(mp?mp[2]:0,''),my.x-50,my.y-60,100,100)}

/* ---------- Aufgaben (Stilmittel) ---------- */
function openBox(head,sub,html){closeModal();const d=document.createElement('div');d.className='ov';d.id='modal';
 d.innerHTML=`<div class="box"><div class="head"><div><small>${esc(head)}</small><h2 style="margin:2px 0 0">${esc(sub)}</h2></div><button class="x" id="mx" aria-label="Schließen">×</button></div><div id="mb">${html||''}</div></div>`;
 document.body.append(d);modal={el:d};$('mx').onclick=()=>{sfx.click();closeModal()};return d}
function closeModal(){if(modal){clearInterval(modal.iv);modal.el.remove();modal=null}}
const pool=()=>Object.keys(SM).filter(k=>SM[k].l<=(SN?SN.set.lvl:1));
const art=n=>({Metapher:'eine',Vergleich:'ein',Personifikation:'eine',Anapher:'eine',Alliteration:'eine',Hyperbel:'eine',Ironie:'',"Rhetorische Frage":'eine',"Ausruf (Exclamatio)":'ein',Klimax:'eine',Akkumulation:'eine',Ellipse:'eine',Epipher:'eine',Litotes:'eine',Euphemismus:'ein',Antithese:'eine',Oxymoron:'ein',Parallelismus:'ein',"Satzabbruch (Aposiopese)":'ein',Antiklimax:'eine',Chiasmus:'ein',Pleonasmus:'ein',Tautologie:'eine'}[n]||'');
function mark(ok,name){if(ok){stats.r++;sfx.right()}else{stats.w++;sfx.wrong();buzz(60);if(name&&!stats.mist.includes(name))stats.mist.push(name)}}
// Eine Multiple-Choice-Frage: gibt {q,opts,ans,name} zurück
function mcQ(kind){const P=pool(),name=pick(P),d=SM[name];
 if(kind==='def')return{q:`Welches Stilmittel passt zu dieser Beschreibung?<br><i>${esc(d.d)}</i>`,opts:shuf([name,...shuf(P.filter(x=>x!==name)).slice(0,3)]),ans:name,name};
 if(kind==='wirkung'){const ws=[...new Set(Object.values(SM).map(x=>x.w))].filter(w=>w!==d.w);return{q:`Welche Wirkung hat ${art(name)} <i>${esc(name)}</i> meistens?`,opts:shuf([d.w,...shuf(ws).slice(0,3)]),ans:d.w,name}}
 if(kind==='group'){const gs=[...new Set(Object.values(SM).map(x=>x.c))].filter(c=>c!==d.c);return{q:`Zu welcher Gruppe gehört <i>${esc(name)}</i>?`,opts:shuf([d.c,...shuf(gs).slice(0,3)]),ans:d.c,name}}
 const same=P.filter(x=>x!==name&&SM[x].c===d.c),rest=shuf(P.filter(x=>x!==name&&!same.includes(x)));
 return{q:`Welches Stilmittel ist das?<br><i>„${esc(pick(d.ex))}“</i>`,opts:shuf([name,...shuf(same).slice(0,1),...rest].slice(0,4)),ans:name,name}}
function renderMC(box,Q,done){box.innerHTML=`<p class="q">${Q.q}</p><div class="opts">${Q.opts.map((o,i)=>`<button data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
 box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const o=Q.opts[+b.dataset.i],ok=o===Q.ans;mark(ok,Q.name);box.querySelectorAll('button').forEach(x=>x.disabled=true);b.classList.add(ok?'right':'wrong');
  if(!ok)box.querySelectorAll('[data-i]').forEach(x=>{if(Q.opts[+x.dataset.i]===Q.ans)x.classList.add('right')});setTimeout(()=>done(ok),ok?550:1300)})}
function tfQ(){const P=pool(),name=pick(P),truth=Math.random()<.5,src=truth?name:pick(P.filter(x=>x!==name));return{s:`„${pick(SM[src].ex)}“ ist ${art(name)} <i>${esc(name)}</i>.`,truth,name:truth?name:src}}

function finishTask(s){sfx.done();buzz([40,40,80]);NET.up({t:'task',s:s.id});NET.up({t:'stat',r:stats.r,w:stats.w});const b=$('mb');b.innerHTML=`<div style="text-align:center;padding:20px 0">${blobSVG('#35c47a','',90)}<h2 style="color:var(--grn)">Erledigt!</h2></div>`;setTimeout(closeModal,900)}

function openTask(s){const k=s.k;openBox(s.n,TASKNAMES[k]);const box=$('mb');
 if(['quiz','def','wirkung','group'].includes(k)){let need=k==='quiz'?2:1,got=0;
  const next=()=>{box.innerHTML='';const inner=document.createElement('div');box.append(inner);if(need>1)box.insertAdjacentHTML('afterbegin',`<div class="prog">${Array.from({length:need},(_,i)=>`<i class="${i<got?'ok':''}"></i>`).join('')}</div>`);
   renderMC(inner,mcQ(k),ok=>{if(ok)got++;if(got>=need)finishTask(s);else next()})};next();return}
 if(k==='tf'||k==='sprint'){const need=k==='tf'?3:5;let got=0,left=25;
  const next=()=>{const Q=tfQ();box.innerHTML=`<div class="prog">${Array.from({length:need},(_,i)=>`<i class="${i<got?'ok':''}"></i>`).join('')}</div>${k==='sprint'?`<div class="tbar"><i id="tb" style="width:${left/25*100}%"></i></div>`:''}<p class="q">${Q.s}</p><div class="two"><button class="alt" id="ty">Richtig</button><button class="big" id="tn" style="min-height:48px;font-size:16px">Falsch</button></div>`;
   const ans=v=>{const ok=v===Q.truth;mark(ok,Q.name);if(ok)got++;else if(k==='sprint')got=Math.max(0,got-1);if(!ok)toast(Q.truth?'Doch, das stimmt!':'Nein, das ist '+art(Q.name)+' '+Q.name+'.',1800);if(got>=need){clearInterval(modal.iv);finishTask(s)}else setTimeout(next,ok?150:400)};
   $('ty').onclick=()=>ans(true);$('tn').onclick=()=>ans(false)};
  if(k==='sprint'){modal.iv=setInterval(()=>{left-=.1;const tb=$('tb');if(tb)tb.style.width=Math.max(0,left/25*100)+'%';if(left<=0){left=25;got=0;sfx.buzz();toast('Zeit um – nochmal!');next()}},100)}
  next();return}
 if(k==='match'){const P=shuf(pool()).slice(0,3),exs=shuf(P.map(n=>[n,pick(SM[n].ex)]));let sel=null,ok=0;
  box.innerHTML=`<p class="mut" style="margin:0 0 8px">Tippe zuerst ein Beispiel, dann das passende Stilmittel.</p><div class="matchg"><div class="opts">${exs.map((e,i)=>`<button data-e="${i}">„${esc(e[1])}“</button>`).join('')}</div><div class="opts">${shuf(P).map(n=>`<button data-n="${esc(n)}">${esc(n)}</button>`).join('')}</div></div>`;
  box.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{if(b.disabled)return;sfx.click();box.querySelectorAll('[data-e]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=+b.dataset.e});
  box.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{if(sel===null||b.disabled)return;const e=exs[sel],eb=box.querySelector(`[data-e="${sel}"]`);
   if(e[0]===b.dataset.n){mark(true);eb.classList.remove('sel');eb.classList.add('ok2');b.classList.add('ok2');eb.disabled=b.disabled=true;sel=null;if(++ok===3)setTimeout(()=>finishTask(s),400)}
   else{mark(false,e[0]);b.classList.add('wrong');setTimeout(()=>b.classList.remove('wrong'),400)}});return}
 if(k==='sort'){const seq=pick(KLIMAX);let pos=0;
  const draw=()=>{box.innerHTML=`<p class="q">Bau eine <i>Klimax</i>: Tippe die Wörter von schwach nach stark!</p><p class="mut" id="sq" style="font-size:20px;min-height:1.5em;margin:0">${seq.slice(0,pos).map(esc).join(' → ')}</p><div class="opts">${shuf(seq).map(w=>`<button data-w="${esc(w)}" ${seq.indexOf(w)<pos?'disabled class="ok2"':''}>${esc(w)}</button>`).join('')}</div>`;
   box.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{if(b.dataset.w===seq[pos]){pos++;mark(true);b.disabled=true;b.classList.add('ok2');$('sq').textContent=seq.slice(0,pos).join(' → ');if(pos===3)setTimeout(()=>finishTask(s),500)}else{mark(false,'Klimax');pos=0;b.classList.add('wrong');setTimeout(draw,600)}})};draw();return}}

function openFix(k){const f=MAP.fix[k];openBox(f.n,SABS[k].n+' beheben');modal.fix=k;const box=$('mb');
 const next=()=>renderMC(box,mcQ('quiz'),ok=>{if(ok){NET.up({t:'fix',k});sfx.fixed();box.innerHTML='<h2 style="text-align:center;color:var(--grn)">Behoben!</h2>';setTimeout(closeModal,700)}else next()});next()}

function miniQuiz(head,sub,cb){openBox(head,sub);const box=$('mb');let left=8,done=false;
 const Q=mcQ(pick(['quiz','def']));box.innerHTML='<div class="tbar"><i id="tb" style="width:100%"></i></div><div id="mq"></div>';
 renderMC($('mq'),Q,ok=>{if(done)return;done=true;closeModal();cb(ok)});
 modal.iv=setInterval(()=>{left-=.1;const tb=$('tb');if(tb)tb.style.width=Math.max(0,left/8*100)+'%';if(left<=0&&!done){done=true;sfx.buzz();closeModal();cb(false)}},100)}

/* ---------- Meeting ---------- */
let mtSig='',chatN=0,mySel=null;
function meetingUI(){const m=SN.mt;if(!m)return;let ov=$('mtov');
 if(!ov){ov=document.createElement('div');ov.className='ov';ov.id='mtov';mtSig='';chatN=0;mySel=null;
  ov.innerHTML=`<div class="box mt"><div class="head"><div><small id="mst"></small><h2 id="mh" style="margin:2px 0 0"></h2></div><div class="tm" id="mtm"></div></div>
  <p class="mut" id="minfo" style="margin:0"></p><div class="vgrid" id="vg"></div>
  <div class="two" id="vbtn"><button class="ghost" id="vskip">Überspringen</button><button class="big" id="vok" disabled style="min-height:48px;font-size:16px">Stimme abgeben</button></div>
  <div class="chat" id="chat"><p class="mut">Noch keine Nachrichten. Ihr könnt auch einfach laut reden!</p></div>
  <div class="row" id="chrow"><input id="chin" placeholder="Nachricht …" maxlength="120"><button class="alt" id="chs" style="flex:none">Senden</button></div></div>`;
  document.body.append(ov);
  const send=()=>{const v=$('chin').value.trim();if(v){NET.up({t:'chat',x:v});$('chin').value=''}};$('chs').onclick=send;$('chin').onkeydown=e=>{if(e.key==='Enter')send()};
  $('vskip').onclick=()=>{A.init();sfx.vote();NET.up({t:'vote',v:'skip'})};$('vok').onclick=()=>{if(mySel){A.init();sfx.vote();NET.up({t:'vote',v:mySel})}};
  $('mh').innerHTML=m.body?`${blobSVG(COLORS[m.bc],'x',34)} ${esc(m.body)} wurde gefunden`:'Notfall-Meeting!';
  $('minfo').textContent=m.body?`Gemeldet von ${m.caller}.`:`${m.caller} hat die Schulglocke geläutet.`}
 const a=alive(),voted=m.voted.includes(ME.id),sec=Math.ceil(m.left/1000);
 $('mst').textContent=m.st==='talk'?'Diskussion – noch keine Abstimmung':m.st==='vote'?'Abstimmung läuft!':'Ergebnis';
 $('mtm').textContent=m.st==='res'?'':sec+' s';
 if(m.st!=='res'&&sec<=5&&sec>0&&$('mtm').dataset.s!=sec){$('mtm').dataset.s=sec;sfx.tick()}
 const sig=JSON.stringify([m.st,m.voted,mySel,m.res,a]);
 if(sig!==mtSig){mtSig=sig;const res=m.res;
  $('vg').innerHTML=SN.pl.filter(p=>p[8]).map(p=>{const dead=!p[7],vs=res&&res.cnt[p[0]]||[];
   return`<button data-v="${p[0]}" class="${dead?'dead':''} ${mySel===p[0]?'sel':''}" ${dead||!a||voted||m.st!=='vote'?'disabled':''}>${blobSVG(COLORS[p[2]],dead?'x':'',40)}<span>${esc(p[1])}</span>${m.voted.includes(p[0])&&!res?'<span class="vd">✓ gewählt</span>':''}${res?`<span class="vs">${vs.map(v=>{const q=SN.pl.find(x=>x[0]===v);return`<i style="background:${q?COLORS[q[2]]:'#888'}"></i>`}).join('')}</span>`:''}</button>`}).join('')+
   (res?`<button disabled><span>Übersprungen</span><span class="vs">${(res.cnt.skip||[]).map(v=>{const q=SN.pl.find(x=>x[0]===v);return`<i style="background:${q?COLORS[q[2]]:'#888'}"></i>`}).join('')}</span></button>`:'');
  $('vg').querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{A.init();sfx.click();mySel=b.dataset.v;mtSig='';meetingUI()});
  $('vbtn').classList.toggle('hide',!!res||!a||voted);$('vskip').disabled=m.st!=='vote';$('vok').disabled=m.st!=='vote'||!mySel;
  $('chrow').classList.toggle('hide',!a);
}
 if(m.chat.length!==chatN){chatN=m.chat.length;const c=$('chat');c.innerHTML=m.chat.map(x=>`<p><b style="color:${COLORS[x[1]]}">${esc(x[0])}:</b> ${esc(x[2])}</p>`).join('')||c.innerHTML;c.scrollTop=1e6;if(chatN)sfx.tick()}}

/* ---------- Rauswurf ---------- */
function ejectUI(){$('mtov')&&$('mtov').remove();const e=SN.ej||{};const d=document.createElement('div');d.className='ej';d.id='ejov';
 const line=e.n?(e.imp===1?`${e.n} war ein Impostor.`:e.imp===0?`${e.n} war kein Impostor.`:`${e.n} wurde rausgeworfen.`):'Niemand wurde rausgeworfen.';
 const sub=e.n&&e.left>=0?(e.left===0?'Kein Impostor mehr übrig.':`Noch ${e.left} Impostor${e.left>1?'s':''} übrig.`):'';
 d.innerHTML=`<div class="stage">${e.n?`<div class="flyer">${blobSVG(COLORS[e.c],'x',110)}</div>`:''}</div><p class="type" id="ety"></p><p class="sub" id="esb"></p>`;document.body.append(d);
 if(e.n)sfx.eject();let k=0;setTimeout(()=>{const iv=setInterval(()=>{const el=$('ety');if(!el){clearInterval(iv);return}el.textContent=line.slice(0,++k);sfx.type();if(k>=line.length){clearInterval(iv);el.className='type '+(e.imp===1?'r-imp':e.imp===0?'r-crew':'');$('esb').textContent=sub}},55)},e.n?1300:200);
 setTimeout(()=>d.remove(),6200)}

/* ---------- Ende ---------- */
function endUI(){closeModal();$('mtov')&&$('mtov').remove();const E=SN.end,crewWin=E.w==='crew',iWon=(ME.role==='imp')!==crewWin;
 const d=document.createElement('div');d.className='ov';d.id='endov';
 const mist=stats.mist.filter(n=>SM[n]).slice(0,6);
 d.innerHTML=`<div class="box"><p class="endt ${crewWin?'r-crew':'r-imp'}" style="margin:6px 0 0;font-family:'Chakra Petch';font-weight:700">${crewWin?'Die Crew gewinnt!':'Die Impostors gewinnen!'}</p>
 <p class="mut" style="text-align:center;margin:0">${esc(E.why)}</p>
 <h2 style="text-align:center;margin:0;color:${iWon?'var(--grn)':'var(--mut)'}">${iWon?'Du hast gewonnen!':'Diesmal verloren.'}</h2>
 <div class="party">${E.roles.filter(r=>(r[2]==='imp')!==crewWin).map(r=>blobSVG(COLORS[r[1]],r[2]==='imp'?'sus':'',60)).join('')}</div>
 <div class="panel"><h2>Wer war was?</h2><table>${E.roles.map(r=>`<tr><td><span class="tn">${blobSVG(COLORS[r[1]],r[3]?(r[2]==='imp'?'sus':''):'x',30)}<span>${esc(r[0])}<br><small class="mut">${r[2]==='crew'?r[4]+' Aufgaben · ':''}${r[5]} richtig</small></span></span></td><td class="${r[2]==='imp'?'r-imp':'r-crew'}">${r[2]==='imp'?'Impostor':'Crew'}</td></tr>`).join('')}</table></div>
 <div class="panel lern"><h2>Deine Lern-Ecke</h2><p class="mut" style="margin:0 0 6px">Du hattest ${stats.r} richtige und ${stats.w} falsche Antworten.</p>
 ${mist.length?`<p style="margin:0">Schau dir das nochmal an:</p><ul>${mist.map(n=>`<li><b>${esc(n)}</b>: ${esc(SM[n].d)} <i class="mut">z. B. „${esc(SM[n].ex[0])}“</i></li>`).join('')}</ul>`:'<p style="margin:0">Keine Fehler – stark!</p>'}</div>
 ${amHost()?'<button class="big" id="tolobby">Zurück in die Lobby</button>':'<p class="mut" style="text-align:center">Warte, bis der Host eine neue Runde startet …</p>'}
 <button class="ghost" id="endlv">Spiel verlassen</button></div>`;
 document.body.append(d);on('tolobby',()=>NET.up({t:'lobby'}));on('endlv',leave);
 setTimeout(()=>{(iWon?sfx.win:sfx.lose)();confetti(crewWin?['#46d5e6','#ffd23f','#7cdb6b','#fff']:['#ff4b3e','#ff8a3d','#5a0d09','#fff'])},300)}

/* ---------- Los geht's ---------- */
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(buildMap);else buildMap();
setTimeout(()=>{if(!MAPC)buildMap()},2500);
soundBtns();showMenu();
