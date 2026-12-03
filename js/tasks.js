// Among Words – Aufgaben (Mini-Spiele rund um Stilmittel)
// Jede Aufgabe bekommt die Box (box) und ruft done() auf, wenn sie geschafft ist.
const dots=(n,k)=>`<div class="prog">${Array.from({length:n},(_,i)=>`<i class="${i<k?'ok':''}"></i>`).join('')}</div>`;
const lvlPool=()=>pool();
const TASKS={
// Stilmittel erkennen: 2 gemischte Fragen
quiz(box,done){let got=0;const kinds=shuf(['ex','ex','def','wirkung','group']);
 const next=()=>{box.innerHTML=dots(2,got)+'<div id="tq"></div>';renderMC($('tq'),mcQ(kinds[got]),ok=>{if(ok)got++;got>=2?done():next()})};next()},
// Definition zuordnen
def(box,done){let got=0;const next=()=>{box.innerHTML=dots(2,got)+'<div id="tq"></div>';renderMC($('tq'),mcQ('def'),ok=>{if(ok)got++;got>=2?done():next()})};next()},
// Lückensatz: das richtige Wort macht das Stilmittel
gap(box,done){const L=SN?SN.set.lvl:1,items=shuf(GAPS.filter(g=>SM[g[3]].l<=L)).slice(0,2);let k=0;
 const next=()=>{const[s,right,wrong,name]=items[k],opts=shuf([right,...wrong]);
  box.innerHTML=dots(2,k)+`<p class="mut" style="margin:0">Mach daraus ${art(name)} <b style="color:var(--yel)">${esc(name)}</b>:</p><p class="gapq">${esc(s).replace('___','<span class="blank" id="bl">?</span>')}</p><div class="chips">${opts.map((o,i)=>`<button data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
  setHint(()=>`${esc(name)} heißt: ${esc(SM[name].d)} Muster: ${esc(SM[name].t)}`);
  box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const o=opts[+b.dataset.i];if(o===right){mark(true);$('bl').textContent=o;$('bl').classList.add('fill');b.classList.add('right');box.querySelectorAll('button').forEach(x=>x.disabled=true);setTimeout(()=>{k++;k>=2?done():next()},900)}
   else{mark(false,name);b.classList.add('wrong');b.disabled=true;toast('Nicht ganz – '+SM[name].d,2600)}})};next()},
// Kabel verbinden: Stilmittel links, Beispiel rechts – ziehen oder antippen
wires(box,done){const P=pickNoClash(lvlPool(),4),cols=['#ff4b3e','#46d5e6','#ffd23f','#7cdb6b'],ex=shuf(P.map((n,i)=>({n,i,t:pick(SM[n].ex)})));let ok=0,sel=null;
 box.innerHTML=`<p class="mut" style="margin:0">Zieh ein Kabel vom Stilmittel zum passenden Beispiel (oder tippe beide an).</p><div class="wires" id="wr"><svg id="wsvg"></svg><div class="wl">${P.map((n,i)=>`<button data-l="${i}" style="--c:${cols[i]}">${esc(n)}<i></i></button>`).join('')}</div><div class="wr">${ex.map(e=>`<button data-r="${e.i}"><i></i>„${esc(e.t)}“</button>`).join('')}</div></div>`;
 const wr=$('wr'),svg=$('wsvg'),links=[];let temp=null;
 const pos=(el,side)=>{const a=wr.getBoundingClientRect(),b=el.getBoundingClientRect();return[side==='l'?b.right-a.left:b.left-a.left,b.top-a.top+b.height/2]};
 const redraw=()=>{svg.setAttribute('width',wr.clientWidth);svg.setAttribute('height',wr.clientHeight);let h='';for(const[l,r]of links){const[x1,y1]=pos(box.querySelector(`[data-l="${l}"]`),'l'),[x2,y2]=pos(box.querySelector(`[data-r="${r}"]`),'r');h+=`<path d="M${x1} ${y1}C${(x1+x2)/2} ${y1} ${(x1+x2)/2} ${y2} ${x2} ${y2}" stroke="${cols[l]}" stroke-width="7" fill="none" stroke-linecap="round"/>`}
  if(temp)h+=`<path d="M${temp[0]} ${temp[1]}L${temp[2]} ${temp[3]}" stroke="${cols[temp[4]]}" stroke-width="7" stroke-dasharray="2 10" stroke-linecap="round" fill="none"/>`;svg.innerHTML=h};
 const connect=(l,r,el)=>{if(+l===+r){links.push([+l,+r]);mark(true);box.querySelector(`[data-l="${l}"]`).disabled=true;el.disabled=true;el.style.setProperty('--c',cols[l]);el.classList.add('on');box.querySelector(`[data-l="${l}"]`).classList.add('on');redraw();if(++ok===4)setTimeout(done,500)}else{mark(false,P[l]);el.classList.add('wrong');setTimeout(()=>el.classList.remove('wrong'),400)}sel=null;box.querySelectorAll('.wl button').forEach(x=>x.classList.remove('sel'))};
 box.querySelectorAll('[data-l]').forEach(b=>{b.onpointerdown=e=>{if(b.disabled)return;sel=b.dataset.l;box.querySelectorAll('.wl button').forEach(x=>x.classList.toggle('sel',x===b));const[x1,y1]=pos(b,'l');const a=wr.getBoundingClientRect();
  const mv=ev=>{temp=[x1,y1,ev.clientX-a.left,ev.clientY-a.top,+sel];redraw()},up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);temp=null;redraw();const t=document.elementFromPoint(ev.clientX,ev.clientY),rb=t&&t.closest('[data-r]');if(rb&&!rb.disabled)connect(sel,rb.dataset.r,rb)};
  addEventListener('pointermove',mv);addEventListener('pointerup',up)}});
 box.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{if(sel!==null&&!b.disabled)connect(sel,b.dataset.r,b)});
 setHint(()=>{const open=[...box.querySelectorAll('[data-l]')].filter(b=>!b.disabled);if(!open.length)return'';const l=pick(open),r=box.querySelector(`[data-r="${l.dataset.l}"]`);[l,r].forEach(x=>{x.classList.add('glow');setTimeout(()=>x.classList.remove('glow'),2200)});return`Schau dir das blinkende Paar an. ${esc(P[+l.dataset.l])}: ${esc(SM[P[+l.dataset.l]].d)}`},true);
 setTimeout(redraw,50)},
