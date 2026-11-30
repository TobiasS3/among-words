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
NET.onStatus=x=>{const e=$('er');if(e&&PH==='menu')e.textContent=x};
on('mk',()=>{if(!need())return;$('er').textContent='Lobby wird erstellt …';$('mk').disabled=true;svInit();NET.onLocal=onMsg;
 NET.host({ready:c=>{code=c;svMsg('H',{t:'hello',n:myName,c:menuColor});ME.id='H'},error:t=>{$('er').textContent=t;$('mk').disabled=false;NET.close()}})});
on('jn',()=>{if(!need())return;const c=$('cd').value.trim().toUpperCase();if(c.length!==4){$('er').textContent='Der Code hat 4 Buchstaben.';return}
 $('er').textContent='Verbinde …';NET.onMsg=(f,m)=>onMsg(m);code=c;
 $('jn').disabled=true;NET.join(c,{open:()=>NET.up({t:'hello',n:myName,c:menuColor}),close:()=>lost(),error:t=>{const e=$('er');if(e)e.textContent=t;const j=$('jn');if(j)j.disabled=false;NET.close()}})});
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
const sig=JSON.stringify([s.pl.map(p=>[p[0],p[1],p[2]]),s.set,host,code]);if(sig===lobbySig&&scr.querySelector('#lobbyw'))return;lobbySig=sig;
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
case'tp':my.x=m.x;my.y=m.y;cam.x=m.x;cam.y=m.y;break;
case's':onSnap(m);break;
case'ev':onEv(m);break}}

