// Among Words – Spieler-Client: Menü, Lobby, Bewegung, Zeichnen, Sicht, HUD, Meetings, Ende
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Figuren (eigene Sprechblasen-Wesen mit Hüten) ---------- */
function blobSVG(c,mood,size,hat,noShadow){mood=mood||'';const H=HATS.find(x=>x.id===hat)||HATS[0];const sz=size?` width="${size}" height="${Math.round(size*1.24)}"`:'';
const eyes=mood==='x'?'<path d="M32 40l12 12M44 40L32 52M56 40l12 12M68 40L56 52" stroke="#111" stroke-width="5" stroke-linecap="round"/>':
mood==='sus'?`<ellipse cx="38" cy="46" rx="8" ry="9" fill="#fff"/><ellipse cx="62" cy="46" rx="8" ry="9" fill="#fff"/><circle cx="42" cy="48" r="4" fill="#111"/><circle cx="66" cy="48" r="4" fill="#111"/><path d="M29 40h18M53 40h18" stroke="${c}" stroke-width="8"/><path d="M29 43l18-3M71 43l-18-3" stroke="#111" stroke-width="3" stroke-linecap="round"/>`:
mood==='wow'?'<ellipse cx="38" cy="45" rx="9" ry="11" fill="#fff"/><ellipse cx="62" cy="45" rx="9" ry="11" fill="#fff"/><circle cx="38" cy="45" r="3.5" fill="#111"/><circle cx="62" cy="45" r="3.5" fill="#111"/>':
'<ellipse cx="38" cy="45" rx="8" ry="10" fill="#fff"/><ellipse cx="62" cy="45" rx="8" ry="10" fill="#fff"/><circle cx="40" cy="47" r="4.2" fill="#111"/><circle cx="64" cy="47" r="4.2" fill="#111"/><circle cx="41.5" cy="45" r="1.4" fill="#fff"/><circle cx="65.5" cy="45" r="1.4" fill="#fff"/>';
const mouth=mood==='x'?'<path d="M42 66q8-6 16 0" stroke="#111" stroke-width="3.5" fill="none" stroke-linecap="round"/>':mood==='sus'?'<path d="M43 64h14" stroke="#111" stroke-width="3.5" stroke-linecap="round"/>':mood==='wow'?'<ellipse cx="50" cy="65" rx="6" ry="7" fill="#111"/>':'<path d="M42 62q8 7 16 0" stroke="#111" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
const P='M18 18H82A12 12 0 0 1 94 30V66A12 12 0 0 1 82 78H44L26 91L30 78H18A12 12 0 0 1 6 66V30A12 12 0 0 1 18 18Z';
const ant=H.ant||!H.svg?`<path d="M50 18V8" stroke="${c}" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="6" r="4.5" fill="#ffd23f"/>`:'';
return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -24 100 124"${sz} aria-hidden="true"><defs><linearGradient id="awsh" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient></defs>${noShadow?'':'<ellipse cx="50" cy="96" rx="28" ry="4" fill="#000" opacity=".3"/>'}${ant}<path d="${P}" fill="${c}"/><path d="${P}" fill="url(#awsh)"/><path d="M16 26q2-4 8-4h22" stroke="#fff" stroke-opacity=".5" stroke-width="4" fill="none" stroke-linecap="round"/>${eyes}${mouth}${H.svg}</svg>`}
const blob=(ci,mood,size,cls,hat)=>`<span class="${cls||''}">${blobSVG(typeof ci==='number'?COLORS[ci]:ci,mood,size||48,hat)}</span>`;
const IMG={};
function blobImg(ci,mood,hat){const k=ci+'|'+(mood||'')+'|'+(hat||'');if(!IMG[k]){const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(blobSVG(COLORS[ci],mood,200,hat,true));IMG[k]=im}return IMG[k]}

/* ---------- Zustand ---------- */
let ME={id:null,role:null,role2:null,team:[],tasks:[],done:[],kcdUntil:0,scdUntil:0,dcdUntil:0,bells:0,vent:null,prot:0};
let SN=null,PH='menu',code='',others={},my={x:MAP.spawn.x,y:MAP.spawn.y,d:1,m:0},input={x:0,y:0},keys={};
let modal=null,stats={r:0,w:0,mist:[]},G={bell:0,fire:0},lastSend=0,lastSent='',stepT=0,mtShowAt=0,lobbySig='',menuColor=store.get('color',Math.floor(Math.random()*12)),myName=store.get('name','');
A.fx=store.get('fx',true);
const amHost=()=>NET.isHost;
const meP=()=>SN&&SN.pl.find(p=>p[0]===ME.id);
const alive=()=>{const p=meP();return p?!!p[7]:true};
const inLobby=()=>SN&&(SN.ph==='lobby'||SN.ph==='count');
const roomName=id=>(MAP.rooms.find(r=>r.id===id)||{}).n||'';

/* ---------- Sternenhimmel (Menü) + Konfetti ---------- */
const sky=$('sky'),sx=sky.getContext('2d');let stars=[];
function skySize(){const d=Math.min(2,devicePixelRatio||1);sky.width=innerWidth*d;sky.height=innerHeight*d;stars=Array.from({length:160},()=>({x:Math.random()*sky.width,y:Math.random()*sky.height,z:Math.random()*.85+.15}))}
skySize();addEventListener('resize',()=>{skySize();resize()});
let parts=[];
let skyDirty=true;
function skyDraw(){if(PH!=='menu'&&!parts.length){if(skyDirty){sx.clearRect(0,0,sky.width,sky.height);skyDirty=false}return}skyDirty=true;sx.clearRect(0,0,sky.width,sky.height);if(PH==='menu'){for(const s of stars){s.x-=(RM?0:.15)*s.z;if(s.x<0)s.x=sky.width;sx.globalAlpha=.25+s.z*.7;sx.fillStyle='#fff';sx.fillRect(s.x,s.y,s.z*2,s.z*2)}}
 for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.vy+=.25;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;sx.save();sx.globalAlpha=1;sx.translate(p.x,p.y);sx.rotate(p.r);sx.fillStyle=p.c;sx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);sx.restore();if(p.y>sky.height+40)parts.splice(i,1)}sx.globalAlpha=1}
function confetti(cs){if(RM)return;sky.style.zIndex=16;for(let i=0;i<220;i++)parts.push({x:sky.width/2+(Math.random()-.5)*sky.width*.5,y:sky.height*.3,vx:(Math.random()-.5)*26,vy:-Math.random()*20-6,r:Math.random()*6,vr:(Math.random()-.5)*.4,s:10+Math.random()*12,c:pick(cs)});setTimeout(()=>sky.style.zIndex=0,6500)}

/* ---------- UI-Helfer ---------- */
const scr=$('scr');
function toast(x,ms){const d=document.createElement('div');d.className='toast';d.textContent=x;document.body.append(d);setTimeout(()=>d.remove(),ms||2600)}
const on=(id,f)=>{const e=$(id);if(e)e.onclick=ev=>{A.init();sfx.click();f(ev)}};
function soundBtns(){$('snd').classList.toggle('off',!A.fx);$('mus').classList.toggle('off',!A.mu)}
$('snd').onclick=()=>{A.init();A.fx=!A.fx;store.set('fx',A.fx);soundBtns();sfx.click()};
$('mus').onclick=()=>{A.init();A.music(!A.mu);store.set('mu',A.mu);soundBtns()};
let audioStarted=false;
// iPhone/iPad: Ton erst nach dem ersten Antippen, und nach dem Zurückkehren in den Browser wieder aufwecken
document.addEventListener('pointerdown',()=>{A.init();if(!audioStarted){audioStarted=true;if(store.get('mu',false)&&!A.mu){A.music(true);soundBtns()}}});
document.addEventListener('touchend',()=>A.init(),{passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&A.ctx&&A.ctx.state!=='running'){try{A.ctx.resume()}catch(e){}}lt=performance.now()});
// Bildschirm: menu | lobby | play
function setScreen(name){if(PH&&PH!==name&&!RM){const f=document.createElement('div');f.className='scrfade';document.body.append(f);setTimeout(()=>f.remove(),600)}PH=name;const game=name!=='menu';$('scr').classList.toggle('hide',game);$('game').classList.toggle('hide',!game);
 document.querySelectorAll('.hud').forEach(h=>h.classList.toggle('hide',!game||!!(h.dataset.ph&&h.dataset.ph!==name)));document.body.classList.toggle('inlobby',name==='lobby')}

/* ---------- Menü ---------- */
function showMenu(err){setScreen('menu');const qc=(new URLSearchParams(location.search).get('code')||'').toUpperCase().slice(0,4),L=levelOf(PROF.xp);
scr.innerHTML=`<div class="wrap menu">
<h1 class="logo"><small>Among</small><b>WORDS</b></h1>
<p class="tag">Ein Impostor versteckt sich zwischen den Wörtern.</p>
<div class="profile panel"><button class="pblob" id="wd" aria-label="Aussehen ändern">${blobSVG(COLORS[menuColor],'',96,PROF.hat)}<span>Ändern</span></button>
 <div class="pinfo"><input id="nm" maxlength="14" placeholder="Dein Name" value="${esc(myName)}" aria-label="Dein Name">
 <div class="lvrow"><b class="lvb">Lv ${L.l}</b><div class="xpbar"><i style="width:${L.rest/L.need*100}%"></i></div><small>${L.rest}/${L.need} XP</small></div>
 <button class="ghost small" id="achb">★ Erfolge ${PROF.ach.length}/${ACH.length}</button></div></div>
<div class="panel"><h2>Lobby beitreten</h2><div class="row"><input id="cd" class="code-in" maxlength="4" placeholder="CODE" value="${esc(qc)}" autocomplete="off"><button class="alt" id="jn" style="flex:none">Beitreten</button></div></div>
<button class="big" id="mk">Neue Lobby erstellen</button>
<p class="err" id="er">${esc(err||'')}</p>
<button class="ghost" id="how">So geht's</button>
</div><div class="parade" aria-hidden="true">${[0,3,1,'imp',6,4,9,7].map((c,i)=>`<span style="animation-delay:${-i*2.2}s">${c==='imp'?blobSVG('#ff4b3e','sus',60,'horns'):blobSVG(COLORS[c],'',60,pick(['none','cap','party','phones','crown','chef']))}</span>`).join('')}</div>`;
$('nm').oninput=e=>{myName=e.target.value;store.set('name',myName)};
$('cd').oninput=e=>{e.target.value=e.target.value.toUpperCase().replace(/[^A-Z]/g,'')};
on('wd',()=>openWardrobe(false));on('achb',openAch);
const need=()=>{if(!myName.trim()){$('er').textContent='Gib zuerst deinen Namen ein.';$('nm').focus();return false}return true};
NET.onStatus=x=>{const e=$('er');if(e&&PH==='menu')e.textContent=x};
const hello=()=>({t:'hello',n:myName,c:menuColor,h:PROF.hat,lv:myLevel()});
on('mk',()=>{if(!need())return;$('er').textContent='Lobby wird erstellt …';$('mk').disabled=true;svInit();NET.onLocal=onMsg;
 NET.host({ready:c=>{code=c;svMsg('H',hello());ME.id='H'},error:t=>{$('er').textContent=t;$('mk').disabled=false;NET.close()}})});
on('jn',()=>{if(!need())return;const c=$('cd').value.trim().toUpperCase();if(c.length!==4){$('er').textContent='Der Code hat 4 Buchstaben.';return}
 $('er').textContent='Verbinde …';NET.onMsg=(f,m)=>onMsg(m);code=c;
 $('jn').disabled=true;NET.join(c,{open:()=>NET.up(hello()),close:()=>lost(),error:t=>{const e=$('er');if(e)e.textContent=t;const j=$('jn');if(j)j.disabled=false;NET.close()}})});
on('how',showHow)}
function lost(){if(PH==='menu')return;NET.close();closeAll();showMenu('Die Verbindung zum Host ist abgebrochen.')}

