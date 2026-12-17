// Für ältere Safari- und Firefox-Versionen ohne roundRect
if(window.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Array.isArray(r)?r[0]:(+r||0);r=Math.max(0,Math.min(r,Math.abs(w)/2,Math.abs(h)/2));this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath();return this};
// Among Words – Grafik: zeichnet die Schule einmal vorab in ein großes Bild (Böden, Wände, Fenster, Möbel, Licht)
function rnd(seed){let s=seed;return()=>(s=(s*16807)%2147483647)/2147483647}
function shade(hex,amt){const n=parseInt(hex.slice(1),16);let r=(n>>16)+amt,g=(n>>8&255)+amt,b=(n&255)+amt;r=Math.max(0,Math.min(255,r));g=Math.max(0,Math.min(255,g));b=Math.max(0,Math.min(255,b));return'#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
function buildMap(){const c=document.createElement('canvas');c.width=MAP.W;c.height=MAP.H;const g=c.getContext('2d'),R=rnd(11),WH=MAP.WALL;
 const rect=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
 const rr=(x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);g.fill()};
 const shadow=(x,y,w,h,r)=>rr(x+5,y+8,w,h,r||6,'rgba(0,0,0,.28)');
 const box=(x,y,w,h,col,r)=>{shadow(x,y,w,h,r);rr(x,y,w,h,r||6,col);rr(x+3,y+3,w-6,Math.min(8,h/4),r||4,'rgba(255,255,255,.14)');rr(x,y+h-6,w,6,r||3,'rgba(0,0,0,.22)')};
 // Außenwände / Dach
 rect(0,0,MAP.W,MAP.H,'#171b25');
 for(let x=0;x<MAP.W;x+=64)for(let y=0;y<MAP.H;y+=64)rect(x+2,y+2,60,60,(x/64+y/64)%2?'#1a1f2a':'#181c27');
 // Böden
 function floor(r,type,col){g.save();g.beginPath();g.rect(r.x,r.y,r.w,r.h);g.clip();rect(r.x,r.y,r.w,r.h,col);
  if(type==='wood'||type==='gym'){for(let y=r.y;y<r.y+r.h;y+=24){let x=r.x-R()*200;while(x<r.x+r.w){const L=120+R()*120;rect(x,y,L-2,22,shade(col,Math.round((R()-.5)*22)));rect(x+L-2,y,2,22,shade(col,-40));x+=L}rect(r.x,y+22,r.w,2,shade(col,-35))}}
  else if(type==='tile'){for(let x=r.x;x<r.x+r.w;x+=48)for(let y=r.y;y<r.y+r.h;y+=48){rect(x,y,48,48,shade(col,-28));rect(x+2,y+2,44,44,shade(col,Math.round((R()-.5)*10)));rect(x+2,y+2,44,3,shade(col,18))}}
  else if(type==='check'){for(let x=r.x;x<r.x+r.w;x+=40)for(let y=r.y;y<r.y+r.h;y+=40)rect(x,y,40,40,((x-r.x)/40+(y-r.y)/40)%2<1?col:shade(col,-60))}
  else if(type==='carpet'){for(let i=0;i<r.w*r.h/90;i++)rect(r.x+R()*r.w,r.y+R()*r.h,2,2,shade(col,Math.round((R()-.5)*40)));g.strokeStyle=shade(col,40);g.lineWidth=6;g.strokeRect(r.x+30,r.y+WH+20,r.w-60,r.h-WH-50)}
  else{for(let i=0;i<r.w*r.h/60;i++)rect(r.x+R()*r.w,r.y+R()*r.h,3,3,shade(col,Math.round((R()-.5)*30)))}
  g.restore()}
 const HALL='#8d96a6';
 for(const h of MAP.halls){g.save();g.beginPath();g.rect(h.x,h.y,h.w,h.h);g.clip();rect(h.x,h.y,h.w,h.h,HALL);for(let i=0;i<h.w*h.h/50;i++)rect(h.x+R()*h.w,h.y+R()*h.h,2,2,shade(HALL,Math.round((R()-.5)*50)));rect(h.x,h.y+h.h/2+WH/2-3,h.w,6,'#7a8394');g.restore()}
 for(const r of MAP.rooms)floor(r,r.fl,r.f);
 const tu=MAP.rooms.find(r=>r.id==='turn');g.strokeStyle='#fff';g.lineWidth=5;g.globalAlpha=.8;g.strokeRect(tu.x+40,tu.y+WH+30,tu.w-80,tu.h-WH-80);g.beginPath();g.moveTo(tu.x+tu.w/2,tu.y+WH+30);g.lineTo(tu.x+tu.w/2,tu.y+tu.h-50);g.stroke();g.beginPath();g.arc(tu.x+tu.w/2,tu.y+(tu.h+WH)/2,64,0,7);g.stroke();
 g.strokeStyle='#ff8a3d';g.beginPath();g.arc(tu.x+40,tu.y+(tu.h+WH)/2,90,-Math.PI/2,Math.PI/2);g.stroke();g.beginPath();g.arc(tu.x+tu.w-40,tu.y+(tu.h+WH)/2,90,Math.PI/2,Math.PI*1.5);g.stroke();g.globalAlpha=1;
 // Innenschatten an Seiten und unten
 for(const r of [...MAP.rooms,...MAP.halls]){let gr=g.createLinearGradient(r.x,0,r.x+18,0);gr.addColorStop(0,'rgba(0,0,0,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(r.x,r.y,18,r.h);
  gr=g.createLinearGradient(r.x+r.w,0,r.x+r.w-18,0);gr.addColorStop(0,'rgba(0,0,0,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(r.x+r.w-18,r.y,18,r.h);
  gr=g.createLinearGradient(0,r.y+r.h,0,r.y+r.h-14);gr.addColorStop(0,'rgba(0,0,0,.4)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(r.x,r.y+r.h-14,r.w,14)}
 // Türen (Boden durchgehend)
 for(const d of MAP.doors){g.save();g.beginPath();g.rect(d.x,d.y,d.w,d.h);g.clip();rect(d.x,d.y,d.w,d.h,HALL);for(let i=0;i<d.w*d.h/50;i++)rect(d.x+R()*d.w,d.y+R()*d.h,2,2,shade(HALL,Math.round((R()-.5)*50)));g.restore()}
 // Wandflächen oben (mit Lücken für Türen)
 function wall(r,deco){const gaps=MAP.doors.filter(d=>d.y<r.y+4&&d.y+d.h>r.y+2&&d.x<r.x+r.w&&d.x+d.w>r.x).map(d=>[d.x,d.x+d.w]).sort((a,b)=>a[0]-b[0]);
  let segs=[],x=r.x;for(const[a,b]of gaps){if(a>x)segs.push([x,a]);x=Math.max(x,b)}if(x<r.x+r.w)segs.push([x,r.x+r.w]);
  for(const[a,b]of segs){const gr=g.createLinearGradient(0,r.y,0,r.y+WH);gr.addColorStop(0,'#4a5266');gr.addColorStop(1,'#353c4d');g.fillStyle=gr;g.fillRect(a,r.y,b-a,WH);rect(a,r.y,b-a,4,'#5d677d');rect(a,r.y+WH-7,b-a,7,'#22262f');const s2=g.createLinearGradient(0,r.y+WH,0,r.y+WH+14);s2.addColorStop(0,'rgba(0,0,0,.35)');s2.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=s2;g.fillRect(a,r.y+WH,b-a,14);deco&&deco(a,b)}
  for(const[a,b]of gaps){rect(a-6,r.y-2,6,WH+4,'#2a303d');rect(b,r.y-2,6,WH+4,'#2a303d')}}
 const win=(x,y,w)=>{rr(x,y+6,w,26,3,'#1d2533');const gr=g.createLinearGradient(0,y+8,0,y+30);gr.addColorStop(0,'#8fd3f4');gr.addColorStop(1,'#3d6f9e');rr(x+3,y+9,w-6,20,2,gr);rect(x+w/2-1,y+9,2,20,'#1d2533');g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(x+8,y+28);g.lineTo(x+20,y+9);g.lineTo(x+28,y+9);g.lineTo(x+16,y+28);g.fill()};
 for(const h of MAP.halls)wall(h,(a,b)=>{for(let x=a+10;x<b-44;x+=46){const col=['#3d6fb5','#c0503a','#3e8e5c','#b59a3d'][Math.floor(x/46)%4];rr(x,h.y+4,42,WH-10,3,col);rect(x+3,h.y+8,36,3,'rgba(255,255,255,.2)');rect(x+18,h.y+16,6,10,'rgba(0,0,0,.35)');for(let k=0;k<3;k++)rect(x+8,h.y+26+k*3,26,1,'rgba(0,0,0,.3)')}});
 for(const r of MAP.rooms){wall(r,(a,b)=>{if(r.y<200){for(let x=a+20;x<b-70;x+=110)win(x,r.y,60)}
  else if(r.id==='aula'){const gr=g.createLinearGradient(0,r.y,0,r.y+WH);gr.addColorStop(0,'#8a1d26');gr.addColorStop(1,'#5a1018');g.fillStyle=gr;g.fillRect(a,r.y,b-a,WH);for(let x=a;x<b;x+=22)rect(x,r.y,8,WH,'rgba(0,0,0,.18)')}
  else if(r.id==='kla'){rr(Math.max(a,r.x+110),r.y+5,Math.min(260,b-a-20),WH-14,3,'#7a5a3a');rr(Math.max(a,r.x+114),r.y+8,Math.min(252,b-a-28),WH-20,2,'#1f4a34');g.fillStyle='#ffffffaa';g.font='14px "Lilita One",sans-serif';g.fillText('Metapher ≠ Vergleich',Math.max(a,r.x+124),r.y+28)}
  else if(r.id==='chem'){for(let i=0;i<9;i++)for(let j=0;j<3;j++)rect(Math.max(a,r.x+120)+i*18,r.y+8+j*9,15,7,['#ff8a3d','#46d5e6','#b4e04a'][j])}
  else if(r.id==='elab'){for(let x=a+30;x<b-60;x+=140){rr(x,r.y+6,90,WH-14,3,'#1b4a2f');g.strokeStyle='#d4b03a';g.lineWidth=2;g.beginPath();g.moveTo(x+8,r.y+14);g.lineTo(x+40,r.y+14);g.lineTo(x+40,r.y+28);g.lineTo(x+80,r.y+28);g.stroke();g.fillStyle='#d4b03a';g.beginPath();g.arc(x+8,r.y+14,3,0,7);g.arc(x+80,r.y+28,3,0,7);g.fill()}}
  else if(r.id==='pruef'){if(b-a<200)return;const w=Math.min(190,b-a-30),x=a+15;rr(x,r.y+6,w,WH-14,4,'#f4f1e8');g.fillStyle='#c0392b';g.font='700 16px "Lilita One",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('RUHE – PRÜFUNG!',x+w/2,r.y+22);g.textAlign='left';g.textBaseline='alphabetic'}
  else if(r.id==='kan'){rr(b-70,r.y+2,50,WH-4,4,'#c0503a');rect(b-62,r.y+8,34,18,'#1d2533')}
  else{for(let x=a+40;x<b-80;x+=160)rr(x,r.y+8,50,WH-18,3,['#ffd23f','#46d5e6','#ff5fa2','#7cdb6b'][Math.floor(R()*4)])}
  if(r.id!=='aula'&&r.x+r.w-40>a+12&&r.x+r.w-40<b-12){g.fillStyle='#eee';g.beginPath();g.arc(Math.min(b-30,r.x+r.w-40),r.y+22,10,0,7);g.fill();g.strokeStyle='#222';g.lineWidth=2;g.beginPath();g.moveTo(Math.min(b-30,r.x+r.w-40),r.y+22);g.lineTo(Math.min(b-30,r.x+r.w-40),r.y+15);g.moveTo(Math.min(b-30,r.x+r.w-40),r.y+22);g.lineTo(Math.min(b-30,r.x+r.w-40)+5,r.y+24);g.stroke()}})}
 // Licht
 g.globalCompositeOperation='lighter';for(const r of MAP.rooms){const cx=r.x+r.w/2,cy=r.y+r.h/2,gr=g.createRadialGradient(cx,cy,10,cx,cy,Math.max(r.w,r.h)*.65);gr.addColorStop(0,'rgba(255,236,200,.13)');gr.addColorStop(1,'rgba(255,236,200,0)');g.fillStyle=gr;g.fillRect(r.x,r.y,r.w,r.h)}g.globalCompositeOperation='source-over';
 // Möbel
 for(const o of MAP.obst){const{x,y,w,h}=o;
  if(o.k==='pcdesk'){box(x,y,w,h,'#b08a5e');for(let i=x+10;i<x+w-40;i+=62){rr(i,y-14,44,22,3,'#222a36');rr(i+3,y-11,38,16,2,'#46d5e6aa');rect(i+18,y+8,8,6,'#333')}for(let i=x+20;i<x+w-20;i+=62)rr(i,y+h+6,24,18,6,'#2b3343')}
  else if(o.k==='desk'){box(x,y,w,h,'#c19a6b');for(let i=x+20;i<x+w-20;i+=72)rr(i,y+h+6,28,18,6,'#3d6fb5')}
  else if(o.k==='tdesk'||o.k==='bossdesk'){box(x,y,w,h,'#6b4a2e');rr(x+10,y+8,30,20,2,'#f4f1e8');rr(x+w-40,y+6,24,16,3,'#222a36')}
  else if(o.k==='shelf'||o.k==='rack2'){box(x,y,w,h,'#5a3c22');const vert=h>w;if(vert){for(let j=y+6;j<y+h-8;j+=12)rect(x+6,j,w-12,8,['#c0503a','#3d6fb5','#e0c070','#3e8e5c','#8a5aa8','#888'][Math.floor(R()*6)])}else for(let i=x+6;i<x+w-8;i+=9)rect(i,y+5+R()*6,7,h-12-R()*6,['#c0503a','#3d6fb5','#e0c070','#3e8e5c','#8a5aa8'][Math.floor(R()*5)])}
  else if(o.k==='bench'){box(x,y,w,h,'#e6ecef');for(let i=x+24;i<x+w;i+=46){g.fillStyle=['#46d5e6','#ff5fa2','#b4e04a','#ffd23f'][Math.floor(R()*4)];g.beginPath();g.arc(i,y+h/2,10,0,7);g.fill();rect(i-3,y+h/2-20,6,12,'#ddd')}}
  else if(o.k==='cabinet'){box(x,y,w,h,'#9aa3b2');for(let j=y+10;j<y+h;j+=36)rect(x+4,j,w-8,2,'#555')}
  else if(o.k==='table'){box(x,y,w,h,'#a8876a');for(let i=x+16;i<x+w;i+=38){rr(i-12,y+8,24,22,4,'#f1ece1');g.fillStyle=['#ff8a3d','#7cdb6b','#ffd23f'][Math.floor(R()*3)];g.beginPath();g.arc(i,y+19,6,0,7);g.fill()}for(let i=x+12;i<x+w;i+=44){g.fillStyle='#555';g.beginPath();g.arc(i,y-10,8,0,7);g.arc(i,y+h+10,8,0,7);g.fill()}}
  else if(o.k==='piano'){box(x,y,w,h,'#111');for(let i=x+5;i<x+w-6;i+=9)rect(i,y+h-22,7,18,'#f4f4f4');for(let i=x+10;i<x+w-10;i+=18)rect(i,y+h-22,4,11,'#111')}
  else if(o.k==='drums'){shadow(x,y,w,h,30);g.fillStyle='#b8322a';g.beginPath();g.arc(x+w/2,y+h/2,28,0,7);g.fill();g.fillStyle='#eee';g.beginPath();g.arc(x+w/2,y+h/2,22,0,7);g.fill();g.fillStyle='#d4b03a';g.beginPath();g.arc(x+8,y+8,12,0,7);g.arc(x+w-6,y+10,12,0,7);g.fill()}
  else if(o.k==='rack'){box(x,y,w,h,'#10151b');g.strokeStyle='#3a4a5a';g.lineWidth=2;g.strokeRect(x+2,y+2,w-4,h-4)}
  else if(o.k==='elbench'){box(x,y,w,h,'#2f6b4f');rr(x+10,y+6,40,26,3,'#1b4a2f');for(let i=0;i<6;i++){rect(x+14+i*6,y+10,3,18,'#d4b03a')}rr(x+60,y-10,46,30,4,'#20262f');g.strokeStyle='#7cdb6b';g.lineWidth=2;g.beginPath();for(let i=0;i<=40;i+=2)g.lineTo(x+63+i,y+5+Math.sin(i/3)*7);g.stroke();
   rr(x+120,y+8,26,24,4,'#c0503a');g.fillStyle='#ffd23f';g.beginPath();g.arc(x+170,y+20,8,0,7);g.fill();g.strokeStyle='#888';g.beginPath();g.moveTo(x+170,y+20);g.lineTo(x+190,y+4);g.stroke()}
  else if(o.k==='parts'){box(x,y,w,h,'#5a6378');for(let j=y+8;j<y+h-8;j+=16)for(let i=0;i<3;i++)rr(x+5+i*12,j,10,10,2,['#ff8a3d','#46d5e6','#7cdb6b','#ffd23f'][Math.floor(R()*4)])}
  else if(o.k==='exdesk'){box(x,y,w,h,'#c9a77a');rr(x+12,y+5,26,18,2,'#f4f1e8');rect(x+16,y+9,18,2,'#999');rect(x+16,y+13,14,2,'#999');rect(x+40,y+6,3,16,'#3d6fb5');rr(x+14,y+h+5,26,16,5,'#4a4f5c')}}
 // Deko ohne Kollision
 for(const d of MAP.deco){const{x,y}=d;
  if(d.k==='plant'){rr(x-12,y,24,22,4,'#8a5a3a');for(let i=0;i<7;i++){g.fillStyle=i%2?'#3e8e5c':'#57b27a';g.beginPath();g.ellipse(x+Math.cos(i)*10,y-8+Math.sin(i*2)*6,12,8,i,0,7);g.fill()}}
  else if(d.k==='sofa'||d.k==='sofa2'){box(x-50,y-20,100,40,d.k==='sofa'?'#3d6fb5':'#7a2a3a',12)}
  else if(d.k==='stand'){rect(x-2,y-30,4,30,'#333');rr(x-16,y-42,32,16,2,'#f4f1e8')}
  else if(d.k==='skeleton'){g.strokeStyle='#eee';g.lineWidth=4;g.beginPath();g.arc(x,y-30,9,0,7);g.moveTo(x,y-20);g.lineTo(x,y+10);g.moveTo(x-12,y-10);g.lineTo(x+12,y-10);g.moveTo(x,y+10);g.lineTo(x-8,y+26);g.moveTo(x,y+10);g.lineTo(x+8,y+26);g.stroke()}
  else if(d.k==='chairs'){for(let i=0;i<4;i++)for(let j=0;j<2;j++)rr(x+i*44,y+j*40,30,24,5,'#2b3343')}
  else if(d.k==='mat'){box(x-60,y-24,120,48,'#3d6fb5',8)}
  else if(d.k==='ball'){g.fillStyle='#e0702a';g.beginPath();g.arc(x,y,12,0,7);g.fill();g.strokeStyle='#5a2a0a';g.lineWidth=2;g.beginPath();g.moveTo(x-12,y);g.lineTo(x+12,y);g.moveTo(x,y-12);g.lineTo(x,y+12);g.stroke()}
  else if(d.k==='robot'){shadow(x-22,y-30,44,50,10);rr(x-20,y-10,40,30,8,'#9aa3b2');rr(x-14,y-34,28,22,6,'#b8c0cc');g.fillStyle='#46d5e6';g.beginPath();g.arc(x-6,y-24,3.5,0,7);g.arc(x+6,y-24,3.5,0,7);g.fill();rect(x-2,y-44,4,10,'#888');g.fillStyle='#ff4b3e';g.beginPath();g.arc(x,y-45,4,0,7);g.fill()}
  else if(d.k==='bucket'){rr(x-12,y-10,24,24,4,'#3d6fb5');g.strokeStyle='#bbb';g.lineWidth=2;g.beginPath();g.moveTo(x+10,y-10);g.lineTo(x+24,y-40);g.stroke()}}
 // Aufgabenstationen + Reparaturstellen
 for(const s of MAP.stations){box(s.x-26,s.y-20,52,40,'#2b3446',8);rr(s.x-18,s.y-13,36,20,4,'#0f1620');rr(s.x-15,s.y-10,30,14,3,'#46d5e655');rect(s.x-8,s.y+11,16,4,'#ffd23f')}
 for(const k in MAP.fix){const f=MAP.fix[k];box(f.x-26,f.y-26,52,52,k==='fire'?'#a0231b':'#4a5366',8);g.fillStyle='#fff';g.font='bold 26px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(k==='fire'?'!':k==='light'?'⚡':'≋',f.x,f.y+2)}
 // Raumnamen auf dem Boden
 g.textAlign='left';g.textBaseline='alphabetic';g.font='700 34px "Lilita One", sans-serif';
 for(const r of MAP.rooms){g.fillStyle='rgba(0,0,0,.22)';g.fillText(r.n.toUpperCase(),r.x+22,r.y+r.h-22);g.fillStyle='rgba(255,255,255,.2)';g.fillText(r.n.toUpperCase(),r.x+20,r.y+r.h-24)}
 return c}

// Kollisions-Raster (8 px) – begehbar = Räume/Gänge/Türen ohne Möbel
const GRID=(()=>{const S=8,W=Math.ceil(MAP.W/S),H=Math.ceil(MAP.H/S),a=new Uint8Array(W*H),inR=(x,y,r)=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;
 const WALK=[...MAP.rooms.map(r=>({x:r.x,y:r.y+MAP.WALL-18,w:r.w,h:r.h-MAP.WALL+18})),...MAP.halls.map(r=>({x:r.x,y:r.y+MAP.WALL-18,w:r.w,h:r.h-MAP.WALL+18})),...MAP.doors.map(d=>({x:d.x,y:d.y-8,w:d.w,h:d.h+52}))];
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=i*S+S/2,y=j*S+S/2;a[j*W+i]=WALK.some(r=>inR(x,y,r))&&!MAP.obst.some(o=>inR(x,y,{x:o.x-2,y:o.y-6,w:o.w+4,h:o.h+8}))?1:0}
 return{S,W,H,a,free(x,y){const i=Math.floor(x/S),j=Math.floor(y/S);return i>=0&&j>=0&&i<W&&j<H&&a[j*W+i]===1}}})();
function canStand(x,y){const r=15;if(!GRID.free(x,y))return false;for(let k=0;k<8;k++){const an=k*Math.PI/4;if(!GRID.free(x+Math.cos(an)*r,y+Math.sin(an)*r*.7))return false}return true}
// Bewegung mit Gleiten an Wänden und Ecken
function moveWithSlide(p,dx,dy){if(!dx&&!dy)return;if(canStand(p.x+dx,p.y+dy)){p.x+=dx;p.y+=dy;return}
 let moved=false;if(dx&&canStand(p.x+dx,p.y)){p.x+=dx;moved=true}if(dy&&canStand(p.x,p.y+dy)){p.y+=dy;moved=true}if(moved)return;
 const sp=Math.hypot(dx,dy);for(let k=2;k<=14;k+=2){if(Math.abs(dx)>=Math.abs(dy)){for(const s of[1,-1])if(canStand(p.x+dx,p.y+s*k)){p.x+=dx*.8;p.y+=s*Math.min(k,sp);return}}
  else{for(const s of[1,-1])if(canStand(p.x+s*k,p.y+dy)){p.y+=dy*.8;p.x+=s*Math.min(k,sp);return}}}}