function onSnap(s){const prev=SN?SN.ph:null;SN=s;
 const tn=performance.now();for(const p of s.pl){let o=others[p[0]];if(!o)o=others[p[0]]={x:p[3],y:p[4],d:p[5],m:p[6],buf:[]};const last=o.buf[o.buf.length-1];
  if(last&&Math.hypot(last.x-p[3],last.y-p[4])>350){o.buf=[];o.x=p[3];o.y=p[4]}o.buf.push({t:tn,x:p[3],y:p[4]});if(o.buf.length>12)o.buf.shift();o.d=p[5];o.m=p[6]}
 if(s.ph==='lobby'){if(!ME.id||!code)return;if(PH!=='lobby'||prev!=='lobby')closeAll();showLobby();return}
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
case'kill':if(e.x!=null){my.x=e.x;my.y=e.y}sfx.kill();for(let i=0;i<20;i++)fx.push({k:'spark',x:my.x,y:my.y-30,vx:(Math.random()-.5)*7,vy:(Math.random()-.5)*7,r:5,l:.7,c:'#ff4b3e'});const f=document.createElement('div');f.className='flash';document.body.append(f);setTimeout(()=>f.remove(),700);buzz(80);break;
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
const cv=$('cv'),cx=cv.getContext('2d');let CW=0,CH=0,DPR=1,Z=1,cam={x:MAP.spawn.x,y:MAP.spawn.y},fx=[];
function resize(){DPR=Math.min(2,devicePixelRatio||1);CW=innerWidth;CH=innerHeight;cv.width=CW*DPR;cv.height=CH*DPR;Z=Math.max(.8,Math.min(1.75,Math.sqrt(CW*CH)/470))}
resize();
let MAPC=null;
function visR(){const base=[0,240,310,400][SN.set.vis||2];if(ME.role==='imp')return 430;return SN.sab&&SN.sab.k==='light'?base*.36:base}
function posOf(id){if(id===ME.id)return my;return others[id]||{x:-999,y:-999}}
function rrect(g,x,y,w,h,r){g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h)}
function drawChar(g,ci,x,y,d,m,t,o){const seed=o.seed||0,ph=t/105+seed,bob=m?Math.abs(Math.sin(ph))*8:Math.sin(t/520+seed)*1.6,sq=m?1+Math.sin(ph*2)*.06:1+Math.sin(t/520+seed)*.02;
 if(!o.ghost){g.fillStyle='rgba(0,0,0,.32)';g.beginPath();g.ellipse(x,y+3,26-bob,8-bob/4,0,0,7);g.fill()}
 const im=blobImg(ci,o.mood||'');g.save();g.globalAlpha=o.ghost?.5:1;g.translate(x,y-bob-(o.ghost?10+Math.sin(t/300+seed)*5:0));if(d<0)g.scale(-1,1);g.scale(1/sq,sq);if(im.complete)g.drawImage(im,-44,-80,88,88);g.restore();
 g.font='700 14px Inter, sans-serif';const w=g.measureText(o.name).width+16;g.globalAlpha=o.ghost?.55:1;g.fillStyle='rgba(8,10,16,.62)';rrect(g,x-w/2,y-bob-104,w,22,11);g.fill();
 g.fillStyle=o.red?'#ff6b5e':'#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(o.name,x,y-bob-93);g.globalAlpha=1}
function interp(o,rt){const b=o.buf;if(!b.length)return;let i=b.length-1;while(i>0&&b[i-1].t>rt)i--;
 if(i===0||rt>=b[b.length-1].t){const s=rt>=b[b.length-1].t?b[b.length-1]:b[0];o.x+=(s.x-o.x)*.35;o.y+=(s.y-o.y)*.35;return}
 const a=b[i-1],c=b[i],f=(rt-a.t)/((c.t-a.t)||1);o.x=a.x+(c.x-a.x)*f;o.y=a.y+(c.y-a.y)*f}
function edgeArrow(g,sx,sy,col,label){const m=38;if(sx>m&&sx<CW-m&&sy>m+60&&sy<CH-m)return false;
 const cxs=CW/2,cys=CH/2,dx=sx-cxs,dy=sy-cys,k=Math.min((CW/2-m)/Math.abs(dx||1e-6),(CH/2-m-30)/Math.abs(dy||1e-6)),ax=cxs+dx*k,ay=cys+dy*k+15,a=Math.atan2(dy,dx);
 g.save();g.translate(ax,ay);g.fillStyle='rgba(8,10,16,.7)';g.beginPath();g.arc(0,0,20,0,7);g.fill();g.rotate(a);g.fillStyle=col;g.beginPath();g.moveTo(14,0);g.lineTo(-7,-10);g.lineTo(-3,0);g.lineTo(-7,10);g.closePath();g.fill();g.restore();
 if(label){g.font='700 11px Inter, sans-serif';g.fillStyle=col;g.textAlign='center';g.fillText(label,ax,ay+32)}return true}
function draw(t){const g=cx;g.setTransform(DPR,0,0,DPR,0,0);g.fillStyle='#171b25';g.fillRect(0,0,CW,CH);if(!MAPC||!SN)return;
 const ghost=!alive(),z=Z,vw=CW/z,vh=CH/z;let camx=cam.x-vw/2,camy=cam.y-vh/2;
 camx=vw>=MAP.W?(MAP.W-vw)/2:Math.max(0,Math.min(MAP.W-vw,camx));camy=vh>=MAP.H?(MAP.H-vh)/2:Math.max(0,Math.min(MAP.H-vh,camy));
 const sx0=Math.max(0,camx),sy0=Math.max(0,camy),sw=Math.min(MAP.W,camx+vw)-sx0,sh=Math.min(MAP.H,camy+vh)-sy0;
 g.drawImage(MAPC,sx0,sy0,sw,sh,(sx0-camx)*z,(sy0-camy)*z,sw*z,sh*z);
 g.save();g.scale(z,z);g.translate(-camx,-camy);
 const pulse=.5+.5*Math.sin(t/250),crewT=ME.role==='crew',wifi=SN.sab&&SN.sab.k==='wifi';
 if(crewT&&!wifi)for(const id of ME.tasks){if(ME.done.includes(id))continue;const s=MAP.stations.find(q=>q.id===id);g.strokeStyle=`rgba(255,210,63,${.45+.55*pulse})`;g.lineWidth=5;rrect(g,s.x-32,s.y-26,64,52,12);g.stroke();
  const by=s.y-46-Math.abs(Math.sin(t/300))*8;g.fillStyle='#ffd23f';g.beginPath();g.arc(s.x,by,11,0,7);g.fill();g.fillStyle='#1b1200';g.font='900 15px Inter, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('!',s.x,by+1)}
 if(SN.sab){const f=MAP.fix[SN.sab.k];g.strokeStyle=`rgba(255,75,62,${.4+.6*pulse})`;g.lineWidth=7;g.beginPath();g.arc(f.x,f.y,42+pulse*10,0,7);g.stroke()}
 for(const o of MAP.obst)if(o.k==='rack')for(let y=o.y+10;y<o.y+o.h-6;y+=12){g.fillStyle=Math.sin(t/120+y)>0?'#7cdb6b':'#1f3a2a';g.fillRect(o.x+7,y,6,4);g.fillStyle=Math.sin(t/90+y*3)>.3?'#46d5e6':'#123';g.fillRect(o.x+21,y,6,4)}
 // Schulglocke
 const b=MAP.bell;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(b.x+4,b.y+30,30,9,0,0,7);g.fill();
 const bg=g.createRadialGradient(b.x-8,b.y-10,4,b.x,b.y,32);bg.addColorStop(0,'#fff3a8');bg.addColorStop(.5,'#ffd23f');bg.addColorStop(1,'#9a6a00');g.fillStyle=bg;g.beginPath();g.moveTo(b.x-30,b.y+22);g.quadraticCurveTo(b.x-30,b.y-32,b.x,b.y-32);g.quadraticCurveTo(b.x+30,b.y-32,b.x+30,b.y+22);g.closePath();g.fill();
 g.fillStyle='#7a5200';g.beginPath();g.arc(b.x,b.y+24,6,0,7);g.fill();
 if(alive()&&ME.bells>0){g.strokeStyle=`rgba(255,210,63,${.35*pulse})`;g.lineWidth=5;g.beginPath();g.arc(b.x,b.y,48,0,7);g.stroke()}
 const R=visR();
 for(const bo of SN.bo){if(!ghost&&Math.hypot(bo[1]-my.x,bo[2]-my.y)>R+40)continue;const im=blobImg(bo[3],'x');g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(bo[1],bo[2]+12,38,10,0,0,7);g.fill();
  g.save();g.translate(bo[1],bo[2]);g.rotate(Math.PI/2.1);if(im.complete)g.drawImage(im,-38,-38,76,76);g.restore();g.fillStyle='#ff4b3e';g.font='900 22px Inter, sans-serif';g.textAlign='center';g.fillText('!',bo[1]+30,bo[2]-26-pulse*4)}
 if(near.kill){const v=posOf(near.kill);g.strokeStyle=`rgba(255,75,62,${.6+.4*pulse})`;g.lineWidth=4;g.setLineDash([10,8]);g.beginPath();g.ellipse(v.x,v.y,40,14,0,0,7);g.stroke();g.setLineDash([])}
 const list=[];for(const p of SN.pl){if(!p[8])continue;const self=p[0]===ME.id,o=self?my:others[p[0]];if(!o)continue;
  if(!p[7]&&!ghost&&!self)continue;if(!self&&!ghost&&Math.hypot(o.x-my.x,o.y-my.y)>R+30)continue;list.push({p,x:o.x,y:o.y,self,d:o.d,m:o.m})}
 list.sort((a,c)=>a.y-c.y);
 for(const e of list){const p=e.p;drawChar(g,p[2],e.x,e.y,e.d,e.m,t,{ghost:!p[7],name:p[1],red:ME.role==='imp'&&(ME.team.includes(p[0])||e.self),seed:p[2]*1.7})}
 for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.l-=1/60;if(f.l<=0){fx.splice(i,1);continue}f.x+=f.vx;f.y+=f.vy;g.globalAlpha=Math.min(1,f.l*2);g.fillStyle=f.c;g.beginPath();g.arc(f.x,f.y,f.r*(f.k==='dust'?(1.5-f.l):1),0,7);g.fill()}g.globalAlpha=1;
 g.restore();
 // Sicht
 if(!ghost){const r=R*z,gr=g.createRadialGradient(CW/2+(my.x-cam.x)*z*0,CH/2,r*.5,CW/2,CH/2,r);const ox=(my.x-camx)*z,oy=(my.y-camy-30)*z;const gr2=g.createRadialGradient(ox,oy,r*.55,ox,oy,r);gr2.addColorStop(0,'rgba(6,8,13,0)');gr2.addColorStop(1,'rgba(6,8,13,.94)');g.fillStyle=gr2;g.fillRect(0,0,CW,CH)}
 else{g.fillStyle='rgba(70,213,230,.07)';g.fillRect(0,0,CW,CH)}
 if(SN.sab&&SN.sab.k==='fire'){g.fillStyle=`rgba(255,40,30,${.07+.12*pulse})`;g.fillRect(0,0,CW,CH)}
 // Pfeile am Rand
 const S=(x,y)=>[(x-camx)*z,(y-camy)*z];
 if(SN.sab&&alive()){const f=MAP.fix[SN.sab.k];edgeArrow(g,...S(f.x,f.y),'#ff4b3e',SABS[SN.sab.k].n)}
 if(crewT&&!wifi){const todo=ME.tasks.filter(id=>!ME.done.includes(id)).map(id=>MAP.stations.find(q=>q.id===id)).sort((a,c)=>Math.hypot(a.x-my.x,a.y-my.y)-Math.hypot(c.x-my.x,c.y-my.y)).slice(0,3);
  for(const s of todo)edgeArrow(g,...S(s.x,s.y),'#ffd23f',MAP.rooms.find(r=>r.id===s.r).n)}}

/* ---------- Bewegung ---------- */
function update(dt){if(!SN||SN.ph!=='play')return;let ix=input.x,iy=input.y;
 if(keys.ArrowLeft||keys.a)ix=-1;if(keys.ArrowRight||keys.d)ix=1;if(keys.ArrowUp||keys.w)iy=-1;if(keys.ArrowDown||keys.s)iy=1;
 const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}if(modal){ix=0;iy=0}
 const ghost=!alive(),sp=[0,190,240,300][SN.set.spd||2]*(ghost?1.2:1);
 if(ghost){my.x=Math.max(30,Math.min(MAP.W-30,my.x+ix*sp*dt));my.y=Math.max(30,Math.min(MAP.H-30,my.y+iy*sp*dt))}
 else{const ox=my.x,oy=my.y;moveWithSlide(my,ix*sp*dt,iy*sp*dt);if(!canStand(my.x,my.y)){my.x=ox;my.y=oy}}
 if(Math.abs(ix)>.1)my.d=ix<0?-1:1;my.m=l>.15?1:0;
 if(my.m&&!ghost){stepT-=dt;if(stepT<=0){sfx.step();stepT=.3;fx.push({k:'dust',x:my.x+(Math.random()-.5)*16,y:my.y+2,vx:-ix*.3,vy:-.2,r:5,l:.5,c:'rgba(220,220,220,.35)'})}}
 const f=Math.min(1,dt*9);cam.x+=(my.x-cam.x)*f;cam.y+=(my.y-30-cam.y)*f;
 const now=performance.now(),k=Math.round(my.x)+','+Math.round(my.y)+','+my.d+','+my.m;
 if(now-lastSend>NET.rate()&&(k!==lastSent||now-lastSend>800)){NET.up({t:'pos',x:my.x,y:my.y,d:my.d,m:my.m});lastSend=now;lastSent=k}
 const rt=now-NET.rate()*1.7;for(const id in others){if(id===ME.id)continue;interp(others[id],rt)}}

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
 if(!imp){for(const id of ME.tasks){if(ME.done.includes(id))continue;const s=MAP.stations.find(q=>q.id===id);if(Math.hypot(s.x-my.x,s.y-my.y)<R.use){near.task=s;break}}}
 if(a&&SN.sab){const f=MAP.fix[SN.sab.k];if(Math.hypot(f.x-my.x,f.y-my.y)<R.fix)near.fix=SN.sab.k}
 if(a&&ME.bells>0&&Math.hypot(MAP.bell.x-my.x,MAP.bell.y-my.y)<R.bell)near.bell=1;
 if(a){let best=null,bd=1e9;for(const b of SN.bo){const d=Math.hypot(b[1]-my.x,b[2]-my.y);if(d<R.rep&&d<bd){bd=d;best=b}}near.body=best}
 const kcd=Math.ceil((ME.kcdUntil-t)/1000),scd=Math.ceil((ME.scdUntil-t)/1000);
 if(a&&imp){let best=null,bd=1e9;for(const p of SN.pl){if(p[0]===ME.id||!p[7]||!p[8]||ME.team.includes(p[0]))continue;const o=others[p[0]];if(!o)continue;const d=Math.hypot(o.x-my.x,o.y-my.y);if(d<R.kill&&d<bd){bd=d;best=p[0]}}near.kill=kcd>0?null:best;near.killAny=best}
 const bu=$('bUse');bu.disabled=!(near.fix||near.task||near.bell);bu.querySelector('span').textContent=near.fix?'Reparieren':near.task?'Aufgabe':near.bell?'Glocke':'Benutzen';bu.classList.toggle('ready',!bu.disabled);
 $('bRep').disabled=!near.body;$('bRep').classList.toggle('hide',!a);$('bRep').classList.toggle('ready',!!near.body);
 const kb=$('bKill'),sb=$('bSab');kb.classList.toggle('hide',!(imp&&a));sb.classList.toggle('hide',!(imp&&a&&SN.set.sab));
 kb.disabled=!near.killAny||kcd>0;kb.classList.toggle('ready',!!near.kill);kb.querySelector('.cd').textContent=kcd>0?kcd:'';kb.querySelector('.cd').classList.toggle('hide',kcd<=0);
 sb.disabled=!!SN.sab||scd>0;sb.querySelector('.cd').textContent=scd>0&&!SN.sab?scd:'';sb.querySelector('.cd').classList.toggle('hide',!(scd>0&&!SN.sab));
 $('taskBar').firstElementChild.style.width=(wifi?0:SN.pr*100)+'%';$('prT').textContent=wifi?'??? %':Math.round(SN.pr*100)+' %';
 const room=roomAt(my.x,my.y);$('roomTag').textContent=room?room.n:'';
 const bn=$('sabBanner');if(SN.sab){bn.classList.remove('hide');const s=SN.sab;bn.textContent=s.k==='fire'?`FEUERALARM ${Math.ceil(s.left/1000)} s – Direktion!`:s.k==='light'?'STROMAUSFALL – Hausmeister-Raum':'WLAN WEG – Serverraum'}else{bn.classList.add('hide');stopAlarm()}
 if(SN.sab&&SN.sab.k==='fire'&&SN.sab.left<10000)A.loop('fire',sfx.alarm,600);
 if(hudTasks.sig!==(wifi?'w':'')+ME.done.join()+ME.tasks.join()+ME.role)hudTasks()}