function showHow(){const d=document.createElement('div');d.className='ov';d.innerHTML=`<div class="box"><div class="head"><h2 style="margin:0">So geht's</h2><button class="x" id="hx" aria-label="Schließen">×</button></div>
<div class="steps">
<div>${blob(0,'',52,'','cap')}<p><b>Lobby & Code</b>Einer erstellt eine Lobby, alle anderen geben den 4-stelligen Code ein. In der Lobby könnt ihr schon herumlaufen.</p></div>
<div>${blob(2,'',52,'','chef')}<p><b>Crew: Aufgaben lösen</b>In jedem Raum warten Stilmittel-Minispiele. Wenn alle Aufgaben erledigt sind, gewinnt die Crew.</p></div>
<div>${blob('#ff4b3e','sus',52,'','horns')}<p><b>Impostor</b>Schaltet heimlich aus, sabotiert (Strom, WLAN, Feueralarm, Türen) und kriecht durch Lüftungsschächte.</p></div>
<div>${blob(6,'',52,'','glasses')}<p><b>Sonderrollen der Crew</b>Detektiv sieht Fußspuren, Lehrer kann jemanden 30 s beschützen, Ingenieur kriecht durch Schächte, Elektrotechniker sieht, wie viele noch leben.</p></div>
<div>${blob(4,'',52,'','phones')}<p><b>Melden, Glocke, Kameras</b>Findet ihr eine ausgeschaltete Figur, meldet sie. In der Aula hängt die Schulglocke, in der Direktion die Überwachung.</p></div>
<div>${blob(5,'',52,'','grad')}<p><b>Abstimmen</b>Im Meeting wird diskutiert und abgestimmt. Wer die meisten Stimmen hat, fliegt raus.</p></div>
<div>${blob(3,'',52,'','crown')}<p><b>XP & Hüte</b>Nach jedem Spiel gibt's XP. Mit jedem Level und jedem Erfolg schaltest du neue Hüte frei.</p></div>
</div>
<p class="mut" style="margin:0">Steuerung: Joystick links (oder WASD/Pfeiltasten), Knöpfe rechts. Tastatur: E benutzen, R melden, Q ausschalten, F sabotieren, M Karte.</p>
<button class="big" id="hok">Alles klar!</button></div>`;document.body.append(d);const c=()=>{sfx.click();d.remove()};$('hx').onclick=c;$('hok').onclick=c}

/* ---------- Lobby (begehbar) ---------- */
const SETS=[['imp','Impostors',[[1,'1'],[2,'2'],[3,'3'],[4,'4']]],['kcd','Ausschalt-Abklingzeit',[[30,'30 s'],[45,'45 s'],[60,'60 s'],[75,'75 s']]],
['disc','Diskussion vor dem Abstimmen',[[0,'aus'],[10,'10 s'],[15,'15 s'],[30,'30 s'],[60,'60 s']]],['vote','Abstimmung',[[15,'15 s'],[30,'30 s'],[45,'45 s'],[60,'60 s']]],
['tasks','Aufgaben pro Spieler',[[3,'3'],[4,'4'],[5,'5'],[6,'6']]],['lvl','Schwierigkeit',[[1,'Leicht'],[2,'Mittel'],[3,'Schwer']]],
['vis','Sicht der Crew',[[1,'klein'],[2,'normal'],[3,'groß']]],['spd','Lauftempo',[[1,'langsam'],[2,'normal'],[3,'schnell']]],
['bells','Notfall-Glocke pro Spieler',[[0,'0'],[1,'1'],[2,'2']]],['det','Rolle: Detektiv',[[1,'an'],[0,'aus']]],['tea','Rolle: Lehrer',[[1,'an'],[0,'aus']]],
['eng','Rolle: Ingenieur',[[1,'an'],[0,'aus']]],['elec','Rolle: Elektrotechniker',[[1,'an'],[0,'aus']]],['prf','Impostor-Rolle: Prüfer',[[1,'an'],[0,'aus']]],
['vents','Lüftungsschächte',[[1,'an'],[0,'aus']]],['sab','Sabotage',[[1,'an'],[0,'aus']]],['killq','Frage vorm Ausschalten',[[1,'an'],[0,'aus']]],
['confirm','Rolle beim Rauswurf zeigen',[[1,'an'],[0,'aus']]],['anon','Anonyme Abstimmung',[[0,'aus'],[1,'an']]]];
function lobbyHud(){const s=SN,host=amHost(),n=s.pl.length,need=Math.max(3,s.set.imp*2+1);
 const sig=JSON.stringify([n,need,host,code,s.ph]);if(sig===lobbySig)return;lobbySig=sig;
 $('lbCode').textContent=code;$('lbInfo').textContent=`${n}/20 Spieler`+(n<need?` · noch ${need-n} nötig`:' · bereit!');
 const go=$('lbGo');go.classList.toggle('hide',!host);go.disabled=n<need||s.ph==='count';$('lbWait').classList.toggle('hide',host)}
on('lbCopy',()=>{const link=location.origin+location.pathname+'?code='+code+(NET.mode==='local'?'&local':NET.mode==='peer'?'&p2p':'');try{navigator.clipboard.writeText(link).then(()=>toast('Link kopiert! Schick ihn deinen Mitspielern.'),()=>toast(link,6000))}catch(e){toast(link,6000)}});
on('lbMapI',()=>showMap());on('lbLook',()=>openWardrobe(true));on('lbSet',openSettings);on('lbRank',()=>openRank());on('lbLeave',leave);on('lbGo',()=>NET.up({t:'start'}));
function openSettings(){const host=amHost(),d=openBox('Lobby','Einstellungen'+(host?'':' (nur der Host kann ändern)'));
 $('mb').innerHTML=`<div class="set">${SETS.map(([k,l,o])=>`<div class="r"><span>${l}</span><div class="seg ${host?'':'ro'}" data-k="${k}">${o.map(([v,t])=>`<button data-v="${v}" class="${SN.set[k]==v?'on':''}">${t}</button>`).join('')}</div></div>`).join('')}</div>`;
 if(host)d.querySelectorAll('.seg').forEach(g=>g.querySelectorAll('button').forEach(b=>b.onclick=()=>{sfx.click();NET.up({t:'set',k:g.dataset.k,v:+b.dataset.v});g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))}))}
function openRank(){const sc=SN&&SN.sc||[];openBox('Diese Lobby','Rangliste');
 $('mb').innerHTML=sc.length?`<div class="rank">${sc.map((r,i)=>`<div class="${i<3?'top'+i:''}"><b>${i+1}</b>${blobSVG(COLORS[r[1]],'',40,r[2])}<span>${esc(r[0])}<small>${r[4]} Siege · ${r[5]} Spiele</small></span><em>${r[3]} P</em></div>`).join('')}</div><p class="mut" style="margin:8px 0 0;font-size:13px">Punkte: Sieg Crew +2, Sieg Impostor +3, alle Aufgaben +1, Impostor richtig gewählt +1.</p>`:'<p class="mut">Noch keine Runde gespielt. Nach dem ersten Spiel steht hier die Rangliste.</p>'}
function leave(){NET.close();location.href=location.pathname+(NET.mode==='local'?'?local':NET.mode==='peer'?'?p2p':'')}

/* ---------- Nachrichten ---------- */
function onMsg(m){if(!m)return;switch(m.t){
case'welcome':ME.id=m.id;NET.gotWelcome=true;break;
case'deny':NET.close();showMenu(m.why);break;
case'me':ME.role=m.role;ME.role2=m.role2;ME.team=m.team;ME.tasks=m.tasks;ME.done=m.done;ME.kcdUntil=Date.now()+m.kcd;ME.scdUntil=Date.now()+m.scd;ME.dcdUntil=Date.now()+m.dcd;ME.bells=m.bells;ME.kcdUsed=m.kcdUsed;ME.vent=m.vent;ME.prot=m.prot;ME.shield=!!m.shield;ME.pcdUntil=Date.now()+(m.pcd||0);ME.exam=m.exam;ventBar();hudTasks();break;
case'tp':my.x=m.x;my.y=m.y;cam.x=m.x;cam.y=m.y-30;break;
case's':onSnap(m);break;
case'ev':onEv(m);break}}

function onSnap(s){const prev=SN?SN.ph:null,jump=!SN||prev!==s.ph;SN=s;
 const tn=performance.now();for(const p of s.pl){let o=others[p[0]];if(!o)o=others[p[0]]={x:p[3],y:p[4],d:p[5],m:p[6],buf:[]};if(jump){o.buf=[];o.x=p[3];o.y=p[4]}const last=o.buf[o.buf.length-1];
  if(last&&Math.hypot(last.x-p[3],last.y-p[4])>350){o.buf=[];o.x=p[3];o.y=p[4]}o.buf.push({t:tn,x:p[3],y:p[4]});if(o.buf.length>12)o.buf.shift();o.d=p[5];o.m=p[6]}
 if(s.ph==='lobby'||s.ph==='count'){if(!ME.id||!code)return;if(PH!=='lobby'){closeAll();setScreen('lobby');lobbySig='';resize()}lobbyHud();countUI(s);return}
 countUI(s);
 if(s.ph==='play'&&PH!=='play')startGame();
 if(s.ph==='meeting'){if(Date.now()>=mtShowAt)meetingUI()}else if($('mtov'))$('mtov').remove();
 if(s.ph==='end'&&endShown!==s.gid){endShown=s.gid;endUI()}
 if(s.ph==='eject'&&ejShown!==s.gid+'-'+s.mid){ejShown=s.gid+'-'+s.mid;ejectUI()}}
let endShown=-1,ejShown='';