// Sortiermaschine: Beispiele in die richtige Kiste schieben
sort(box,done){const L=SN?SN.set.lvl:1,ps=PAIRS.filter(p=>SM[p[0]].l<=L&&SM[p[1]].l<=L),pr=pick(ps.length?ps:PAIRS);
 const items=shuf([...shuf(SM[pr[0]].ex).slice(0,3).map(t=>[t,0]),...shuf(SM[pr[1]].ex).slice(0,3).map(t=>[t,1])]);let k=0;
 const next=()=>{if(k>=items.length){done();return}const[t,side]=items[k];
  box.innerHTML=`${dots(6,k)}<div class="belt"><div class="card" id="cd">„${esc(t)}“</div></div><div class="bins"><button data-b="0">← ${esc(pr[0])}</button><button data-b="1">${esc(pr[1])} →</button></div><p class="mut" style="margin:0;text-align:center;font-size:13px">Antippen oder Karte zur Seite wischen</p>`;
  const cd=$('cd');const go=b=>{if(+b===side){mark(true);cd.style.transform=`translate(${b?'':'-'}140%,40px) rotate(${b?20:-20}deg)`;cd.style.opacity=0;k++;setTimeout(next,350)}else{mark(false,pr[side]);cd.classList.add('shake');toast('Falsch! '+pr[2],3200);setTimeout(()=>{cd.classList.remove('shake');cd.style.transform=''},400)}};
  setHint(()=>esc(pr[2]));
  box.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>go(b.dataset.b));
  let sx=null;cd.onpointerdown=e=>{sx=e.clientX;cd.setPointerCapture(e.pointerId);cd.style.transition='none'};cd.onpointermove=e=>{if(sx!==null)cd.style.transform=`translateX(${e.clientX-sx}px) rotate(${(e.clientX-sx)/12}deg)`};
  cd.onpointerup=e=>{if(sx===null)return;const dx=e.clientX-sx;sx=null;cd.style.transition='';if(Math.abs(dx)>70)go(dx>0?1:0);else cd.style.transform=''}};next()},