function hudTasks(){if(!SN)return;const wifi=SN.sab&&SN.sab.k==='wifi',imp=ME.role==='imp';hudTasks.sig=(wifi?'w':'')+ME.done.join()+ME.tasks.join()+ME.role;
 $('tlTitle').textContent=imp?'Tarn-Aufgaben':'Deine Aufgaben';
 $('taskList').innerHTML=wifi?'<li>⚠ WLAN weg – Liste nicht verfügbar</li>':ME.tasks.map(id=>{const s=MAP.stations.find(q=>q.id===id),r=MAP.rooms.find(q=>q.id===s.r);return`<li class="${ME.done.includes(id)?'ok':''}"><b>${esc(r.n)}</b> · ${esc(TASKNAMES[s.k])}</li>`}).join('')+(imp?'<li style="color:#ff6b5e">Du bist Impostor – tu nur so!</li>':'')}
$('tlTitle').parentElement.onclick=()=>$('taskBox').classList.toggle('closed');

on('bUse',()=>{if(modal)return;if(near.fix)openFix(near.fix);else if(near.task)openTask(near.task);else if(near.bell){NET.up({t:'bell'})}});
on('bRep',()=>{if(near.body)NET.up({t:'report',b:near.body[0]})});
on('bKill',()=>{if(modal)return;const t=Date.now();if(ME.kcdUntil>t){toast('Noch '+Math.ceil((ME.kcdUntil-t)/1000)+' s warten.');return}const v=near.killAny;if(!v){toast('Niemand in Reichweite.');return}
 if(SN.set.killq)miniQuiz('Ausschalten','Richtig antworten, dann wird ausgeschaltet!',ok=>{if(ok)NET.up({t:'kill',v});else{NET.up({t:'killfail'});toast('Falsch! Abklingzeit läuft.')}});else NET.up({t:'kill',v})});