function onEv(e){switch(e.k){
case'join':if(PH==='lobby')sfx.join();break;
case'toast':toast(e.x);break;
case'count':sfx.start();break;
case'kill':if(e.x!=null){my.x=e.x;my.y=e.y}sfx.kill();shake(22);for(let i=0;i<28;i++)fx.push({k:'spark',x:my.x,y:my.y-30,vx:(Math.random()-.5)*8,vy:(Math.random()-.5)*8,r:5,l:.8,c:pick(['#ff4b3e','#ffd23f','#fff'])});
 {const f=document.createElement('div');f.className='flash';document.body.append(f);setTimeout(()=>f.remove(),700)}buzz(80);break;
case'killed':closeModal();closeCams();killAnim(e.by,e.bh);if(e.exam)setTimeout(()=>toast('Durchgefallen – du bist raus! Als Geist kannst du weiter Aufgaben machen.',4000),2500);break;
case'meeting':closeModal();closeCams();stopAlarm();mtShowAt=Date.now()+2600;if(e.r==='bell'&&e.n===(meP()||[])[1])G.bell=1;meetingIntro(e);break;
case'sab':if(e.s==='light'){sfx.power();shake(8)}else sfx.sab();buzz([100,50,100]);
 if(ME.role!=='imp')toast(SABS[e.s].n+'! '+SABS[e.s].fix+' reparieren.',3500);if(e.s==='fire')A.loop('fire',sfx.alarm,1100);break;
case'doors':sfx.slam();shake(6);if(ME.role!=='imp')toast('Türen zu: '+roomName(e.r)+'!',2500);break;
case'vent':{const v=MAP.vents.find(q=>q.id===e.v);if(v&&Math.hypot(v.x-my.x,v.y-my.y)<500){sfx.vent();for(let i=0;i<16;i++)fx.push({k:'dust',x:v.x+(Math.random()-.5)*30,y:v.y,vx:(Math.random()-.5)*2,vy:-Math.random()*2,r:7,l:.7,c:'rgba(180,190,210,.5)'})}break}
case'shielded':toast(e.x+' war beschützt! Abklingzeit läuft.',3000);sfx.shield();shake(10);break;
case'exam':examUI();break;
case'protected':toast('Der Lehrer hat dich gerade gerettet!',3500);sfx.shield();break;
case'saved':toast('Dein Schutz hat '+e.x+' gerettet!',3500);sfx.shield();break;
case'fixed':stopAlarm();sfx.fixed();toast(e.x+' hat '+SABS[e.s].n+' behoben!');if(e.by===ME.id&&e.s==='fire')G.fire=1;if(modal&&modal.fix===e.s)closeModal();break;
case'voted':sfx.vote();break;
case'end':closeModal();closeCams();stopAlarm();break;
case'lobby':closeAll();break}}
const stopAlarm=()=>A.stop('fire');
function closeAll(){closeModal();closeCams();stopAlarm();['mtov','ejov','endov','cdov','cine'].forEach(i=>$(i)&&$(i).remove());document.querySelectorAll('.splash,.cine').forEach(x=>x.remove())}

/* ---------- Spielstart ---------- */
function startGame(){closeAll();setScreen('play');resize();stats={r:0,w:0,mist:[]};G={bell:0,fire:0};fp=[];tbSet(true);roleReveal();hudTasks();ventBar()}

/* ---------- Kamera, Licht, Sicht ---------- */
const cv=$('cv'),cx=cv.getContext('2d'),fogC=document.createElement('canvas'),fg=fogC.getContext('2d');let FQ=.5,fogPts=null,fogKey='',CW=0,CH=0,DPR=1,Z=1,cam={x:MAP.spawn.x,y:MAP.spawn.y},fx=[],shakeA=0,fp=[],fpT=0;
let DPRMAX=2;
function resize(){DPR=Math.min(DPRMAX,devicePixelRatio||1);CW=innerWidth;CH=innerHeight;cv.width=CW*DPR;cv.height=CH*DPR;fogC.width=Math.ceil(CW*FQ);fogC.height=Math.ceil(CH*FQ);Z=Math.max(.8,Math.min(1.75,Math.sqrt(CW*CH)/470))}
resize();
const shake=a=>{if(!RM)shakeA=Math.max(shakeA,a)};
let MAPC=null;
// Die große Karte wird in Kacheln zerlegt – Handys kommen mit vielen kleinen Bildern viel besser zurecht als mit einem riesigen
function tileMap(c){const T=1024,tiles=[];for(let y=0;y<c.height;y+=T)for(let x=0;x<c.width;x+=T){const w=Math.min(T,c.width-x),h=Math.min(T,c.height-y),t=document.createElement('canvas');t.width=w;t.height=h;t.getContext('2d').drawImage(c,x,y,w,h,0,0,w,h);tiles.push({x,y,w,h,c:t})}
 const k=.32,sm=document.createElement('canvas');sm.width=Math.round(c.width*k);sm.height=Math.round(c.height*k);const sg=sm.getContext('2d');sg.imageSmoothingQuality='high';sg.drawImage(c,0,0,sm.width,sm.height);c.width=1;c.height=1;return{tiles,small:sm}}
// Ausschnitt der Karte (Weltkoordinaten sx,sy,sw,sh) nach dx,dy mit Maßstab s zeichnen
function drawMapPart(g,sx,sy,sw,sh,dx,dy,s){for(const t of MAPC.tiles){const x0=Math.max(sx,t.x),y0=Math.max(sy,t.y),x1=Math.min(sx+sw,t.x+t.w),y1=Math.min(sy+sh,t.y+t.h);if(x1<=x0||y1<=y0)continue;
 g.drawImage(t.c,x0-t.x,y0-t.y,x1-x0,y1-y0,dx+(x0-sx)*s,dy+(y0-sy)*s,(x1-x0)*s,(y1-y0)*s)}}
