// Among Words – Effekte & Zwischensequenzen: Rollen, Ausschalten, Meeting-Intro, Countdown, Level-Up, Überwachungskameras
function cine(cls,html,ms){document.querySelectorAll('.cine').forEach(x=>x.remove());const d=document.createElement('div');d.className='cine '+cls;d.id='cine';d.innerHTML=html;document.body.append(d);if(ms)setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),450)},ms);return d}
const bellSVG='<svg viewBox="0 0 64 64" width="70" height="70"><path d="M32 6c-12 0-18 10-18 22v12l-6 8h48l-6-8V28C50 16 44 6 32 6z" fill="#ffd23f" stroke="#9a6a00" stroke-width="3"/><circle cx="32" cy="54" r="6" fill="#9a6a00"/></svg>';

// Rollen-Enthüllung am Spielstart
function roleReveal(){const imp=ME.role==='imp',n=SN.set.imp,r2=ME.role2?ROLES2[ME.role2]:null;
 const show=imp?SN.pl.filter(p=>p[0]===ME.id||ME.team.includes(p[0])):SN.pl.filter(p=>p[8]);
 cine(imp?'role imp':'role crew',`<div class="cin-in"><p class="cin-sub">Deine Rolle</p><div class="cin-title">${imp?'IMPOSTOR':'CREW'}</div>
 <div class="lineup">${show.map((p,i)=>`<span style="animation-delay:${.25+i*.08}s" class="${p[0]===ME.id?'me':''}">${blobSVG(COLORS[p[2]],imp?'sus':'',p[0]===ME.id?96:70,p[9])}<small>${esc(p[1])}</small></span>`).join('')}</div>
 <p class="cin-text">${imp?(ME.team.length?'Ihr seid ein Team. ':'')+'Schalte die Crew aus, sabotiere und kriech durch die Lüftungsschächte – aber lass dich nicht erwischen!':`Erledige deine Stilmittel-Aufgaben und finde ${n>1?'die '+n+' Impostors':'den Impostor'}!`}</p>
 ${r2?`<p class="cin-role" style="--c:${r2.c}">★ Du bist <b>${esc(r2.n)}</b>: ${esc(r2.d)}</p>`:''}</div>`,4600);
 setTimeout(sfx.reveal,200);buzz(60)} // gleicher Ton und gleiche Vibration für alle Rollen – sonst hört man, wer Impostor ist

// Ausgeschaltet-Animation (Opfer)
function killAnim(by,bh){const mp=meP(),mc=mp?mp[2]:0,mh=mp?mp[9]:'';
 const d=cine('killed',`<div class="kstage"><div class="kk">${blobSVG(COLORS[by!=null?by:0],'sus',150,bh)}</div><div class="kv" id="kv">${blobSVG(COLORS[mc],'wow',130,mh)}</div><div class="kslash"></div></div>
 <div class="cin-title">ERWISCHT!</div><p class="cin-text">Du bist jetzt ein Geist. Geh durch Wände und erledige weiter Aufgaben – aber du darfst nicht mehr reden, melden oder abstimmen.</p>`,4300);
 sfx.whoosh();setTimeout(()=>{sfx.kill();shake(24);buzz([200,100,300]);const kv=$('kv');if(kv)kv.innerHTML=blobSVG(COLORS[mc],'x',130,mh)},650);setTimeout(sfx.dead,1100)}

// Meeting-Intro
function meetingIntro(e){const rep=e.r==='report';
 cine('meet',`<div class="stripes"></div><div class="cin-in"><div class="cin-title">${rep?'GEFUNDEN!':'NOTFALL-MEETING!'}</div>
 <div class="mrow"><span class="mcaller">${blobSVG(COLORS[e.c],'wow',120,e.h)}</span>${rep?`<span class="mbody">${blobSVG(COLORS[e.bc],'x',100)}</span>`:`<span class="mbell">${bellSVG}</span>`}</div>
 <p class="cin-text"><b>${esc(e.n)}</b> ${rep?'hat '+esc(e.bn)+' gefunden.':'hat die Schulglocke geläutet.'}</p></div>`,2500);
 if(rep){sfx.siren()}else{sfx.bell()}shake(14);buzz([300,100,300])}