on('bSab',()=>{if(modal)return;const d=openBox('Sabotage','Was willst du sabotieren?',`<div class="opts">${Object.entries(SABS).map(([k,s])=>`<button data-k="${k}"><b>${s.n}</b><br><span class="mut" style="font-size:14px">${s.t}</span></button>`).join('')}</div>`);
 d.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;closeModal();if(SN.set.killq)miniQuiz('Sabotage: '+SABS[k].n,'Erst die Frage, dann die Sabotage!',ok=>{if(ok)NET.up({t:'sab',k});else{NET.up({t:'sabfail'});toast('Falsch! Sabotage gescheitert.')}});else NET.up({t:'sab',k})})});
on('bMap',showMap);

function showMap(){if(modal)return;closeModal();const d=document.createElement('div');d.className='ov mapov';d.id='modal';modal={el:d};
 const crew=ME.role==='crew'&&!(SN.sab&&SN.sab.k==='wifi'),todo=crew?ME.tasks.filter(id=>!ME.done.includes(id)).map(id=>MAP.stations.find(q=>q.id===id)):[];
 d.innerHTML=`<div class="mapwrap"><canvas id="mapc"></canvas><div class="maplegend">${todo.map((s,i)=>`<span><i class="n">${i+1}</i>${esc(MAP.rooms.find(r=>r.id===s.r).n)}: ${esc(TASKNAMES[s.k])}</span>`).join('')||'<span class="mut">'+(ME.role==='imp'?'Du bist Impostor – keine echten Aufgaben.':'Alle Aufgaben erledigt!')+'</span>'}${SN.sab?`<span><i style="background:#ff4b3e"></i>${esc(SABS[SN.sab.k].fix)}</span>`:''}</div><button class="big" id="mapx">Schließen</button></div>`;
 document.body.append(d);$('mapx').onclick=()=>{sfx.click();closeModal()};
 const rot=innerHeight>innerWidth*1.1,mw=innerWidth-24,mh=innerHeight-200,W=rot?MAP.H:MAP.W,H=rot?MAP.W:MAP.H,s=Math.min(mw/W,mh/H),c=$('mapc');
 c.width=W*s*DPR;c.height=H*s*DPR;c.style.width=W*s+'px';c.style.height=H*s+'px';const g=c.getContext('2d');g.scale(DPR,DPR);
 const P=(x,y)=>rot?[(MAP.H-y)*s,x*s]:[x*s,y*s];
 g.save();if(rot){g.translate(MAP.H*s,0);g.rotate(Math.PI/2)}g.drawImage(MAPC,0,0,MAP.W*s,MAP.H*s);g.fillStyle='rgba(8,10,16,.35)';g.fillRect(0,0,MAP.W*s,MAP.H*s);g.restore();
 g.textAlign='center';g.textBaseline='middle';g.font=`800 ${Math.max(11,Math.round(46*s))}px Inter, sans-serif`;
 for(const r of MAP.rooms){const[x,y]=P(r.x+r.w/2,r.y+r.h/2);g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.8)';g.strokeText(r.n,x,y);g.fillStyle='#fff';g.fillText(r.n,x,y)}
 todo.forEach((st,i)=>{const[x,y]=P(st.x,st.y);g.fillStyle='#ffd23f';g.beginPath();g.arc(x,y,11,0,7);g.fill();g.fillStyle='#1b1200';g.font='800 12px Inter, sans-serif';g.fillText(i+1,x,y+1)});
 if(SN.sab){const f=MAP.fix[SN.sab.k],[x,y]=P(f.x,f.y);g.fillStyle='#ff4b3e';g.beginPath();g.arc(x,y,12,0,7);g.fill();g.fillStyle='#fff';g.fillText('!',x,y+1)}
 const mp=meP(),[mx,my2]=P(my.x,my.y);g.fillStyle='rgba(70,213,230,.35)';g.beginPath();g.arc(mx,my2,20,0,7);g.fill();g.drawImage(blobImg(mp?mp[2]:0,''),mx-17,my2-22,34,34);
 c.onclick=()=>{sfx.click();closeModal()}}