// Licht-Raster: Licht geht durch Räume, Gänge und offene Türen, nicht durch Wände
const LG=(()=>{const S=8,W=Math.ceil(MAP.W/S),H=Math.ceil(MAP.H/S),a=new Uint8Array(W*H),inR=(x,y,r)=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h,rs=[...MAP.rooms,...MAP.halls,...MAP.doors];
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=i*S+4,y=j*S+4;a[j*W+i]=rs.some(r=>inR(x,y,r))?1:0}return{S,W,H,a}})();
let closedSig='',closedRects=[];
function closedDoors(){const sig=SN&&SN.dr?SN.dr.join():'';if(sig!==closedSig){closedSig=sig;closedRects=[];for(const rid of (SN&&SN.dr)||[]){const r=MAP.rooms.find(q=>q.id===rid);if(!r)continue;for(const d of MAP.doors)if(d.x<r.x+r.w&&d.x+d.w>r.x&&d.y<r.y+r.h&&d.y+d.h>r.y)closedRects.push(d)}}return closedRects}
function lightFree(x,y){const i=Math.floor(x/8),j=Math.floor(y/8);if(i<0||j<0||i>=LG.W||j>=LG.H||!LG.a[j*LG.W+i])return false;for(const d of closedRects)if(x>d.x&&x<d.x+d.w&&y>d.y&&y<d.y+d.h)return false;return true}
function los(x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,n=Math.ceil(Math.hypot(dx,dy)/10);for(let k=1;k<n;k++){if(!lightFree(x1+dx*k/n,y1+dy*k/n))return false}return true}
const _canStand=canStand;
canStand=function(x,y){if(!_canStand(x,y))return false;for(const d of closedDoors())if(x>d.x-16&&x<d.x+d.w+16&&y>d.y-16&&y<d.y+d.h+16)return false;return true};
function visR(){const base=[0,260,330,420][SN.set.vis||2];if(ME.role==='imp')return 440;if(SN.sab&&SN.sab.k==='light')return base*.36*(Math.random()<.04?.6:1);return base}
function posOf(id){if(id===ME.id)return my;return others[id]||{x:-999,y:-999}}
function rrect(g,x,y,w,h,r){g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h)}
function drawChar(g,ci,x,y,d,m,t,o){const seed=o.seed||0,ph=t/105+seed,bob=m?Math.abs(Math.sin(ph))*8:Math.sin(t/520+seed)*1.6,sq=m?1+Math.sin(ph*2)*.06:1+Math.sin(t/520+seed)*.02;
 if(!o.ghost){const k=1-bob/40;g.fillStyle=`rgba(0,0,0,${.3*k})`;g.beginPath();g.ellipse(x,y+5,24*k,7*k,0,0,7);g.fill()}
 if(o.shield){g.strokeStyle='rgba(124,219,107,.6)';g.lineWidth=3;g.beginPath();g.ellipse(x,y-36,50,56,0,0,7);g.stroke()}
 const im=blobImg(ci,o.mood||'',o.hat);g.save();g.globalAlpha=o.ghost?.5:1;g.translate(x,y-bob-(o.ghost?10+Math.sin(t/300+seed)*5:0));if(d<0)g.scale(-1,1);g.scale(1/sq,sq);if(im.complete)g.drawImage(im,-44,-101,88,109);g.restore();
 const ty=y-bob-126;g.font='700 14px Inter, sans-serif';const label=o.name,w=g.measureText(label).width+16+(o.lv?22:0);g.globalAlpha=o.ghost?.55:1;g.fillStyle='rgba(8,10,16,.66)';rrect(g,x-w/2,ty-11,w,22,11);g.fill();
 let tx=x;if(o.lv){g.fillStyle='#ffd23f';g.beginPath();g.arc(x-w/2+12,ty,9,0,7);g.fill();g.fillStyle='#1b1200';g.font='800 10px Inter, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(o.lv,x-w/2+12,ty+.5);tx=x+11;g.font='700 14px Inter, sans-serif'}
 g.fillStyle=o.red?'#ff6b5e':'#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(label,tx,ty);g.globalAlpha=1}
function interp(o,rt){const b=o.buf;if(!b.length)return;let i=b.length-1;while(i>0&&b[i-1].t>rt)i--;
 if(i===0||rt>=b[b.length-1].t){const s=rt>=b[b.length-1].t?b[b.length-1]:b[0];o.x+=(s.x-o.x)*.35;o.y+=(s.y-o.y)*.35;return}
 const a=b[i-1],c=b[i],f=(rt-a.t)/((c.t-a.t)||1);o.x=a.x+(c.x-a.x)*f;o.y=a.y+(c.y-a.y)*f}
function edgeArrow(g,sx,sy,col,label){const m=38;if(sx>m&&sx<CW-m&&sy>m+60&&sy<CH-m)return false;
 const cxs=CW/2,cys=CH/2,dx=sx-cxs,dy=sy-cys,k=Math.min((CW/2-m)/Math.abs(dx||1e-6),(CH/2-m-30)/Math.abs(dy||1e-6)),a=Math.atan2(dy,dx);let ax=cxs+dx*k,ay=cys+dy*k+15;
 // nicht unter die Aktions-Knöpfe oder die Aufgabenliste legen
 const now=performance.now();if(!edgeArrow.t||now-edgeArrow.t>500){edgeArrow.t=now;edgeArrow.rs=['acts','taskBox'].map(id=>{const e=$(id);const r=e&&e.getBoundingClientRect();return r&&r.width>0&&!e.classList.contains('hide')&&getComputedStyle(e).display!=='none'?r:null}).filter(Boolean)}
 for(const r of edgeArrow.rs){if(ax>r.left-30&&ax<r.right+30&&ay>r.top-30&&ay<r.bottom+40){const toL=Math.abs(ax-(r.left-34)),toR=Math.abs(ax-(r.right+34)),toT=Math.abs(ay-(r.top-34)),toB=Math.abs(ay-(r.bottom+44));const mn=Math.min(r.left>CW/2?toL:1e9,r.right<CW/2?toR:1e9,r.top>CH/2?toT:1e9,r.bottom<CH/2?toB:1e9);if(mn===toL)ax=r.left-34;else if(mn===toR)ax=r.right+34;else if(mn===toT)ay=r.top-34;else ay=r.bottom+44}}

 const pu=1+Math.sin(now/260)*.06;g.save();g.translate(ax,ay);g.scale(pu,pu);g.fillStyle='rgba(8,10,16,.78)';g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.arc(0,0,20,0,7);g.fill();g.globalAlpha=.6;g.stroke();g.globalAlpha=1;g.rotate(a);g.fillStyle=col;g.beginPath();g.moveTo(14,0);g.lineTo(-7,-10);g.lineTo(-3,0);g.lineTo(-7,10);g.closePath();g.fill();g.restore();
 if(label){g.font='800 11px Inter, sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.85)';g.strokeText(label,ax,ay+33);g.fillStyle=col;g.fillText(label,ax,ay+33)}return true}
function drawVent(g,v,t,hi){g.fillStyle='rgba(0,0,0,.35)';rrect(g,v.x-30,v.y-16,60,34,6);g.fill();g.fillStyle='#5a6378';rrect(g,v.x-28,v.y-18,56,32,6);g.fill();g.fillStyle='#2a303d';for(let i=0;i<5;i++)g.fillRect(v.x-22,v.y-13+i*6,44,3);
 if(hi){g.strokeStyle=`rgba(255,75,62,${.5+.5*Math.sin(t/200)})`;g.lineWidth=3;rrect(g,v.x-32,v.y-22,64,40,8);g.stroke()}}

function draw(t){const g=cx;g.setTransform(DPR,0,0,DPR,0,0);g.fillStyle='#171b25';g.fillRect(0,0,CW,CH);if(!MAPC||!SN)return;
 const lob=inLobby(),ghost=!alive()&&!lob,z=Z,vw=CW/z,vh=CH/z;closedDoors();
 let camx=cam.x-vw/2,camy=cam.y-vh/2;camx=vw>=MAP.W?(MAP.W-vw)/2:Math.max(0,Math.min(MAP.W-vw,camx));camy=vh>=MAP.H?(MAP.H-vh)/2:Math.max(0,Math.min(MAP.H-vh,camy));
 if(shakeA>.3){camx+=(Math.random()-.5)*shakeA;camy+=(Math.random()-.5)*shakeA;shakeA*=.88}else shakeA=0;
 const sx0=Math.max(0,camx),sy0=Math.max(0,camy),sw=Math.min(MAP.W,camx+vw)-sx0,sh=Math.min(MAP.H,camy+vh)-sy0;
 drawMapPart(g,sx0,sy0,sw,sh,(sx0-camx)*z,(sy0-camy)*z,z);
 g.save();g.scale(z,z);g.translate(-camx,-camy);
 const pulse=.5+.5*Math.sin(t/250),crewT=ME.role==='crew'&&!lob,wifi=SN.sab&&SN.sab.k==='wifi',imp=ME.role==='imp'&&!lob;
 // geschlossene Türen
 for(const d of closedRects){g.fillStyle='#4a5366';g.fillRect(d.x,d.y,d.w,d.h);g.fillStyle='#38404f';for(let y=d.y+4;y<d.y+d.h;y+=10)g.fillRect(d.x,y,d.w,4);g.fillStyle='#ffd23f';g.fillRect(d.x,d.y,6,d.h);g.fillRect(d.x+d.w-6,d.y,6,d.h)}
 // Lüftungsschächte, Überwachung, Kameras
 if(SN.set.vents)for(const v of MAP.vents)drawVent(g,v,t,(imp||(ME.role2==='eng'&&!lob))&&alive()&&Math.hypot(v.x-my.x,v.y-my.y)<R.vent);
 const sc=MAP.sec;g.fillStyle='rgba(0,0,0,.3)';rrect(g,sc.x-30,sc.y-18,64,44,8);g.fill();g.fillStyle='#2b3446';rrect(g,sc.x-32,sc.y-24,64,44,8);g.fill();for(let i=0;i<4;i++){g.fillStyle=SN.cw&&!lob?'#46d5e6':'#1d2533';g.fillRect(sc.x-28+(i%2)*29,sc.y-20+Math.floor(i/2)*19,26,16)}
 for(const c of MAP.cams){const cx2=c.x,cy2=c.y-c.h/2+26;g.fillStyle='#2b3446';rrect(g,cx2-12,cy2-8,24,14,4);g.fill();g.fillStyle=SN.cw&&!lob&&Math.sin(t/180)>0?'#ff4b3e':'#55302c';g.beginPath();g.arc(cx2+7,cy2-1,3,0,7);g.fill()}
 if(crewT&&!wifi)for(const id of ME.tasks){if(ME.done.includes(id))continue;const s=MAP.stations.find(q=>q.id===id);g.strokeStyle=`rgba(255,210,63,${.45+.55*pulse})`;g.lineWidth=5;rrect(g,s.x-32,s.y-26,64,52,12);g.stroke();
  const by=s.y-46-Math.abs(Math.sin(t/300))*8;g.fillStyle='#ffd23f';g.beginPath();g.arc(s.x,by,11,0,7);g.fill();g.fillStyle='#1b1200';g.font='900 15px Inter, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('!',s.x,by+1)}
 if(SN.sab&&!lob){const f=MAP.fix[SN.sab.k];g.strokeStyle=`rgba(255,75,62,${.4+.6*pulse})`;g.lineWidth=7;g.beginPath();g.arc(f.x,f.y,42+pulse*10,0,7);g.stroke()}
 for(const o of MAP.obst)if(o.k==='rack')for(let y=o.y+10;y<o.y+o.h-6;y+=12){g.fillStyle=Math.sin(t/120+y)>0?'#7cdb6b':'#1f3a2a';g.fillRect(o.x+7,y,6,4);g.fillStyle=Math.sin(t/90+y*3)>.3?'#46d5e6':'#123';g.fillRect(o.x+21,y,6,4)}
 const b=MAP.bell;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(b.x+4,b.y+30,30,9,0,0,7);g.fill();
 const bg=g.createRadialGradient(b.x-8,b.y-10,4,b.x,b.y,32);bg.addColorStop(0,'#fff3a8');bg.addColorStop(.5,'#ffd23f');bg.addColorStop(1,'#9a6a00');g.fillStyle=bg;g.beginPath();g.moveTo(b.x-30,b.y+22);g.quadraticCurveTo(b.x-30,b.y-32,b.x,b.y-32);g.quadraticCurveTo(b.x+30,b.y-32,b.x+30,b.y+22);g.closePath();g.fill();
 g.fillStyle='#7a5200';g.beginPath();g.arc(b.x,b.y+24,6,0,7);g.fill();
 if(!lob&&alive()&&ME.bells>0){g.strokeStyle=`rgba(255,210,63,${.35*pulse})`;g.lineWidth=5;g.beginPath();g.arc(b.x,b.y,48,0,7);g.stroke()}
 const VR=lob?9999:visR(),ex=my.x,ey=my.y-30,seeAll=lob||ghost;
 // Fußspuren (Detektiv)
 if(ME.role2==='det'&&!lob){const now=performance.now();for(const f of fp){const a=1-(now-f.t)/6000;if(a<=0)continue;g.globalAlpha=a*.8;g.fillStyle=COLORS[f.c];g.save();g.translate(f.x,f.y);g.rotate(f.a);g.beginPath();g.ellipse(-5,f.s*5,6,3.5,0,0,7);g.fill();g.restore()}g.globalAlpha=1}
 if(!lob)for(const bo of SN.bo){if(!seeAll&&(Math.hypot(bo[1]-ex,bo[2]-ey)>VR+40||!los(ex,ey,bo[1],bo[2]-10)))continue;const im=blobImg(bo[3],'x',bo[4]);g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(bo[1],bo[2]+12,40,10,0,0,7);g.fill();
  g.save();g.translate(bo[1],bo[2]);g.rotate(Math.PI/2.1);if(im.complete)g.drawImage(im,-38,-47,76,94);g.restore();g.fillStyle='#ff4b3e';g.font='900 22px Inter, sans-serif';g.textAlign='center';g.fillText('!',bo[1]+30,bo[2]-26-pulse*4)}
 if(near.kill){const v=posOf(near.kill);g.strokeStyle=`rgba(255,75,62,${.6+.4*pulse})`;g.lineWidth=4;g.setLineDash([10,8]);g.beginPath();g.ellipse(v.x,v.y,40,14,0,0,7);g.stroke();g.setLineDash([])}
 if(near.prot){const v=posOf(near.prot);g.strokeStyle=`rgba(124,219,107,${.6+.4*pulse})`;g.lineWidth=4;g.setLineDash([10,8]);g.beginPath();g.ellipse(v.x,v.y,40,14,0,0,7);g.stroke();g.setLineDash([])}
 const list=[];for(const p of SN.pl){if(!p[8])continue;const self=p[0]===ME.id,o=self?my:others[p[0]];if(!o)continue;
  if(p[11]&&!self&&!(imp&&ME.team.includes(p[0])))continue;if(self&&ME.vent)continue;
  if(!lob&&!p[7]&&!ghost&&!self)continue;if(!self&&!seeAll&&(Math.hypot(o.x-ex,o.y-ey)>VR+30||!los(ex,ey,o.x,o.y-20)))continue;list.push({p,x:o.x,y:o.y,self,d:o.d,m:o.m})}
 list.sort((a,c)=>a.y-c.y);
 for(const e of list){const p=e.p;drawChar(g,p[2],e.x,e.y,e.d,e.m,t,{ghost:!lob&&!p[7],name:p[1],hat:p[9],lv:p[10],red:imp&&(ME.team.includes(p[0])||e.self),seed:p[2]*1.7,shield:e.self&&ME.shield})}
 if(ME.vent){const v=MAP.vents.find(q=>q.id===ME.vent);if(v){g.strokeStyle=`rgba(255,75,62,${.5+.5*pulse})`;g.lineWidth=4;g.beginPath();g.arc(v.x,v.y,34+pulse*6,0,7);g.stroke()}}
 for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.l-=1/60;if(f.l<=0){fx.splice(i,1);continue}f.x+=f.vx;f.y+=f.vy;g.globalAlpha=Math.min(1,f.l*2);g.fillStyle=f.c;g.beginPath();g.arc(f.x,f.y,f.r*(f.k==='dust'?(1.5-f.l):1),0,7);g.fill()}g.globalAlpha=1;
 g.restore();
 // Sicht mit Wandschatten
 if(!seeAll){fg.setTransform(1,0,0,1,0,0);fg.globalCompositeOperation='source-over';fg.clearRect(0,0,fogC.width,fogC.height);fg.fillStyle='rgba(5,7,11,.96)';fg.fillRect(0,0,fogC.width,fogC.height);
  fg.globalCompositeOperation='destination-out';const k=FQ*z;fg.setTransform(k,0,0,k,-camx*k,-camy*k);
  const gr=fg.createRadialGradient(ex,ey,0,ex,ey,VR);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.72,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');fg.fillStyle=gr;fg.beginPath();
  // Sichtstrahlen nur neu berechnen, wenn man sich bewegt oder Türen sich ändern
  const key=Math.round(ex)+','+Math.round(ey)+','+Math.round(VR)+','+closedRects.length;if(key!==fogKey){fogKey=key;const N=160;fogPts=new Float32Array((N+1)*2);for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a);let d=8;while(d<VR&&lightFree(ex+ca*d,ey+sa*d))d+=8;d=Math.min(VR,d+10);fogPts[i*2]=ex+ca*d;fogPts[i*2+1]=ey+sa*d}}
  for(let i=0;i<fogPts.length;i+=2)i?fg.lineTo(fogPts[i],fogPts[i+1]):fg.moveTo(fogPts[i],fogPts[i+1]);
  fg.closePath();fg.fill();g.drawImage(fogC,0,0,CW,CH)}
 else if(ghost){g.fillStyle='rgba(70,213,230,.07)';g.fillRect(0,0,CW,CH)}
 if(SN.sab&&SN.sab.k==='fire'&&!lob){g.fillStyle=`rgba(255,40,30,${.07+.12*pulse})`;g.fillRect(0,0,CW,CH)}
 if(SN.sab&&SN.sab.k==='light'&&!lob&&Math.random()<.03){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(0,0,CW,CH)}
 if(lob)return;
 const S=(x,y)=>[(x-camx)*z,(y-camy)*z];
 if(SN.sab&&alive()){const f=MAP.fix[SN.sab.k];edgeArrow(g,...S(f.x,f.y),'#ff4b3e',SABS[SN.sab.k].n)}
 if(crewT&&!wifi){const todo=ME.tasks.filter(id=>!ME.done.includes(id)).map(id=>MAP.stations.find(q=>q.id===id)).sort((a,c)=>Math.hypot(a.x-my.x,a.y-my.y)-Math.hypot(c.x-my.x,c.y-my.y)).slice(0,3);
  for(const s of todo)edgeArrow(g,...S(s.x,s.y),'#ffd23f',roomName(s.r))}}