// Wörterregen: nur die Beispiele des gesuchten Stilmittels antippen
rain(box,done){const P=lvlPool().filter(n=>SM[n].ex.length>=4),tg=pick(P),need=5;let got=0,left=30,bubbles=[],last=0,raf;
 box.innerHTML=`<p class="mut" style="margin:0">Tippe nur auf Beispiele für <b style="color:var(--yel)">${esc(tg)}</b>!</p>${dots(need,0)}<div class="rain" id="rn"></div><div class="tbar"><i id="tb" style="width:100%"></i></div>`;
 const rn=$('rn');setHint(()=>`${esc(SM[tg].d)} Zum Beispiel: „${esc(SM[tg].ex[0])}“`);
 const spawn=()=>{const isT=Math.random()<.45,n=isT?tg:pick(P.filter(x=>!clash(x,tg))),el=document.createElement('button');el.className='drop';el.textContent='„'+pick(SM[n].ex)+'“';rn.append(el);
  const b={el,y:-60,x:Math.random()*(rn.clientWidth-el.offsetWidth),v:45+Math.random()*35,t:isT,n};el.style.left=b.x+'px';bubbles.push(b);
  el.onpointerdown=()=>{if(b.hit)return;b.hit=1;if(b.t){got++;mark(true);el.classList.add('pop')}else{got=Math.max(0,got-1);mark(false,n);el.classList.add('bad');toast('Das war '+art(n)+' '+n+'.',1500)}
   box.querySelector('.prog').outerHTML=dots(need,got);setTimeout(()=>el.remove(),300);if(got>=need){cancelAnimationFrame(raf);clearInterval(modal&&modal.iv);setTimeout(done,300)}}};
 let lt=performance.now();const loop=t=>{const dt=(t-lt)/1000;lt=t;if(!$('rn'))return;if(t-last>950){spawn();last=t}
  for(const b of bubbles){b.y+=b.v*dt;b.el.style.transform=`translateY(${b.y}px)`}bubbles=bubbles.filter(b=>{if(b.y>rn.clientHeight+10){b.el.remove();return false}return!b.hit});raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
 modal.iv=setInterval(()=>{left-=.1;const tb=$('tb');if(tb)tb.style.width=Math.max(0,left/30*100)+'%';if(left<=0){left=30;got=0;sfx.buzz();toast('Zeit um – nochmal!');const p=box.querySelector('.prog');if(p)p.outerHTML=dots(need,0)}},100)},
// Klimax-Treppe: Wörter von schwach nach stark auf die Stufen stellen
stairs(box,done){const seqs=shuf(KLIMAX).slice(0,2);let r=0;
 const next=()=>{const seq=seqs[r];let pos=0;
  box.innerHTML=`${dots(2,r)}<p class="mut" style="margin:0">Bau eine <b style="color:var(--yel)">Klimax</b>: Stell die Wörter von schwach (unten) nach stark (oben) auf die Treppe.</p><div class="stairs">${[0,1,2].map(i=>`<div class="st s${i}" id="st${i}"></div>`).join('')}</div><div class="chips">${shuf(seq).map(w=>`<button data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>`;
  setHint(()=>pos<3?`Als Nächstes kommt „${esc(seq[pos])}“ – das ist das schwächste der übrigen Wörter.`:'',true);
  box.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{if(b.dataset.w===seq[pos]){mark(true);$('st'+pos).textContent=b.dataset.w;$('st'+pos).classList.add('fill');b.disabled=true;pos++;if(pos===3){sfx.right();setTimeout(()=>{r++;r>=2?done():next()},700)}}
   else{mark(false,'Klimax');b.classList.add('wrong');setTimeout(()=>{b.classList.remove('wrong')},400);toast('Das ist noch nicht das nächststärkere Wort.',1800)}})};next()},
// Alliterations-Automat: drei Wörter mit gleichem Anfangslaut
allit(box,done){const letters=shuf(Object.keys(ALLIT)).slice(0,2);let r=0;
 const next=()=>{const L=letters[r],good=shuf(ALLIT[L]).slice(0,3),bad=shuf(Object.keys(ALLIT).filter(x=>x!==L).flatMap(x=>ALLIT[x])).slice(0,6),tiles=shuf([...good,...bad]);let picked=[];
  box.innerHTML=`${dots(2,r)}<p class="mut" style="margin:0">Bau eine <b style="color:var(--yel)">Alliteration</b>: Wähle 3 Wörter, die mit dem gleichen Laut beginnen.</p><div class="machine"><div class="screen" id="ms">_ _ _</div></div><div class="tiles">${tiles.map(w=>`<button data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>`;
  setHint(()=>`Such Wörter, die mit „${L}“ anfangen.`);
  box.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const w=b.dataset.w;const first=picked[0]?picked[0][0].toUpperCase():null;
   if((first&&w[0].toUpperCase()!==first)||(!first&&!good.includes(w)&&!ALLIT[w[0].toUpperCase()])){mark(false,'Alliteration');b.classList.add('wrong');setTimeout(()=>b.classList.remove('wrong'),400);return}
   if(!first&&w[0].toUpperCase()!==L){/* anderer Buchstabe ist auch okay, wenn es 3 davon gibt */}
   const cnt=tiles.filter(t=>t[0].toUpperCase()===w[0].toUpperCase()).length;if(!first&&cnt<3){mark(false,'Alliteration');b.classList.add('wrong');toast('Davon gibt es keine 3 Wörter – nimm einen anderen Anfangslaut.',2200);setTimeout(()=>b.classList.remove('wrong'),400);return}
   picked.push(w);b.disabled=true;b.classList.add('ok2');$('ms').textContent=picked.join(' ');sfx.right();
   if(picked.length===3){stats.r++;$('ms').classList.add('win');setTimeout(()=>{r++;r>=2?done():next()},900)}})};next()},
// Prüfung: 4 Fragen in 45 Sekunden, mindestens 3 richtig – mit österreichischer Note
exam(box,done){const kinds=['ex','def','wirkung','ex','group','def'];
 const start=()=>{let k=0,got=0,left=45;const qs=shuf(kinds).slice(0,4);
  const next=()=>{if(k>=4){clearInterval(modal.iv);const note=got===4?['Sehr gut',1]:got===3?['Gut',2]:got===2?['Genügend',4]:['Nicht genügend',5];
    box.innerHTML=`<div class="grade g${note[1]}"><span>Note</span><b>${note[1]}</b><em>${note[0]}</em></div><p class="mut" style="text-align:center;margin:6px 0 0">${got} von 4 richtig</p>`;
    if(got>=3){sfx.right();setTimeout(done,1300)}else{sfx.wrong();box.insertAdjacentHTML('beforeend','<button class="big" id="exr" style="margin-top:10px;width:100%">Nachprüfung</button>');$('exr').onclick=()=>{sfx.click();start()}}return}
   box.innerHTML=`<div class="exhead"><span>Frage ${k+1}/4</span><span>${got} richtig</span></div><div class="tbar"><i id="tb" style="width:${left/45*100}%"></i></div><div id="eq"></div>`;
   renderMC($('eq'),mcQ(qs[k]),ok=>{if(ok)got++;k++;next()});setHint(()=>'In der Prüfung gibt’s keine Tipps – das wär ja Schummeln!')};
  clearInterval(modal.iv);modal.iv=setInterval(()=>{left-=.1;const tb=$('tb');if(tb)tb.style.width=Math.max(0,left/45*100)+'%';if(left<=0){k=4;next()}},100);
  box.innerHTML=`<div class="exintro"><b>Stilmittel-Prüfung</b><p>4 Fragen, 45 Sekunden. Mindestens 3 richtig zum Bestehen.</p><button class="big" id="exs">Prüfung beginnen</button></div>`;$('exs').onclick=()=>{sfx.start();next()}};
 start()},

// Text-Detektiv: Welcher Satz enthält das gesuchte Stilmittel?
find(box,done){let r=0;const next=()=>{const P=pool(),tg=pick(P),oth=pickNoClash(P.filter(n=>SM[n].c!==SM[tg].c),3,[tg]),items=shuf([tg,...oth]).map(n=>({n,t:pick(SM[n].ex)}));
  box.innerHTML=`${dots(2,r)}<p class="q">Welcher Satz enthält ${art(tg)} <i>${esc(tg)}</i>?</p><div class="textblk">${items.map((it,i)=>`<button data-i="${i}">„${esc(it.t)}“</button>`).join('')}</div>`;
  setHint(()=>`Achte auf das Muster: ${esc(SM[tg].t)}`);
  box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const it=items[+b.dataset.i];if(it.n===tg){mark(true);b.classList.add('right');box.querySelectorAll('button').forEach(x=>x.disabled=true);r++;setTimeout(()=>r>=2?done():next(),700)}
   else{mark(false,tg);b.classList.add('wrong');b.disabled=true;b.insertAdjacentHTML('beforeend',`<small>Das ist ${art(it.n)} ${esc(it.n)}.</small>`)}})};next()},