/* ---------- Aufgaben-Rahmen ---------- */
function openBox(head,sub,html){closeModal();const d=document.createElement('div');d.className='ov';d.id='modal';
 d.innerHTML=`<div class="box"><div class="head"><div><small>${esc(head)}</small><h2 style="margin:2px 0 0">${esc(sub)}</h2></div><button class="x" id="mx" aria-label="Schließen">×</button></div><div id="mb">${html||''}</div></div>`;
 document.body.append(d);modal={el:d};$('mx').onclick=()=>{sfx.click();closeModal()};return d}
function closeModal(){if(modal){clearInterval(modal.iv);modal.el.remove();modal=null}}
const pool=()=>Object.keys(SM).filter(k=>SM[k].l<=(SN?SN.set.lvl:1));
const art=n=>({Metapher:'eine',Vergleich:'einen',Personifikation:'eine',Anapher:'eine',Alliteration:'eine',Hyperbel:'eine',Ironie:'',"Rhetorische Frage":'eine',"Ausruf (Exclamatio)":'einen',Klimax:'eine',Akkumulation:'eine',Ellipse:'eine',Epipher:'eine',Litotes:'eine',Euphemismus:'einen',Antithese:'eine',Oxymoron:'ein',Parallelismus:'einen',"Satzabbruch (Aposiopese)":'einen',Antiklimax:'eine',Chiasmus:'einen',Pleonasmus:'einen',Tautologie:'eine'}[n]||'');
function mark(ok,name){if(ok){stats.r++;sfx.right()}else{stats.w++;sfx.wrong();buzz(60);if(name&&SM[name]&&!stats.mist.includes(name))stats.mist.push(name)}}
function mcQ(kind){const P=pool(),name=pick(P),d=SM[name];
 if(kind==='def')return{q:`Welches Stilmittel passt zu dieser Beschreibung?<br><i>${esc(d.d)}</i>`,opts:shuf([name,...shuf(P.filter(x=>x!==name)).slice(0,3)]),ans:name,name};
 if(kind==='wirkung'){const ws=[...new Set(Object.values(SM).map(x=>x.w))].filter(w=>w!==d.w);return{q:`Welche Wirkung hat ${art(name)} <i>${esc(name)}</i> meistens?`,opts:shuf([d.w,...shuf(ws).slice(0,3)]),ans:d.w,name}}
 if(kind==='group'){const gs=[...new Set(Object.values(SM).map(x=>x.c))].filter(c=>c!==d.c);return{q:`Zu welcher Gruppe gehört <i>${esc(name)}</i>?`,opts:shuf([d.c,...shuf(gs).slice(0,3)]),ans:d.c,name}}
 const same=P.filter(x=>x!==name&&SM[x].c===d.c),rest=shuf(P.filter(x=>x!==name&&!same.includes(x)));
 return{q:`Welches Stilmittel steckt da drin?<br><i>„${esc(pick(d.ex))}“</i>`,opts:shuf([name,...shuf(same).slice(0,1),...rest].slice(0,4)),ans:name,name}}