/* ---------- Bewegung ---------- */
function update(dt){if(!SN||!(SN.ph==='play'||inLobby()))return;let ix=input.x,iy=input.y;
 if(keys.ArrowLeft||keys.a)ix=-1;if(keys.ArrowRight||keys.d)ix=1;if(keys.ArrowUp||keys.w)iy=-1;if(keys.ArrowDown||keys.s)iy=1;
 const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}if(modal||ME.vent||$('wardrobe')){ix=0;iy=0}
 const ghost=!alive()&&!inLobby(),sp=[0,220,280,350][SN.set.spd||2]*(ghost?1.2:1);
 if(ghost){my.x=Math.max(30,Math.min(MAP.W-30,my.x+ix*sp*dt));my.y=Math.max(30,Math.min(MAP.H-30,my.y+iy*sp*dt))}
 else if(!canStand(my.x,my.y)){const nx=my.x+ix*sp*dt,ny=my.y+iy*sp*dt;if(_canStand(nx,ny)){my.x=nx;my.y=ny}}
 else{const ox=my.x,oy=my.y;moveWithSlide(my,ix*sp*dt,iy*sp*dt);if(!canStand(my.x,my.y)){my.x=ox;my.y=oy}}
 if(Math.abs(ix)>.1)my.d=ix<0?-1:1;my.m=l>.15?1:0;
 if(my.m&&!ghost){stepT-=dt;if(stepT<=0){sfx.step();stepT=.3;fx.push({k:'dust',x:my.x+(Math.random()-.5)*16,y:my.y+2,vx:-ix*.3,vy:-.2,r:5,l:.5,c:'rgba(220,220,220,.35)'})}}
 const f=Math.min(1,dt*9);cam.x+=(my.x-cam.x)*f;cam.y+=(my.y-30-cam.y)*f;
 const now=performance.now(),k=Math.round(my.x)+','+Math.round(my.y)+','+my.d+','+my.m;
 if(!ME.vent&&now-lastSend>NET.rate()*(SN.pl.length>10?1.6:1)&&(k!==lastSent||now-lastSend>800)){NET.up({t:'pos',x:my.x,y:my.y,d:my.d,m:my.m});lastSend=now;lastSent=k}
 const rt=now-NET.rate()*1.7;for(const id in others){if(id===ME.id)continue;interp(others[id],rt)}
 // Fußspuren sammeln (Detektiv)
 if(ME.role2==='det'&&SN.ph==='play'){fpT-=dt;if(fpT<=0){fpT=.18;for(const p of SN.pl){if(p[0]===ME.id||!p[7]||p[11])continue;const o=others[p[0]];if(!o)continue;const L=o.lf;if(!L||Math.hypot(L.x-o.x,L.y-o.y)>22){const a=L?Math.atan2(o.y-L.y,o.x-L.x):0;o.lf={x:o.x,y:o.y,s:L?-L.s:1};fp.push({x:o.x,y:o.y+2,a,s:o.lf.s,c:p[2],t:now})}}if(fp.length>400)fp.splice(0,fp.length-400)}}}

let lt=performance.now(),hudT=0,perfN=0,perfS=0;
// Läuft es zu langsam, wird die Auflösung automatisch etwas gesenkt
function perfWatch(raw){if(document.hidden||raw>250)return;perfS+=raw;if(++perfN<90)return;const avg=perfS/perfN;perfN=0;perfS=0;if(avg>26&&DPRMAX>1){DPRMAX=Math.max(1,DPRMAX-.5);resize()}}
function frame(t){const raw=t-lt,dt=Math.min(.05,raw/1000);lt=t;skyDraw();if(PH==='play'||PH==='lobby')perfWatch(raw);
 if(PH==='play'||PH==='lobby'){update(dt);draw(t);hudT-=dt;if(hudT<=0){if(PH==='play')hud();hudT=.15}}
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);

/* ---------- Steuerung ---------- */
const joy=$('joy'),stick=$('stick'),knob=stick.firstElementChild;let jid=null,jx=0,jy=0;
joy.addEventListener('pointerdown',e=>{A.init();jid=e.pointerId;jx=e.clientX;jy=e.clientY;joy.setPointerCapture(jid);stick.style.display='block';stick.style.left=jx+'px';stick.style.top=jy+'px';knob.style.transform=''});
joy.addEventListener('pointermove',e=>{if(e.pointerId!==jid)return;let dx=e.clientX-jx,dy=e.clientY-jy;const l=Math.hypot(dx,dy),m=55;if(l>m){dx=dx/l*m;dy=dy/l*m}input.x=dx/m;input.y=dy/m;knob.style.transform=`translate(${dx}px,${dy}px)`});
const jend=e=>{if(e.pointerId!==jid)return;jid=null;input.x=0;input.y=0;stick.style.display='none'};
joy.addEventListener('pointerup',jend);joy.addEventListener('pointercancel',jend);
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const k=e.key.length===1?e.key.toLowerCase():e.key;keys[k]=true;
 if(k==='m'&&inLobby()&&!modal){showMap();return}if(PH!=='play'||modal)return;if(k==='e'||k===' ')$('bUse').click();if(k==='r')$('bRep').click();if(k==='q')$('bKill').click();if(k==='f')$('bSab').click();if(k==='m')$('bMap').click()});
addEventListener('keyup',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;keys[k]=false});
addEventListener('blur',()=>{keys={};input.x=0;input.y=0});

/* ---------- HUD + Aktionen ---------- */
let near={};
function hud(){if(!SN||SN.ph!=='play')return;const t=Date.now(),a=alive(),imp=ME.role==='imp',wifi=SN.sab&&SN.sab.k==='wifi';
 near={};
 if(!imp){for(const id of ME.tasks){if(ME.done.includes(id))continue;const s=MAP.stations.find(q=>q.id===id);if(Math.hypot(s.x-my.x,s.y-my.y)<R.use){near.task=s;break}}}
 if(a&&SN.sab){const f=MAP.fix[SN.sab.k];if(Math.hypot(f.x-my.x,f.y-my.y)<R.fix)near.fix=SN.sab.k}
 if(a&&Math.hypot(MAP.sec.x-my.x,MAP.sec.y-my.y)<R.sec)near.sec=1;
 if(a&&(imp||ME.role2==='eng')&&SN.set.vents&&!ME.vent){for(const v of MAP.vents)if(Math.hypot(v.x-my.x,v.y-my.y)<R.vent){near.vent=v;break}}
 if(a&&ME.bells>0&&Math.hypot(MAP.bell.x-my.x,MAP.bell.y-my.y)<R.bell)near.bell=1;
 if(a){let best=null,bd=1e9;for(const b of SN.bo){const d=Math.hypot(b[1]-my.x,b[2]-my.y);if(d<R.rep&&d<bd){bd=d;best=b}}near.body=best}
 const kcd=Math.ceil((ME.kcdUntil-t)/1000),scd=Math.ceil((ME.scdUntil-t)/1000);
 const closest=(rad,filter)=>{let best=null,bd=1e9;for(const p of SN.pl){if(p[0]===ME.id||!p[7]||!p[8]||p[11]||!filter(p))continue;const o=others[p[0]];if(!o)continue;const d=Math.hypot(o.x-my.x,o.y-my.y);if(d<rad&&d<bd){bd=d;best=p[0]}}return best};
 if(a&&imp&&!ME.vent){const best=closest(R.kill,p=>!ME.team.includes(p[0]));near.kill=kcd>0?null:best;near.killAny=best}
 if(a&&ME.role2==='tea'&&ME.prot)near.prot=closest(R.prot,()=>true);
 const bu=$('bUse');bu.disabled=!(near.fix||near.task||near.sec||near.vent||near.bell);
 bu.querySelector('span').textContent=near.fix?'Reparieren':near.task?'Aufgabe':near.sec?'Kameras':near.vent?'Schacht':near.bell?'Glocke':'Benutzen';bu.classList.toggle('ready',!bu.disabled);bu.classList.toggle('hide',!!ME.vent);
 $('bRep').disabled=!near.body;$('bRep').classList.toggle('hide',!a||!!ME.vent);$('bRep').classList.toggle('ready',!!near.body);
 const pb=$('bProt');pb.classList.toggle('hide',!(a&&ME.role2==='tea'&&ME.prot));pb.disabled=!near.prot;pb.classList.toggle('ready',!!near.prot);
 const eb=$('bExam'),pcd=Math.ceil(((ME.pcdUntil||0)-Date.now())/1000);eb.classList.toggle('hide',!(imp&&a&&ME.role2==='prf')||!!ME.vent);eb.disabled=pcd>0;eb.classList.toggle('ready',pcd<=0);eb.querySelector('.cd').textContent=pcd>0?pcd:'';eb.querySelector('.cd').classList.toggle('hide',pcd<=0);
 const kb=$('bKill'),sb=$('bSab');kb.classList.toggle('hide',!(imp&&a)||!!ME.vent);sb.classList.toggle('hide',!(imp&&a&&SN.set.sab));
 kb.disabled=kcd>0?!!ME.kcdUsed:!near.killAny;kb.classList.toggle('canreset',kcd>0&&!ME.kcdUsed);kb.classList.toggle('ready',!!near.kill);kb.querySelector('.cd').textContent=kcd>0?kcd:'';kb.querySelector('.cd').classList.toggle('hide',kcd<=0);
 const dcd=Math.ceil((ME.dcdUntil-t)/1000),sabReady=!SN.sab&&scd<=0;sb.disabled=!sabReady&&dcd>0;sb.querySelector('.cd').textContent=!sabReady&&dcd>0?Math.min(scd>0?scd:dcd,dcd):'';sb.querySelector('.cd').classList.toggle('hide',sabReady||dcd<=0);
 const at=$('aliveTag');if(ME.role2==='elec'){const al=SN.pl.filter(p=>p[7]&&p[8]).length,tot=SN.pl.filter(p=>p[8]||!p[7]).length;at.classList.remove('hide');if(at.dataset.n!=al){if(at.dataset.n)at.classList.remove('blip'),void at.offsetWidth,at.classList.add('blip');at.dataset.n=al}at.innerHTML=`<i></i><b>${al}</b> von ${tot} leben`}else at.classList.add('hide');
 $('taskBar').firstElementChild.style.width=(wifi?0:SN.pr*100)+'%';$('prT').textContent=wifi?'??? %':Math.round(SN.pr*100)+' %';
 const room=roomAt(my.x,my.y),rt=$('roomTag'),rn=room?room.n:'';if(rt.textContent!==rn)rt.textContent=rn;rt.classList.toggle('empty',!rn);rt.classList.toggle('low',ME.role2==='elec');
 const bn=$('sabBanner');if(SN.sab){bn.classList.remove('hide');const s=SN.sab;bn.textContent=s.k==='fire'?`FEUERALARM ${Math.ceil(s.left/1000)} s – Direktion!`:s.k==='light'?'STROMAUSFALL – beim Schulwart':'WLAN WEG – Serverraum'}else{bn.classList.add('hide');stopAlarm()}
 if(SN.sab&&SN.sab.k==='fire'&&SN.sab.left<10000)A.loop('fire',sfx.alarm,600);
 if(hudTasks.sig!==(wifi?'w':'')+ME.done.join()+ME.tasks.join()+ME.role)hudTasks()}