// Countdown vor dem Start
let cdLast=-1;
function countUI(s){let d=$('cdov');if(s.ph!=='count'){if(d)d.remove();cdLast=-1;return}
 const n=Math.ceil(s.cnt/1000);if(!d){d=document.createElement('div');d.id='cdov';d.className='cdov';d.innerHTML=`<p>Spiel startet in</p><b id="cdn"></b>${amHost()?'<button class="ghost" id="cdx">Abbrechen</button>':''}`;document.body.append(d);on('cdx',()=>NET.up({t:'cancel'}))}
 if(n!==cdLast){cdLast=n;const b=$('cdn');b.textContent=n>0?n:'LOS';b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');n>0?A.tone(660,.15,'square',.07):sfx.start()}}

// XP-Balken animieren + Level-Up
function animateXP(res){let shown=0;const tot=res.gained,iv=setInterval(()=>{shown=Math.min(tot,shown+Math.ceil(tot/30));const n=$('xpNum');if(!n){clearInterval(iv);return}n.textContent='+'+shown+' XP';if(shown>=tot)clearInterval(iv)},40);
 setTimeout(()=>{const f=$('xpFill'),lv=$('xpLv');if(!f)return;if(res.after.l>res.before.l){f.style.width='100%';setTimeout(()=>{f.style.transition='none';f.style.width='0%';void f.offsetWidth;f.style.transition='';f.style.width=res.after.rest/res.after.need*100+'%';lv.textContent='Lv '+res.after.l;levelUp(res)},700)}else f.style.width=res.after.rest/res.after.need*100+'%'},500)}
function levelUp(res){const d=document.createElement('div');d.className='cine lvl';const mp=meP(),c=mp?mp[2]:menuColor;
 d.innerHTML=`<div class="cin-in"><p class="cin-sub">Level up!</p><div class="cin-title">LEVEL ${res.after.l}</div>
 ${res.newHats.length?`<p class="cin-text">Neu freigeschaltet:</p><div class="lineup">${res.newHats.map(h=>`<span>${blobSVG(COLORS[c],'wow',84,h.id)}<small>${esc(h.n)}</small></span>`).join('')}</div><p class="cin-text" style="font-size:15px">Anziehen kannst du ihn in der Lobby unter „Aussehen“.</p>`:''}
 <button class="big" style="margin-top:14px">Weiter</button></div>`;document.body.append(d);d.querySelector('button').onclick=()=>{sfx.click();d.remove()};sfx.win();confetti(['#ffd23f','#46d5e6','#ff5fa2','#fff'])}

// Überwachungskameras
function openCams(){openBox(MAP.sec.n,'Überwachungskameras');const box=$('mb');
 box.innerHTML=`<div class="cams">${MAP.cams.map((c,i)=>`<div><canvas id="cam${i}"></canvas><span>${esc(c.n)}</span></div>`).join('')}</div><p class="mut" style="margin:8px 0 0;font-size:13px">Solange jemand hier zuschaut, blinken die Kameras rot.</p>`;
 modal.cams=true;NET.up({t:'cam',on:1});modal.onclose=()=>NET.up({t:'cam',on:0});
 const loop=t=>{if(!modal||!modal.cams)return;MAP.cams.forEach((c,i)=>drawCam($('cam'+i),c,t));requestAnimationFrame(loop)};requestAnimationFrame(loop)}
function closeCams(){if(modal&&modal.cams)closeModal()}
function drawCam(cv2,c,t){if(!cv2||!MAPC)return;const w=cv2.clientWidth,h=Math.round(w*c.h/c.w);if(cv2.width!==w*DPR){cv2.width=w*DPR;cv2.height=h*DPR;cv2.style.height=h+'px'}
 const g=cv2.getContext('2d'),s=w/c.w,x0=c.x-c.w/2,y0=c.y-c.h/2;g.setTransform(DPR,0,0,DPR,0,0);
 if(SN.sab&&SN.sab.k==='wifi'){for(let i=0;i<500;i++){g.fillStyle=Math.random()<.5?'#222':'#888';g.fillRect(Math.random()*w,Math.random()*h,3,3)}g.fillStyle='#fff';g.font='700 14px Inter';g.textAlign='center';g.fillText('KEIN SIGNAL',w/2,h/2);return}
 g.drawImage(MAPC,x0,y0,c.w,c.h,0,0,w,h);
 for(const b of SN.bo){if(b[1]<x0||b[1]>x0+c.w||b[2]<y0||b[2]>y0+c.h)continue;const im=blobImg(b[3],'x',b[4]);g.save();g.translate((b[1]-x0)*s,(b[2]-y0)*s);g.rotate(Math.PI/2.1);if(im.complete)g.drawImage(im,-38*s,-47*s,76*s,94*s);g.restore()}
 for(const p of SN.pl){if(!p[7]||!p[8]||p[11])continue;const o=p[0]===ME.id?my:others[p[0]];if(!o||o.x<x0||o.x>x0+c.w||o.y<y0||o.y>y0+c.h)continue;const im=blobImg(p[2],'',p[9]);if(im.complete)g.drawImage(im,(o.x-x0-44)*s,(o.y-y0-101)*s,88*s,109*s)}
 g.fillStyle='rgba(70,213,230,.06)';g.fillRect(0,0,w,h);for(let y=(t/40)%4;y<h;y+=4){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,y,w,1.5)}
 if(SN.sab&&SN.sab.k==='light'){g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,0,w,h)}
 if(Math.sin(t/300)>0){g.fillStyle='#ff4b3e';g.beginPath();g.arc(12,12,5,0,7);g.fill()}g.fillStyle='#fff';g.font='700 11px Inter';g.textAlign='left';g.fillText('REC',21,16)}