function renderMC(box,Q,done){box.innerHTML=`<p class="q">${Q.q}</p><div class="opts">${Q.opts.map((o,i)=>`<button data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
 box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const o=Q.opts[+b.dataset.i],ok=o===Q.ans;mark(ok,Q.name);box.querySelectorAll('button').forEach(x=>x.disabled=true);b.classList.add(ok?'right':'wrong');
  if(!ok)box.querySelectorAll('[data-i]').forEach(x=>{if(Q.opts[+x.dataset.i]===Q.ans)x.classList.add('right')});setTimeout(()=>done(ok),ok?550:1400)})}
function finishTask(s){if(!modal)return;sfx.done();buzz([40,40,80]);NET.up({t:'task',s:s.id});NET.up({t:'stat',r:stats.r,w:stats.w});
 for(let i=0;i<26;i++)fx.push({k:'spark',x:my.x,y:my.y-40,vx:(Math.random()-.5)*6,vy:(Math.random()-.8)*6,r:4,l:.9,c:pick(['#ffd23f','#46d5e6','#7cdb6b','#fff'])});
 const b=$('mb');b.innerHTML=`<div style="text-align:center;padding:20px 0">${blobSVG('#35c47a','',96)}<h2 style="color:var(--grn);font-size:28px">Erledigt!</h2></div>`;setTimeout(closeModal,950)}