function hudTasks(){if(!SN)return;const wifi=SN.sab&&SN.sab.k==='wifi',imp=ME.role==='imp';hudTasks.sig=(wifi?'w':'')+ME.done.join()+ME.tasks.join()+ME.role;
 $('tlTitle').textContent=(imp?'Tarn-Aufgaben':'Aufgaben')+(ME.tasks.length&&!imp?` ${ME.done.length}/${ME.tasks.length}`:'');
 const r2=ME.role2?`<li style="color:${ROLES2[ME.role2].c}">★ ${esc(ROLES2[ME.role2].n)}: ${esc(ROLES2[ME.role2].d)}</li>`:'';
 $('taskList').innerHTML=r2+(wifi?'<li>⚠ WLAN weg – Liste nicht verfügbar</li>':ME.tasks.map(id=>{const s=MAP.stations.find(q=>q.id===id);return`<li class="${ME.done.includes(id)?'ok':''}"><b>${esc(roomName(s.r))}</b> · ${esc(TASKNAMES[s.k])}</li>`}).join(''))+(imp?'<li style="color:#ff6b5e">Du bist Impostor – tu nur so!</li>':'')}
const tbSet=c=>$('taskBox').classList.toggle('closed',c);tbSet(true);
$('tlTitle').parentElement.onclick=()=>{sfx.click();tbSet(!$('taskBox').classList.contains('closed'))};
function ventBar(){const b=$('ventBar');if(!ME.vent||!SN||SN.ph!=='play'){b.classList.add('hide');return}const v=MAP.vents.find(q=>q.id===ME.vent);
 b.classList.remove('hide');b.innerHTML=`<small>Im Schacht · ${esc(roomName(v.r))}</small><div>${v.to.map(id=>{const n=MAP.vents.find(q=>q.id===id);const a=Math.atan2(n.y-v.y,n.x-v.x)*180/Math.PI;return`<button data-v="${id}"><i style="transform:rotate(${a}deg)">➜</i>${esc(roomName(n.r))}</button>`}).join('')}<button class="big" id="vOut">Raus</button></div>`;
 b.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>{sfx.vent();NET.up({t:'vent',a:'go',v:+x.dataset.v})});$('vOut').onclick=()=>{sfx.vent();NET.up({t:'vent',a:'out'})}}

on('bUse',()=>{if(modal)return;if(near.fix)openFix(near.fix);else if(near.task)openTask(near.task);else if(near.sec){miniQuiz('Kameras','Erst richtig antworten, dann siehst du die Kameras!',ok=>{if(ok)openCams();else toast('Falsch – versuch es nochmal!')})}else if(near.vent){const v=near.vent.id;miniQuiz('Lüftungsschacht','Erst richtig antworten, dann kannst du rein!',ok=>{if(ok){sfx.vent();NET.up({t:'vent',a:'in',v})}else toast('Falsch – der Schacht klemmt!')})}else if(near.bell){miniQuiz('Notfall-Meeting','Erst richtig antworten, dann läutet die Glocke!',ok=>{if(ok)NET.up({t:'bell'});else toast('Falsch – versuch es nochmal!')})}});
on('bRep',()=>{if(!near.body||modal)return;const b=near.body[0];miniQuiz('Leiche melden','Erst richtig antworten, dann wird gemeldet!',ok=>{if(ok){NET.up({t:'report',b});toast('Gemeldet!')}else toast('Falsch – versuch es nochmal!')})});
on('bProt',()=>{if(!near.prot||modal)return;const v=near.prot;miniQuiz('Beschützen','Erst richtig antworten, dann ist die Person geschützt!',ok=>{if(ok){NET.up({t:'protect',v});sfx.shield()}else toast('Falsch – versuch es nochmal!')})});
// Prüfer: erst selbst eine Frage, dann jemanden auf dem Board auswählen
on('bExam',()=>{if(modal||ME.role2!=='prf')return;if((ME.pcdUntil||0)>Date.now()){toast('Noch '+Math.ceil((ME.pcdUntil-Date.now())/1000)+' s warten.');return}
 miniQuiz('Prüfer','Erst selbst richtig antworten!',ok=>{if(!ok){toast('Falsch – versuch es gleich nochmal!');return}
  const list=SN.pl.filter(p=>p[7]&&p[8]&&p[0]!==ME.id&&!ME.team.includes(p[0]));if(!list.length){toast('Niemand zum Prüfen da.');return}
  openBox('Prüfer','Wen willst du prüfen?',`<p class="mut" style="margin:0">Die Person bekommt eine Stilmittel-Frage. Zweimal falsch = durchgefallen und raus.</p><div class="vgrid pickgrid">${list.map(p=>`<button data-id="${p[0]}">${blobSVG(COLORS[p[2]],'',40,p[9])}<b>${esc(p[1])}</b></button>`).join('')}</div>`);
  $('mb').querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{sfx.click();NET.up({t:'exam',v:b.dataset.id});closeModal()})})});
// Ziel des Prüfers: 2 Versuche, je 20 Sekunden, kann nicht geschlossen werden
function examUI(){closeModal();closeCams();sfx.slam&&sfx.slam();buzz(120);let tries=0;
 const ask=()=>{openBox('Prüfung!',tries?'Letzte Chance!':'Jemand prüft dich!');$('mx').classList.add('hide');const box=$('mb');let left=20,done=false;
  box.innerHTML=`<p class="mut" style="margin:0">${tries?'Die erste Antwort war falsch. Noch einmal falsch = durchgefallen!':'Beantworte die Frage richtig. Du hast 2 Versuche.'}</p><div class="tbar"><i id="tb" style="width:100%"></i></div><div id="mq"></div>`;
  const fin=ok=>{if(done)return;done=true;clearInterval(modal&&modal.iv);if(ok){closeModal();NET.up({t:'examans',ok:1});toast('Bestanden! 🎉',2500);sfx.right()}else{tries++;NET.up({t:'examans',ok:0});if(tries<2)setTimeout(()=>{if(alive()&&SN.ph==='play')ask()},900);else{setTimeout(()=>closeModal(),900)}}};
  renderMC($('mq'),mcQ(pick(['ex','def','wirkung','group'])),fin);$('mq').addEventListener('click',e=>{if(e.target.closest('[data-i]')&&modal)clearInterval(modal.iv)},true);
  modal.iv=setInterval(()=>{left-=.1;const tb=$('tb');if(tb)tb.style.width=Math.max(0,left/20*100)+'%';if(left<=0&&!done){sfx.buzz();fin(false)}},100)};
 ask()}
on('bKill',()=>{if(modal)return;const t=Date.now();if(ME.kcdUntil>t){const s=Math.ceil((ME.kcdUntil-t)/1000);if(ME.kcdUsed){toast('Noch '+s+' s warten.');return}
  miniQuiz('Abklingzeit: noch '+s+' s','Richtig = Abklingzeit halbiert, falsch = 5 s länger',ok=>{NET.up({t:'kcdreset',ok:ok?1:0});toast(ok?'Abklingzeit halbiert!':'Falsch – 5 Sekunden extra.')});return}const v=near.killAny;if(!v){toast('Niemand in Reichweite.');return}
 if(SN.set.killq)miniQuiz('Ausschalten','Richtig antworten, dann wird ausgeschaltet!',ok=>{if(ok)NET.up({t:'kill',v});else{NET.up({t:'killfail'});toast('Falsch! Abklingzeit läuft.')}});else NET.up({t:'kill',v})});
on('bSab',()=>{if(modal)return;const t=Date.now(),scd=Math.ceil((ME.scdUntil-t)/1000),dcd=Math.ceil((ME.dcdUntil-t)/1000),sabOk=!SN.sab&&scd<=0;
 const rooms=MAP.rooms.filter(r=>MAP.doors.some(d=>d.x<r.x+r.w&&d.x+d.w>r.x&&d.y<r.y+r.h&&d.y+d.h>r.y));
 const d=openBox('Sabotage','Was willst du sabotieren?',`<div class="opts">${Object.entries(SABS).map(([k,s])=>`<button data-k="${k}" ${sabOk?'':'disabled'}><b>${s.n}</b><br><span class="mut" style="font-size:14px">${s.t}</span></button>`).join('')}</div>
 ${sabOk?'':`<p class="mut" style="margin:6px 0 0">${SN.sab?'Es läuft schon eine Sabotage.':'Wieder bereit in '+scd+' s.'}</p>`}
 <h3 style="margin:14px 0 6px">Türen schließen (12 s)${dcd>0?` · bereit in ${dcd} s`:''}</h3><div class="chips">${rooms.map(r=>`<button data-r="${r.id}" ${dcd>0?'disabled':''}>${esc(r.n)}</button>`).join('')}</div>`);
 d.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const r=b.dataset.r,rn=b.textContent;closeModal();miniQuiz('Türen: '+rn,'Erst die Frage, dann gehen die Türen zu!',ok=>{if(ok)NET.up({t:'doors',r});else toast('Falsch! Die Türen bleiben offen.')})});
 d.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;closeModal();miniQuiz('Sabotage: '+SABS[k].n,'Erst die Frage, dann die Sabotage!',ok=>{if(ok)NET.up({t:'sab',k});else{NET.up({t:'sabfail'});toast('Falsch! Sabotage gescheitert.')}})})});
on('bMap',showMap);

