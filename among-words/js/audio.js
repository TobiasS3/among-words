// Among Words – alle Sounds werden live mit der Web Audio API erzeugt (keine Dateien nötig)
const A={ctx:null,fx:true,mu:false,dr:null,loops:{},
init(){if(!this.ctx){try{this.ctx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}}if(this.ctx.state==='suspended')this.ctx.resume()},
tone(f,d,t,v,w,to){if(!this.fx||!this.ctx)return;const c=this.ctx,s=c.currentTime+(w||0),o=c.createOscillator(),g=c.createGain();o.type=t||'sine';o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v||.15,s+.01);g.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(g).connect(c.destination);o.start(s);o.stop(s+d+.05)},
noise(d,v,f1,f2,w){if(!this.fx||!this.ctx)return;const c=this.ctx,s=c.currentTime+(w||0),n=Math.max(1,Math.floor(c.sampleRate*d)),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;const src=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();src.buffer=b;fl.type='bandpass';fl.Q.value=1.2;fl.frequency.setValueAtTime(f1,s);fl.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);src.connect(fl).connect(g).connect(c.destination);src.start(s)},
music(on){this.mu=on;if(!this.ctx)return;if(on&&!this.dr){const c=this.ctx,g=c.createGain(),lp=c.createBiquadFilter(),lfo=c.createOscillator(),lg=c.createGain();lp.type='lowpass';lp.frequency.value=380;g.gain.value=0;g.gain.linearRampToValueAtTime(.045,c.currentTime+2);lfo.frequency.value=.08;lg.gain.value=160;lfo.connect(lg).connect(lp.frequency);
const os=[55,55.6,82.4,110.3].map((f,i)=>{const o=c.createOscillator();o.type=i<2?'sawtooth':'triangle';o.frequency.value=f;o.connect(lp);o.start();return o});lfo.start();lp.connect(g).connect(c.destination);this.dr={g,os:[...os,lfo]}}
if(!on&&this.dr){const d=this.dr,c=this.ctx;d.g.gain.linearRampToValueAtTime(0,c.currentTime+.6);setTimeout(()=>d.os.forEach(o=>o.stop()),700);this.dr=null}},
loop(name,fn,ms){if(this.loops[name])return;fn();this.loops[name]=setInterval(fn,ms)},
stop(name){clearInterval(this.loops[name]);delete this.loops[name]}};
const sfx={
click:()=>A.tone(620,.06,'square',.04),
step:()=>A.noise(.05,.05,700,400),
whoosh:()=>A.noise(.4,.25,300,2400),
crew:()=>[523,659,784,1047].forEach((f,i)=>A.tone(f,.4,'triangle',.12,i*.09)),
evil:()=>{[220,207,196,147].forEach((f,i)=>A.tone(f,.5,'sawtooth',.09,i*.14));A.noise(.9,.12,200,80,.35)},
tick:()=>A.tone(1200,.04,'square',.04),
beat:()=>{A.tone(80,.16,'sine',.5);A.tone(70,.18,'sine',.4,.16)},
buzz:()=>{A.tone(150,.5,'sawtooth',.12);A.tone(155,.5,'sawtooth',.09)},
siren:()=>{for(let i=0;i<3;i++)A.tone(620,.5,'sawtooth',.09,i*.55,1150)},
bell:()=>{for(let i=0;i<14;i++){A.tone(1320,.09,'square',.05,i*.1);A.tone(1760,.09,'triangle',.06,i*.1+.05)}},
kill:()=>{A.noise(.25,.4,2500,300);A.tone(120,.35,'sine',.6,.05,40)},
dead:()=>{A.tone(300,1.2,'sine',.15,0,80);A.noise(1.2,.1,800,100,.2)},
eject:()=>{A.noise(2.6,.3,2000,120);A.tone(400,2.4,'sine',.12,0,50)},
type:()=>A.tone(1800+Math.random()*400,.02,'square',.025),
right:()=>[784,988,1175].forEach((f,i)=>A.tone(f,.25,'triangle',.12,i*.07)),
wrong:()=>{A.tone(200,.25,'sawtooth',.1);A.tone(150,.3,'sawtooth',.1,.12)},
done:()=>[523,784,1047,1568].forEach((f,i)=>A.tone(f,.35,'triangle',.13,i*.08)),
win:()=>[523,659,784,1047,784,1047].forEach((f,i)=>A.tone(f,.4,'triangle',.13,i*.12)),
lose:()=>[392,349,311,233].forEach((f,i)=>A.tone(f,.5,'sawtooth',.08,i*.22)),
vote:()=>{A.tone(440,.1,'square',.06);A.tone(660,.15,'square',.06,.08)},
join:()=>{A.tone(660,.12,'triangle',.1);A.tone(990,.18,'triangle',.1,.1)},
leave:()=>{A.tone(660,.12,'triangle',.08);A.tone(440,.2,'triangle',.08,.1)},
power:()=>{A.tone(400,.9,'sawtooth',.1,0,40);A.noise(.4,.15,600,100)},
fixed:()=>[659,880,1319].forEach((f,i)=>A.tone(f,.3,'triangle',.12,i*.1)),
alarm:()=>{A.tone(880,.35,'square',.07);A.tone(660,.35,'square',.07,.4)},
sab:()=>{A.tone(180,.6,'sawtooth',.12,0,90);A.noise(.5,.15,400,1600)},
start:()=>{A.tone(440,.12,'square',.06);A.tone(880,.2,'square',.06,.12)}};
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