// Wörter markieren: genau die Wörter antippen, die das Stilmittel bilden
mark(box,done){const cand=['Anapher','Epipher','Repetitio','Alliteration'].filter(n=>pool().includes(n));let r=0;
 const next=()=>{const name=pick(cand),ex=pick(SM[name].ex.filter(e=>markTargets(name,e).size>=2)),toks=ex.split(' '),tg=markTargets(name,ex);let found=0;
  box.innerHTML=`${dots(2,r)}<p class="q">Tippe alle Wörter an, die ${art(name)} <i>${esc(name)}</i> bilden.</p><div class="words">${toks.map((w,i)=>`<button data-i="${i}">${esc(w)}</button>`).join('')}</div><p class="mut" id="mk" style="margin:4px 0 0">0 von ${tg.size} gefunden</p>`;
  setHint(()=>name==='Alliteration'?'Schau auf die Anfangsbuchstaben.':name==='Anapher'?'Schau auf den Anfang jedes Satzteils.':name==='Epipher'?'Schau auf das Ende jedes Satzteils.':'Welches Wort kommt mehrmals vor?');
  box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(tg.has(+b.dataset.i)){mark(true);b.classList.add('ok2');b.disabled=true;found++;$('mk').textContent=`${found} von ${tg.size} gefunden`;if(found===tg.size){r++;setTimeout(()=>r>=2?done():next(),600)}}
   else{mark(false,name);b.classList.add('wrong');setTimeout(()=>b.classList.remove('wrong'),400)}})};next()},