function showMap(){if(modal)return;closeModal();const d=document.createElement('div');d.className='ov mapov';d.id='modal';modal={el:d};
 const lob=inLobby(),crew=!lob&&ME.role==='crew'&&!(SN.sab&&SN.sab.k==='wifi'),todo=crew?ME.tasks.filter(id=>!ME.done.includes(id)).map(id=>MAP.stations.find(q=>q.id===id)):[];
 d.innerHTML=`<div class="mapwrap"><canvas id="mapc"></canvas><div class="maplegend">${todo.map((s,i)=>`<span><i class="n">${i+1}</i>${esc(roomName(s.r))}: ${esc(TASKNAMES[s.k])}</span>`).join('')||'<span class="mut">'+(lob?'Das ist die Schule, in der gespielt wird – schau dir schon mal die Räume an!':ME.role==='imp'?'Du bist Impostor – rote Gitter sind Lüftungsschächte.':'Alle Aufgaben erledigt!')+'</span>'}${!lob&&SN.sab?`<span><i style="background:#ff4b3e"></i>${esc(SABS[SN.sab.k].fix)}</span>`:''}</div><button class="big" id="mapx">Schließen</button></div>`;
 document.body.append(d);$('mapx').onclick=()=>{sfx.click();closeModal()};
 const rot=innerHeight>innerWidth*1.1,short=innerHeight<560,mw=innerWidth-24,mh=innerHeight-(short?(todo.length>2?150:120):200),W=rot?MAP.H:MAP.W,H=rot?MAP.W:MAP.H,s=Math.min(mw/W,mh/H),c=$('mapc');
 c.width=W*s*DPR;c.height=H*s*DPR;c.style.width=W*s+'px';c.style.height=H*s+'px';const g=c.getContext('2d');g.scale(DPR,DPR);
 const P=(x,y)=>rot?[(MAP.H-y)*s,x*s]:[x*s,y*s];
 g.save();if(rot){g.translate(MAP.H*s,0);g.rotate(Math.PI/2)}g.drawImage(MAPC.small,0,0,MAP.W*s,MAP.H*s);g.fillStyle='rgba(8,10,16,.35)';g.fillRect(0,0,MAP.W*s,MAP.H*s);g.restore();
 g.textAlign='center';g.textBaseline='middle';g.font=`800 ${Math.max(11,Math.round(46*s))}px Inter, sans-serif`;
 for(const r of MAP.rooms){const[x,y]=P(r.x+r.w/2,r.y+r.h/2),fs=Math.max(11,Math.round(46*s));g.font=`800 ${fs}px Inter, sans-serif`;const tw=g.measureText(r.n).width,maxw=(rot?r.h:r.w)*s*.94;if(tw>maxw)g.font=`800 ${Math.max(7,Math.floor(fs*maxw/tw))}px Inter, sans-serif`;g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.8)';g.strokeText(r.n,x,y);g.fillStyle='#fff';g.fillText(r.n,x,y)}
 if(!lob&&(ME.role==='imp'||ME.role2==='eng')&&SN.set.vents)for(const v of MAP.vents){const[x,y]=P(v.x,v.y);g.fillStyle='#ff4b3e';g.fillRect(x-6,y-4,12,8)}
 todo.forEach((st,i)=>{const[x,y]=P(st.x,st.y);g.fillStyle='#ffd23f';g.beginPath();g.arc(x,y,11,0,7);g.fill();g.fillStyle='#1b1200';g.font='800 12px Inter, sans-serif';g.fillText(i+1,x,y+1)});
 if(!lob&&SN.sab){const f=MAP.fix[SN.sab.k],[x,y]=P(f.x,f.y);g.fillStyle='#ff4b3e';g.beginPath();g.arc(x,y,12,0,7);g.fill();g.fillStyle='#fff';g.fillText('!',x,y+1)}
 if(lob){const[x,y]=P(MAP.spawn.x,MAP.spawn.y);g.fillStyle='#ffd23f';g.font='800 13px Inter, sans-serif';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.8)';g.strokeText('★ Start',x,y-46);g.fillText('★ Start',x,y-46)}
 else{const mp=meP(),[mx,my2]=P(my.x,my.y);g.fillStyle='rgba(70,213,230,.35)';g.beginPath();g.arc(mx,my2,20,0,7);g.fill();g.drawImage(blobImg(mp?mp[2]:0,'',mp?mp[9]:''),mx-17,my2-25,34,42)}
 c.onclick=()=>{sfx.click();closeModal()}}

/* ---------- Aufgaben-Rahmen ---------- */
function openBox(head,sub,html){closeModal();const d=document.createElement('div');d.className='ov';d.id='modal';
 d.innerHTML=`<div class="box"><div class="head"><div><small>${esc(head)}</small><h2 style="margin:2px 0 0">${esc(sub)}</h2></div><div class="hbx"><button class="tipb hide" id="tipb">Tipp</button><button class="x" id="mx" aria-label="Schließen">×</button></div></div><div class="hintbar hide" id="hintBar"></div><div id="mb">${html||''}</div></div>`;
 document.body.append(d);modal={el:d};$('mx').onclick=()=>{sfx.click();closeModal()};
 $('tipb').onclick=()=>{if(!modal||!modal.hint)return;const t=modal.hint();if(!t)return;sfx.tip();const hb=$('hintBar');hb.innerHTML='<b>Tipp:</b> '+t;hb.classList.remove('hide');hb.classList.remove('pop');void hb.offsetWidth;hb.classList.add('pop');if(!modal.hintMulti)$('tipb').disabled=true};return d}
// Tipp für die aktuelle Aufgabe setzen (fn liefert HTML-Text; multi = mehrfach drückbar)
function setHint(fn,multi){if(!modal)return;modal.hint=fn;modal.hintMulti=!!multi;const b=$('tipb'),hb=$('hintBar');if(!b)return;b.classList.toggle('hide',!fn);b.disabled=false;if(hb)hb.classList.add('hide')}
function closeModal(){if(modal){const m=modal;modal=null;clearInterval(m.iv);m.onclose&&m.onclose();m.el.remove()}}
const pool=()=>Object.keys(SM).filter(k=>SM[k].l<=(SN?SN.set.lvl:1));
const art=n=>({Metapher:'eine',Vergleich:'einen',Personifikation:'eine',Metonymie:'eine',Symbol:'ein',Alliteration:'eine',Anapher:'eine',Epipher:'eine',Repetitio:'eine',Onomatopoesie:'eine',Hyperbel:'eine',Litotes:'eine',Euphemismus:'einen',Antithese:'eine',Oxymoron:'ein',Paradoxon:'ein',Ironie:'',Pleonasmus:'einen',Tautologie:'eine',Parallelismus:'einen',Chiasmus:'einen',Inversion:'eine',Ellipse:'eine',Parenthese:'eine',Hypotaxe:'eine',Parataxe:'eine',"Rhetorische Frage":'eine',Klimax:'eine',Correctio:'eine',Neologismus:'einen'}[n]||'');
function mark(ok,name){if(ok){stats.r++;sfx.right()}else{stats.w++;sfx.wrong();buzz(60);if(name&&SM[name]&&!stats.mist.includes(name))stats.mist.push(name)}}
function mcQ(kind){const P=pool(),name=pick(P),d=SM[name];
 if(kind==='def')return{kind:'def',q:`Welches Stilmittel passt zu dieser Beschreibung?<br><i>${esc(d.d)}</i>`,opts:shuf([name,...pickNoClash(P,3,[name])]),ans:name,name};
 if(kind==='wirkung'){const ws=[...new Set(Object.values(SM).map(x=>x.w))].filter(w=>w!==d.w);return{kind:'wirkung',q:`Welche Wirkung hat ${art(name)} <i>${esc(name)}</i> meistens?`,opts:shuf([d.w,...shuf(ws).slice(0,3)]),ans:d.w,name}}
 if(kind==='group'){const gs=[...new Set(Object.values(SM).map(x=>x.c))].filter(c=>c!==d.c);return{kind:'group',q:`Zu welcher Gruppe gehört <i>${esc(name)}</i>?`,opts:shuf([d.c,...shuf(gs).slice(0,3)]),ans:d.c,name}}
 const same=shuf(P.filter(x=>!clash(x,name)&&SM[x].c===d.c)),rest=pickNoClash(P.filter(x=>!same.includes(x)),3,[name]);
 return{kind:'ex',q:`Welches Stilmittel steckt da drin?<br><i>„${esc(pick(d.ex))}“</i>`,opts:shuf([name,...shuf(same).slice(0,1),...rest].slice(0,4)),ans:name,name}}
function renderMC(box,Q,done){box.innerHTML=`<p class="q">${Q.q}</p><div class="opts">${Q.opts.map((o,i)=>`<button data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
 const d=SM[Q.name];setHint(()=>{const wrong=[...box.querySelectorAll('[data-i]')].filter(b=>Q.opts[+b.dataset.i]!==Q.ans&&!b.disabled);const w=pick(wrong);if(w){w.disabled=true;w.classList.add('struck')}
  const tx=Q.kind==='def'?`So klingt es: „${esc(pick(d.ex))}“`:Q.kind==='wirkung'?`Es gehört zur Gruppe „${esc(d.c)}“. ${esc(d.d)}`:Q.kind==='group'?esc(d.d):`Achte auf das Muster: ${esc(d.t)}`;
  return tx+(w?' <span class="mut">(Eine falsche Antwort ist weg.)</span>':'')});
 box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const o=Q.opts[+b.dataset.i],ok=o===Q.ans;mark(ok,Q.name);box.querySelectorAll('button').forEach(x=>x.disabled=true);b.classList.add(ok?'right':'wrong');
  if(!ok)box.querySelectorAll('[data-i]').forEach(x=>{if(Q.opts[+x.dataset.i]===Q.ans)x.classList.add('right')});setTimeout(()=>done(ok),ok?550:1400)})}
function finishTask(s){if(!modal)return;sfx.done();buzz([40,40,80]);NET.up({t:'task',s:s.id});NET.up({t:'stat',r:stats.r,w:stats.w});
 for(let i=0;i<26;i++)fx.push({k:'spark',x:my.x,y:my.y-40,vx:(Math.random()-.5)*6,vy:(Math.random()-.8)*6,r:4,l:.9,c:pick(['#ffd23f','#46d5e6','#7cdb6b','#fff'])});
 const b=$('mb');b.innerHTML=`<div style="text-align:center;padding:20px 0">${blobSVG('#35c47a','wow',96,PROF.hat)}<h2 style="color:var(--grn);font-size:28px">Erledigt!</h2><p class="xpplus">+12 XP</p></div>`;setTimeout(closeModal,1000)}
function openTask(s){openBox(roomName(s.r)+' · '+s.n,TASKNAMES[s.k]);TASKS[s.k]($('mb'),()=>finishTask(s))}
function openFix(k){const f=MAP.fix[k];openBox(f.n,SABS[k].n+' beheben');modal.fix=k;const box=$('mb');
 const next=()=>renderMC(box,mcQ('ex'),ok=>{if(ok){NET.up({t:'fix',k});sfx.fixed();box.innerHTML='<h2 style="text-align:center;color:var(--grn)">Behoben!</h2>';setTimeout(closeModal,700)}else next()});next()}
function miniQuiz(head,sub,cb){openBox(head,sub);const box=$('mb');let left=10,done=false;
 const Q=mcQ(pick(['ex','ex','def','wirkung','group']));box.innerHTML='<div class="tbar"><i id="tb" style="width:100%"></i></div><div id="mq"></div>';
 renderMC($('mq'),Q,ok=>{if(done)return;done=true;closeModal();cb(ok)});$('mq').addEventListener('click',e=>{if(e.target.closest('[data-i]')&&modal)clearInterval(modal.iv)},true);
 modal.iv=setInterval(()=>{left-=.1;const tb=$('tb');if(tb)tb.style.width=Math.max(0,left/10*100)+'%';if(left<=0&&!done){done=true;sfx.buzz();closeModal();cb(false)}},100)}