function openTask(s){openBox(MAP.rooms.find(r=>r.id===s.r).n+' · '+s.n,TASKNAMES[s.k]);TASKS[s.k]($('mb'),()=>finishTask(s))}
function openFix(k){const f=MAP.fix[k];openBox(f.n,SABS[k].n+' beheben');modal.fix=k;const box=$('mb');
 const next=()=>renderMC(box,mcQ('ex'),ok=>{if(ok){NET.up({t:'fix',k});sfx.fixed();box.innerHTML='<h2 style="text-align:center;color:var(--grn)">Behoben!</h2>';setTimeout(closeModal,700)}else next()});next()}
function miniQuiz(head,sub,cb){openBox(head,sub);const box=$('mb');let left=10,done=false;
 const Q=mcQ(pick(['ex','def']));box.innerHTML='<div class="tbar"><i id="tb" style="width:100%"></i></div><div id="mq"></div>';
 renderMC($('mq'),Q,ok=>{if(done)return;done=true;closeModal();cb(ok)});
 modal.iv=setInterval(()=>{left-=.1;const tb=$('tb');if(tb)tb.style.width=Math.max(0,left/10*100)+'%';if(left<=0&&!done){done=true;sfx.buzz();closeModal();cb(false)}},100)}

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
const mk=()=>{if(!MAPC)MAPC=buildMap()};if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{MAPC=null;mk()});setTimeout(mk,1500);
soundBtns();showMenu();