// Memory: Stilmittel und Beispiel als Paar aufdecken
memory(box,done){const P=pickNoClash(pool(),4),cards=shuf([...P.map(n=>({n,t:n,k:'n'})),...P.map(n=>({n,t:'„'+pick(SM[n].ex)+'“',k:'e'}))]);let open=[],pairs=0,busy=false,peek=false;
 box.innerHTML=`<p class="mut" style="margin:0">Finde die 4 Paare: Stilmittel + passendes Beispiel.</p><div class="memgrid">${cards.map((c,i)=>`<button data-i="${i}" class="mem ${c.k}"><span>${esc(c.t)}</span></button>`).join('')}</div>`;
 setHint(()=>{if(peek)return'';peek=true;box.querySelectorAll('.mem:not(.done)').forEach(b=>b.classList.add('up'));setTimeout(()=>box.querySelectorAll('.mem:not(.done)').forEach(b=>{if(!open.includes(b))b.classList.remove('up')}),1300);return'Alle Karten kurz aufgedeckt – merk sie dir!'});
 box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(busy||b.classList.contains('up'))return;sfx.click();b.classList.add('up');open.push(b);if(open.length<2)return;
  const[a,c]=open.map(x=>cards[+x.dataset.i]);if(a.n===c.n&&a.k!==c.k){mark(true);open.forEach(x=>{x.classList.add('done');x.disabled=true});open=[];if(++pairs===4)setTimeout(done,500)}
  else{busy=true;mark(false,a.k==='n'?a.n:c.n);setTimeout(()=>{open.forEach(x=>x.classList.remove('up'));open=[];busy=false},950)}})},
// Fehler-Detektiv: falsch beschriftete Beispiele finden
detect(box,done){const P=pickNoClash(pool(),4),nWrong=Math.random()<.5?1:2,items=P.map((n,i)=>{let lab=n;if(i<nWrong)lab=pick(pool().filter(x=>!clash(x,n)&&SM[x].c!==SM[n].c&&!P.includes(x)));return{n,lab,t:pick(SM[n].ex),wrong:lab!==n}}),list=shuf(items);let found=0;
 box.innerHTML=`<p class="q">Hier ${nWrong===1?'ist <i>1 Etikett</i>':'sind <i>2 Etiketten</i>'} falsch. Tippe ${nWrong===1?'es':'sie'} an!</p><div class="labels">${list.map((it,i)=>`<button data-i="${i}"><span class="lab">${esc(it.lab)}</span>„${esc(it.t)}“</button>`).join('')}</div>`;
 setHint(()=>{const w=list.find(x=>x.wrong&&!x.f);return w?`Schau dir das Etikett „${esc(w.lab)}“ genau an. ${esc(w.lab)} heißt: ${esc(SM[w.lab].d)}`:''});
 box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const it=list[+b.dataset.i];if(it.wrong){mark(true);it.f=1;b.disabled=true;b.classList.add('fixed');b.querySelector('.lab').innerHTML=`<s>${esc(it.lab)}</s> ${esc(it.n)}`;if(++found===nWrong)setTimeout(done,900)}
  else{mark(false,it.n);b.classList.add('wrong');setTimeout(()=>b.classList.remove('wrong'),400);toast('Das Etikett stimmt: '+it.n,1800)}})},