/* ---------- Meeting ---------- */
let mtSig='',chatN=0,mySel=null;
const pById=id=>SN.pl.find(x=>x[0]===id);
let chatUnread=0;
function meetingUI(){const m=SN.mt;if(!m)return;let ov=$('mtov');
 if(!ov){ov=document.createElement('div');ov.className='ov';ov.id='mtov';mtSig='';chatN=0;mySel=null;
  ov.innerHTML=`<div class="box mt"><div class="head"><div><small id="mst"></small><h2 id="mh" style="margin:2px 0 0"></h2></div><div class="tm" id="mtm"></div></div>
  <p class="mut" id="minfo" style="margin:0"></p>
  <div class="mtabs"><button data-tab="v" class="on">Abstimmen</button><button data-tab="c">Chat <i id="chn" class="hide"></i></button><button id="mmap">Karte</button></div>
  <div class="mtbody"><div id="vtab" class="mtpane on"><div class="vgrid" id="vg"></div>
  <div class="two" id="vbtn"><button class="ghost" id="vskip">Überspringen</button><button class="big" id="vok" disabled style="min-height:48px;font-size:16px">Stimme abgeben</button></div></div>
  <div id="ctab" class="mtpane"><div class="chat" id="chat"><p class="mut">Noch keine Nachrichten. Ihr könnt auch einfach laut reden!</p></div>
  <div class="row" id="chrow"><input id="chin" placeholder="Nachricht …" maxlength="120"><button class="alt" id="chs" style="flex:none">Senden</button></div></div></div></div>`;
  document.body.append(ov);chatUnread=0;
  ov.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{sfx.click();const c=b.dataset.tab==='c';ov.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('on',x===b));$('vtab').classList.toggle('on',!c);$('ctab').classList.toggle('on',c);if(c){chatUnread=0;$('chn').classList.add('hide');$('chat').scrollTop=1e6}});
  $('mmap').onclick=()=>{sfx.click();showMap()};
  const send=()=>{const v=$('chin').value.trim();if(v){NET.up({t:'chat',x:v});$('chin').value=''}};$('chs').onclick=send;$('chin').onkeydown=e=>{if(e.key==='Enter')send()};
  $('vskip').onclick=()=>{A.init();sfx.vote();NET.up({t:'vote',v:'skip'})};$('vok').onclick=()=>{if(mySel){A.init();sfx.vote();NET.up({t:'vote',v:mySel})}};
  $('mh').innerHTML=m.body?`${blobSVG(COLORS[m.bc],'x',34)} ${esc(m.body)} wurde gefunden`:'Notfall-Meeting!';
  $('minfo').textContent=m.body?`Gemeldet von ${m.caller}.`:`${m.caller} hat die Schulglocke geläutet.`}
 const a=alive(),voted=m.voted.includes(ME.id),sec=Math.ceil(m.left/1000);
 $('mst').textContent=m.st==='talk'?'Diskussion – noch keine Abstimmung':m.st==='vote'?'Abstimmung läuft!':'Ergebnis';
 $('mtm').textContent=m.st==='res'?'':sec+' s';
 if(m.st!=='res'&&sec<=5&&sec>0&&$('mtm').dataset.s!=sec){$('mtm').dataset.s=sec;sfx.tick()}
 const sig=JSON.stringify([m.st,m.voted,mySel,m.res,a]);
 if(sig!==mtSig){mtSig=sig;const res=m.res;const dots=arr=>arr.map(v=>{const q=pById(v);return`<i style="background:${q?COLORS[q[2]]:'#888'}"></i>`}).join('');
  $('vg').innerHTML=SN.pl.filter(p=>p[8]).map(p=>{const dead=!p[7],vs=res&&res.cnt[p[0]]||[];
   return`<button data-v="${p[0]}" class="${dead?'dead':''} ${mySel===p[0]?'sel':''} ${res&&res.out===p[0]?'out':''}" ${dead||!a||voted||m.st!=='vote'?'disabled':''}>${blobSVG(COLORS[p[2]],dead?'x':'',40,p[9])}<span>${esc(p[1])}</span>${m.voted.includes(p[0])&&!res?'<span class="vd">✓ gewählt</span>':''}${res?`<span class="vs">${dots(vs)}</span>`:''}</button>`}).join('')+
   (res?`<button disabled><span>Übersprungen</span><span class="vs">${dots(res.cnt.skip||[])}</span></button>`:'');
  $('vg').querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{A.init();sfx.click();mySel=b.dataset.v;mtSig='';meetingUI()});
  $('vbtn').classList.toggle('hide',!!res||!a||voted);$('vskip').disabled=m.st!=='vote';$('vok').disabled=m.st!=='vote'||!mySel;
  $('chrow').classList.toggle('hide',!a);if(res)sfx.drum()}
 if(m.chat.length!==chatN){const add=m.chat.length-chatN;chatN=m.chat.length;const c=$('chat');c.innerHTML=m.chat.map(x=>`<p style="--pc:${COLORS[x[1]]}"><b>${esc(x[0])}</b>${esc(x[2])}</p>`).join('')||c.innerHTML;c.scrollTop=1e6;
  if(chatN){sfx.tick();if(!$('ctab').classList.contains('on')&&innerWidth<820){chatUnread+=Math.max(1,add);$('chn').textContent=chatUnread;$('chn').classList.remove('hide')}}}}

/* ---------- Rauswurf ---------- */
function ejectUI(){closeModal();$('mtov')&&$('mtov').remove();const e=SN.ej||{};const d=document.createElement('div');d.className='ej';d.id='ejov';
 const line=e.n?(e.imp===1?`${e.n} war ein Impostor.`:e.imp===0?`${e.n} war kein Impostor.`:`${e.n} wurde rausgeworfen.`):'Niemand wurde rausgeworfen.';
 const sub=e.n&&e.left>=0?(e.left===0?'Kein Impostor mehr übrig.':`Noch ${e.left} Impostor${e.left>1?'s':''} übrig.`):'';
 d.innerHTML=`<div class="ejsky"></div><div class="stage">${e.n?`<div class="flyer">${blobSVG(COLORS[e.c],'x',110,e.h)}</div>`:''}</div><p class="type" id="ety"></p><p class="sub" id="esb"></p>`;document.body.append(d);
 if(e.n)sfx.eject();let k=0;setTimeout(()=>{const iv=setInterval(()=>{const el=$('ety');if(!el){clearInterval(iv);return}el.textContent=line.slice(0,++k);sfx.type();if(k>=line.length){clearInterval(iv);el.className='type '+(e.imp===1?'r-imp':e.imp===0?'r-crew':'');$('esb').textContent=sub;if(e.imp===1)sfx.right()}},55)},e.n?1300:200);
 setTimeout(()=>d.remove(),6400)}

/* ---------- Ende: Siegerpodest, XP, Erfolge ---------- */
function endUI(){closeModal();closeCams();$('mtov')&&$('mtov').remove();const E=SN.end,crewWin=E.w==='crew',iWon=(ME.role==='imp')!==crewWin,row=E.roles.find(r=>r[15]===ME.id);
 const res=gainFromGame({tasks:SN.set.tasks},row,iWon,G);NET.up({t:'look',lv:myLevel()});
 const d=document.createElement('div');d.className='ov endov';d.id='endov';const mist=stats.mist.filter(n=>SM[n]).slice(0,6);
 const winners=E.roles.filter(r=>(r[2]==='imp')!==crewWin);
 d.innerHTML=`<div class="box"><div class="podium ${crewWin?'pc':'pi'}"><div class="beam"></div>${winners.map((r,i)=>`<div class="pw" style="animation-delay:${.2+i*.12}s">${blobSVG(COLORS[r[1]],r[2]==='imp'?'sus':'wow',i===0?92:74,r[7])}<span>${esc(r[0])}</span></div>`).join('')}</div>
 <p class="endt ${crewWin?'r-crew':'r-imp'}">${crewWin?'Die Crew gewinnt!':'Die Impostors gewinnen!'}</p>
 <p class="mut" style="text-align:center;margin:-6px 0 0">${esc(E.why)}</p>
 <h2 style="text-align:center;margin:0;color:${iWon?'var(--grn)':'var(--mut)'}">${iWon?'Du hast gewonnen!':'Diesmal verloren.'}</h2>
 <div class="panel xpbox"><div class="xprow"><b class="lvb" id="xpLv">Lv ${res.before.l}</b><div class="xpbar big"><i id="xpFill" style="width:${res.before.rest/res.before.need*100}%"></i></div><b id="xpNum">+0 XP</b></div>
  <ul class="xpl">${res.items.map(i=>`<li><span>${esc(i[0])}</span><b>+${i[1]}</b></li>`).join('')}</ul>
  ${res.newAch.length?`<div class="newach">${res.newAch.map(id=>{const a=ACH.find(x=>x.id===id);return`<div>★ <b>${esc(a.n)}</b> <span class="mut">${esc(a.d)}</span></div>`}).join('')}</div>`:''}</div>
 <div class="panel"><h2>Wer war was?</h2><table>${E.roles.map(r=>`<tr><td><span class="tn">${blobSVG(COLORS[r[1]],r[3]?(r[2]==='imp'?'sus':''):'x',30,r[7])}<span>${esc(r[0])}${r[8]?` <small style="color:${ROLES2[r[8]].c}">${esc(ROLES2[r[8]].n)}</small>`:''}<br><small class="mut">${r[2]==='crew'?r[4]+' Aufgaben · ':''}${r[5]} richtig${r[2]==='imp'&&r[9]?' · '+r[9]+'× ausgeschaltet':''} · +${r[14]} P</small></span></span></td><td class="${r[2]==='imp'?'r-imp':'r-crew'}">${r[2]==='imp'?'Impostor':'Crew'}</td></tr>`).join('')}</table></div>
 <div class="panel lern"><h2>Deine Lern-Ecke</h2><p class="mut" style="margin:0 0 6px">Du hattest ${stats.r} richtige und ${stats.w} falsche Antworten.</p>
 ${mist.length?`<p style="margin:0">Schau dir das nochmal an:</p><ul>${mist.map(n=>`<li><b>${esc(n)}</b>: ${esc(SM[n].d)} <i class="mut">z. B. „${esc(SM[n].ex[0])}“</i></li>`).join('')}</ul>`:'<p style="margin:0">Keine Fehler – stark!</p>'}</div>
 <div class="two"><button id="endrank">Rangliste</button>${amHost()?'<button class="big" id="tolobby" style="margin:0">Zur Lobby</button>':'<button class="ghost" id="endlv">Verlassen</button>'}</div>
 ${amHost()?'':'<p class="mut" style="text-align:center;margin:0">Warte, bis der Host zurück in die Lobby geht …</p>'}</div>`;
 document.body.append(d);on('tolobby',()=>NET.up({t:'lobby'}));on('endlv',leave);on('endrank',()=>openRank());
 setTimeout(()=>{(iWon?sfx.win:sfx.lose)();confetti(crewWin?['#46d5e6','#ffd23f','#7cdb6b','#fff']:['#ff4b3e','#ff8a3d','#5a0d09','#fff'])},300);
 animateXP(res)}

/* ---------- Los geht's ---------- */
const mk=()=>{if(!MAPC)MAPC=tileMap(buildMap())};if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('34px "Lilita One"'),document.fonts.load('700 16px Inter')]).then(()=>{MAPC=null;mk()}).catch(()=>{});setTimeout(mk,1500);
soundBtns();showMenu();
