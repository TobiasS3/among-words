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
wires(box,done){const P=shuf(lvlPool()).slice(0,4),cols=['#ff4b3e','#46d5e6','#ffd23f','#7cdb6b'],ex=shuf(P.map((n,i)=>({n,i,t:pick(SM[n].ex)})));let ok=0,sel=null;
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
 const spawn=()=>{const isT=Math.random()<.45,n=isT?tg:pick(P.filter(x=>x!==tg)),el=document.createElement('button');el.className='drop';el.textContent='„'+pick(SM[n].ex)+'“';rn.append(el);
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
 start()}};