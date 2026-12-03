// Among Words – Fortschritt: XP, Level, Hüte, Erfolge (gespeichert nur auf diesem Gerät)
const store={get(k,d){try{const v=localStorage.getItem('aw-'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('aw-'+k,JSON.stringify(v))}catch(e){}}};
const PROF=Object.assign({xp:0,games:0,wins:0,right:0,ach:[],hat:'cap'},store.get('prof',{}));
const saveProf=()=>store.set('prof',PROF);
const myLevel=()=>levelOf(PROF.xp).l;
function hatUnlocked(h){const H=HATS.find(x=>x.id===h);if(!H)return false;if(H.ach)return PROF.ach.includes(H.ach);return myLevel()>=H.lv}
function hatLockText(H){return H.ach?'Erfolg: '+ACH.find(a=>a.id===H.ach).n:'Level '+H.lv}
if(!hatUnlocked(PROF.hat))PROF.hat='none';

// Nach einem Spiel: XP verteilen, Erfolge prüfen
function gainFromGame(E,row,iWon,G){const items=[['Mitgespielt',20]];
 if(iWon)items.push(['Sieg',40]);
 if(row){if(row[2]==='crew'&&row[4])items.push([row[4]+' Aufgabe'+(row[4]>1?'n':''),row[4]*12]);
  if(row[9])items.push([row[9]+'× ausgeschaltet',row[9]*15]);if(row[10])items.push(['Sabotage behoben',row[10]*10]);
  if(row[11])items.push(['Impostor erkannt',row[11]*10]);if(row[13])items.push(['Jemanden beschützt',20])}
 if(stats.r)items.push([stats.r+' richtige Antworten',stats.r*2]);
 const gained=items.reduce((a,i)=>a+i[1],0),before=levelOf(PROF.xp);
 PROF.xp+=gained;PROF.games++;if(iWon)PROF.wins++;PROF.right+=stats.r;
 const after=levelOf(PROF.xp),newAch=[];const give=id=>{if(!PROF.ach.includes(id)){PROF.ach.push(id);newAch.push(id)}};
 give('first');if(iWon)give('win');
 if(row&&row[2]==='crew'&&row[4]>=E.tasks)give('alltasks');if(stats.r>=6&&stats.w===0)give('flawless');
 if(row&&row[11])give('sniff');if(row&&row[2]==='imp'&&iWon)give('sneaky');if(G.fire)give('fire');if(row&&row[12]>=3)give('vent');
 if(G.bell)give('bell');if(PROF.right>=100)give('genius');if(PROF.games>=10)give('vet');if(row&&row[13])give('guard');
 const newHats=HATS.filter(h=>!h.ach&&h.lv>before.l&&h.lv<=after.l).concat(HATS.filter(h=>h.ach&&newAch.includes(h.ach)));
 saveProf();return{items,gained,before,after,newAch,newHats}}

// Kleiderschrank: Farbe + Hut
function openWardrobe(inLobby){const used=inLobby&&SN?SN.pl.filter(p=>p[0]!==ME.id).map(p=>p[2]):[];let col=inLobby&&meP()?meP()[2]:menuColor,hat=PROF.hat;
 const d=document.createElement('div');d.className='ov';d.id='wardrobe';
 const render=()=>{d.innerHTML=`<div class="box"><div class="head"><div><small>Aussehen</small><h2 style="margin:2px 0 0">Farbe & Hut</h2></div><button class="x" id="wx" aria-label="Schließen">×</button></div>
 <div class="wpre">${blobSVG(COLORS[col],'',120,hat)}<div><b class="lvb">Level ${myLevel()}</b><p class="mut" style="margin:4px 0 0">Neue Hüte bekommst du mit höherem Level und durch Erfolge.</p></div></div>
 <h3>Farbe</h3><div class="colors">${COLORS.map((c,i)=>`<button data-c="${i}" class="${i===col?'on':used.includes(i)?'taken':''}" ${used.includes(i)?'disabled':''} aria-label="${COLOR_NAMES[i]}">${blobSVG(c,'',38)}</button>`).join('')}</div>
 <h3>Hut</h3><div class="hats">${HATS.map(H=>{const ok=hatUnlocked(H.id);return`<button data-h="${H.id}" class="${H.id===hat?'on':''} ${ok?'':'locked'}" ${ok?'':'disabled'}>${blobSVG(COLORS[col],'',54,H.id)}<span>${ok?esc(H.n):'🔒 '+esc(hatLockText(H))}</span></button>`}).join('')}</div>
 <button class="big" id="wok">Fertig</button></div>`;
 d.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{sfx.click();col=+b.dataset.c;render()});
 d.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{sfx.click();hat=b.dataset.h;render()});
 const close=()=>{sfx.click();menuColor=col;store.set('color',col);PROF.hat=hat;saveProf();if(inLobby)NET.up({t:'look',c:col,h:hat,lv:myLevel()});d.remove();if(PH==='menu')showMenu()};
 d.querySelector('#wx').onclick=close;d.querySelector('#wok').onclick=close};render();document.body.append(d)}

function openAch(){const d=document.createElement('div');d.className='ov';const n=PROF.ach.length,L=levelOf(PROF.xp);
 d.innerHTML=`<div class="box"><div class="head"><div><small>Dein Fortschritt</small><h2 style="margin:2px 0 0">Erfolge (${n}/${ACH.length})</h2></div><button class="x" aria-label="Schließen">×</button></div>
 <div class="stats3"><div><b>${L.l}</b><span>Level</span></div><div><b>${PROF.games}</b><span>Spiele</span></div><div><b>${PROF.wins}</b><span>Siege</span></div><div><b>${PROF.right}</b><span>richtige Antworten</span></div></div>
 <div class="achs">${ACH.map(a=>{const ok=PROF.ach.includes(a.id);return`<div class="${ok?'ok':''}"><i>${ok?'★':'☆'}</i><b>${esc(a.n)}</b><span>${esc(a.d)}${a.hat?' · Belohnung: '+esc(HATS.find(h=>h.id===a.hat).n):''}</span></div>`}).join('')}</div></div>`;
 document.body.append(d);d.querySelector('.x').onclick=()=>{sfx.click();d.remove()}}