// Satz-Puzzle: Beispielsatz aus Wortkacheln zusammenbauen
puzzle(box,done){let r=0;const next=()=>{const cands=pool().flatMap(n=>SM[n].ex.map(e=>[n,e])).filter(([n,e])=>{const k=e.split(' ').length;return k>=4&&k<=10&&!e.includes('(')});const[name,ex]=pick(cands),seq=ex.split(' ');let pos=0;
  box.innerHTML=`${dots(2,r)}<p class="q">Bau ${art(name)} <i>${esc(name)}</i> zusammen!</p><div class="built" id="pz">&nbsp;</div><div class="chips">${shuf(seq.map((w,i)=>[w,i])).map(([w,i])=>`<button data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>`;
  setHint(()=>pos<seq.length?`Das nächste Wort ist „${esc(seq[pos])}“.`:'',true);
  box.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{if(b.dataset.w===seq[pos]){pos++;b.disabled=true;b.classList.add('ok2');sfx.click();$('pz').textContent=seq.slice(0,pos).join(' ');if(pos===seq.length){mark(true);$('pz').classList.add('win');r++;setTimeout(()=>r>=2?done():next(),900)}}
   else{mark(false,name);b.classList.add('wrong');setTimeout(()=>b.classList.remove('wrong'),400)}})};next()},
// Gruppen sortieren: Stilmittel in die richtige Gruppe
groups(box,done){const P=pool(),cats=shuf([...new Set(P.map(n=>SM[n].c))].filter(c=>P.filter(n=>SM[n].c===c).length>=2)).slice(0,3),names=shuf(cats.flatMap(c=>shuf(P.filter(n=>SM[n].c===c)).slice(0,2)));let sel=null,ok=0;
 box.innerHTML=`<p class="mut" style="margin:0">Tippe ein Stilmittel an, dann die passende Gruppe.</p><div class="chips" id="gc">${names.map(n=>`<button data-n="${esc(n)}">${esc(n)}</button>`).join('')}</div><div class="bins3">${cats.map(c=>`<button data-c="${esc(c)}"><b>${esc(c)}</b><span></span></button>`).join('')}</div>`;
 setHint(()=>{const n=sel||names.find(x=>!box.querySelector(`[data-n="${x}"]`).disabled);return n?`${esc(n)}: ${esc(SM[n].d)}`:''},true);
 box.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{if(b.disabled)return;sfx.click();box.querySelectorAll('[data-n]').forEach(x=>x.classList.toggle('sel',x===b));sel=b.dataset.n});
 box.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{if(!sel)return;const nb=box.querySelector(`[data-n="${sel}"]`);if(SM[sel].c===b.dataset.c){mark(true);nb.disabled=true;nb.classList.remove('sel');nb.classList.add('ok2');b.querySelector('span').insertAdjacentHTML('beforeend',`<i>${esc(sel)}</i>`);sel=null;if(++ok===names.length)setTimeout(done,500)}
  else{mark(false,sel);b.classList.add('wrong');setTimeout(()=>b.classList.remove('wrong'),400)}})},
// Marathon: 6 Fragen hintereinander, mindestens 5 richtig
marathon(box,done){const start=()=>{let k=0,got=0;const res=[];const qs=shuf(['ex','ex','def','wirkung','group','ex','def']).slice(0,6);
  const next=()=>{if(k>=6){if(got>=5){box.innerHTML=`<div class="exintro"><b>Ziel erreicht!</b><p>${got} von 6 richtig</p></div>`;sfx.right();setTimeout(done,1000)}else{box.innerHTML=`<div class="exintro"><b>${got} von 6</b><p>Du brauchst mindestens 5. Nochmal!</p><button class="big" id="mr">Neuer Lauf</button></div>`;$('mr').onclick=()=>{sfx.click();start()}}return}
   box.innerHTML=`<div class="track">${Array.from({length:6},(_,i)=>`<i class="${res[i]===1?'ok':res[i]===0?'no':i===k?'cur':''}"></i>`).join('')}</div><div id="mq2"></div>`;renderMC($('mq2'),mcQ(qs[k]),ok=>{res[k]=ok?1:0;if(ok)got++;k++;next()})};next()};start()},
// Wisch-Check: Stimmt das Etikett? Karte nach rechts (stimmt) oder links (stimmt nicht) wischen
swipe(box,done){let got=0;const N=6;
 const next=()=>{if(got>=N){done();return}const P=pool(),n=pick(P),ok=Math.random()<.5,lab=ok?n:pick(P.filter(x=>!clash(x,n))),ex=pick(SM[n].ex);
  box.innerHTML=`<div class="track">${Array.from({length:N},(_,i)=>`<i class="${i<got?'ok':i===got?'cur':''}"></i>`).join('')}</div><p class="mut" style="margin:0;text-align:center">Stimmt das Etikett? Wisch die Karte oder tipp unten.</p>
  <div class="swzone"><div class="swcard" id="swc"><span class="lab">${esc(lab)}</span><p>„${esc(ex)}“</p><em class="stl no">✗</em><em class="stl yes">✓</em></div></div>
  <div class="swbtns"><button id="swn" class="no">✗ Stimmt nicht</button><button id="swy" class="yes">✓ Stimmt</button></div>`;
  setHint(()=>`${esc(lab)} heißt: ${esc(SM[lab].d)}`);
  const card=$('swc');let x0=null,dx=0,busy=false;
  const answer=yes=>{if(busy)return;busy=true;const right=yes===ok;card.style.transition='transform .35s,opacity .35s';card.style.transform=`translateX(${yes?420:-420}px) rotate(${yes?25:-25}deg)`;card.style.opacity=0;
   if(right){mark(true);got++;setTimeout(next,380)}else{mark(false,n);toast(ok?`Doch, das ist ${art(n)} ${n}.`:`Nein – das ist ${art(n)} ${n}.`,2000);setTimeout(next,1100)}};
  card.onpointerdown=e=>{x0=e.clientX;card.setPointerCapture(e.pointerId);card.style.transition='none'};
  card.onpointermove=e=>{if(x0===null)return;dx=e.clientX-x0;card.style.transform=`translateX(${dx}px) rotate(${dx/14}deg)`;card.classList.toggle('gy',dx>40);card.classList.toggle('gn',dx<-40)};
  card.onpointerup=card.onpointercancel=()=>{if(x0===null)return;x0=null;if(Math.abs(dx)>90)answer(dx>0);else{card.style.transition='transform .2s';card.style.transform='';card.classList.remove('gy','gn')}dx=0};
  $('swy').onclick=()=>answer(true);$('swn').onclick=()=>answer(false)};next()},
// Merken & Aufklappen: Beispiele kurz anschauen, dann zuklappen – wo war welches Stilmittel?
recall(box,done){const P=pickNoClash(pool(),4),cards=P.map(n=>({n,t:pick(SM[n].ex)})),ask=shuf(P).slice(0,3);let k=0,sec=6,peek=false;
 box.innerHTML=`<p class="q" id="rq">Merk dir die Karten! <span class="cnt" id="rc">${sec}</span></p><div class="rgrid">${cards.map((c,i)=>`<button data-i="${i}" class="rc up" disabled><span class="lab">${esc(c.n)}</span><span class="tx">„${esc(c.t)}“</span></button>`).join('')}</div>`;
 const bs=[...box.querySelectorAll('.rc')];
 const askNow=()=>{if(k>=ask.length){setTimeout(done,500);return}$('rq').innerHTML=`Wo war ${art(ask[k])} <i>${esc(ask[k])}</i>? <small class="mut">(${k+1}/3)</small>`};
 modal.iv=setInterval(()=>{if(!$('rc')){clearInterval(modal.iv);return}sec--;$('rc').textContent=sec;if(sec<=0){clearInterval(modal.iv);sfx.click();bs.forEach(b=>{if(!b.classList.contains('done')){b.classList.remove('up');b.disabled=false}});askNow()}},1000);
 setHint(()=>{if(sec>0)return'Schau dir noch alles an – gleich klappen die Karten zu.';if(peek)return'';peek=true;bs.forEach(b=>{if(!b.classList.contains('done'))b.classList.add('up')});setTimeout(()=>bs.forEach(b=>{if(!b.classList.contains('done'))b.classList.remove('up')}),1200);return'Kurz aufgeklappt – schnell merken!'});
 bs.forEach(b=>b.onclick=()=>{if(sec>0)return;const c=cards[+b.dataset.i];if(c.n===ask[k]){mark(true);b.classList.add('up','done');b.disabled=true;k++;askNow()}
  else{mark(false,ask[k]);b.classList.add('up','bad');setTimeout(()=>b.classList.remove('up','bad'),900)}})},
// Beispiele zuordnen: Beispiel-Karten in die richtige Box ziehen (oder antippen + Box antippen)
assign(box,done){const P=pickNoClash(pool(),3),items=shuf(P.flatMap(n=>shuf(SM[n].ex).slice(0,2).map(t=>({n,t})))),left=new Set(items.map((_,i)=>i));let sel=null;
 box.innerHTML=`<p class="mut" style="margin:0">Zieh jedes Beispiel in die richtige Box – oder antippen und dann die Box.</p><div class="pile" id="pile">${items.map((it,i)=>`<div class="exc" data-i="${i}">„${esc(it.t)}“</div>`).join('')}</div><div class="bins3">${P.map(n=>`<div class="abin" data-n="${esc(n)}"><b>${esc(n)}</b><span></span></div>`).join('')}</div>`;
 const drop=(i,bin)=>{const it=items[i],el=box.querySelector(`.exc[data-i="${i}"]`);if(it.n===bin.dataset.n){mark(true);left.delete(i);el.remove();bin.querySelector('span').insertAdjacentHTML('beforeend',`<i>„${esc(it.t)}“</i>`);bin.classList.add('hit');setTimeout(()=>bin.classList.remove('hit'),300);sel=null;if(!left.size)setTimeout(done,600)}
  else{mark(false,it.n);bin.classList.add('wrong');setTimeout(()=>bin.classList.remove('wrong'),400);el.style.transform='';el.classList.remove('sel')}};
 setHint(()=>{const i=sel!=null?sel:[...left][0];if(i==null)return'';const n=items[i].n;return`„${esc(items[i].t)}“ – denk an: ${esc(SM[n].t)}`},true);
 box.querySelectorAll('.exc').forEach(el=>{let sx,sy,moved=false;
  el.onpointerdown=e=>{sx=e.clientX;sy=e.clientY;moved=false;el.setPointerCapture(e.pointerId)};
  el.onpointermove=e=>{if(sx==null)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.hypot(dx,dy)>8)moved=true;if(moved){el.classList.add('drag');el.style.transform=`translate(${dx}px,${dy}px)`;box.querySelectorAll('.abin').forEach(b=>{const r=b.getBoundingClientRect();b.classList.toggle('over',e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom)})}};
  el.onpointerup=e=>{if(sx==null)return;sx=null;el.classList.remove('drag');const bin=[...box.querySelectorAll('.abin')].find(b=>b.classList.contains('over'));box.querySelectorAll('.abin').forEach(b=>b.classList.remove('over'));
   if(moved){if(bin)drop(+el.dataset.i,bin);else el.style.transform=''}else{sfx.click();box.querySelectorAll('.exc').forEach(x=>x.classList.toggle('sel',x===el));sel=+el.dataset.i}}});
 box.querySelectorAll('.abin').forEach(b=>b.onclick=()=>{if(sel!=null)drop(sel,b)})}};
// Welche Wörter bilden das Stilmittel? (für „Wörter markieren“)
const STOPW=new Set(['es','die','der','das','und','ein','eine','ist','in','zu','am','an','auf','mit','den','dem','im','nur','so']);
const normW=w=>w.toLowerCase().replace(/[^a-zäöüß-]/g,'');
function markTargets(name,ex){const toks=ex.split(' '),N=toks.map(normW),set=new Set();
 if(name==='Alliteration'){const cnt={};N.forEach(w=>{if(w.length>1)cnt[w[0]]=(cnt[w[0]]||0)+1});const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];if(top&&top[1]>=3)N.forEach((w,i)=>{if(w.length>1&&w[0]===top[0])set.add(i)});return set}
 if(name==='Repetitio'){const cnt={};N.forEach(w=>{if(w&&!STOPW.has(w))cnt[w]=(cnt[w]||0)+1});N.forEach((w,i)=>{if(cnt[w]>=2)set.add(i)});return set}
 // Satzteile anhand der Satzzeichen
 const parts=[];let cur=[];toks.forEach((tk,i)=>{cur.push(i);if(/[.,;!?–]$/.test(tk)||i===toks.length-1){parts.push(cur);cur=[]}});
 if(parts.length<2)return set;
 const pick2=name==='Anapher'?p=>[p[0],p[1]]:p=>[p[p.length-1],p[p.length-2]];
 for(const slot of[0,1]){const idx=parts.map(p=>pick2(p)[slot]).filter(i=>i!=null),cnt={};idx.forEach(i=>cnt[N[i]]=(cnt[N[i]]||0)+1);const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];
  if(top&&top[1]>=2&&(slot===0||top[1]===parts.length))idx.forEach(i=>{if(N[i]===top[0])set.add(i)});else if(slot===0)return set;else break}
 return set}
