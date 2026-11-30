// Among Words – Netzwerk
// Standard: MQTT über einen öffentlichen Server (WebSocket über Internet) – klappt auch zwischen verschiedenen Netzen.
// ?p2p  -> direkte Verbindung über PeerJS/WebRTC (kann in manchen Netzen scheitern)
// ?local -> Testmodus: mehrere Tabs im selben Browser (BroadcastChannel), ganz ohne Internet
const QS=new URLSearchParams(location.search);
const NET={mode:QS.has('local')?'local':QS.has('p2p')?'peer':'mqtt',
PREFIX:'among-words-v1-',TOPIC:'among-words-tobiass3/v1/',
BROKERS:[{u:'wss://broker.emqx.io:8084/mqtt'},{u:'wss://public.cloud.shiftr.io',user:'public',pass:'public'},{u:'wss://broker.hivemq.com:8884/mqtt'},{u:'wss://test.mosquitto.org:8081/mqtt'}],
onStatus:null,status(x){this.onStatus&&this.onStatus(x)},
peer:null,conns:{},bc:null,mq:null,id:null,isHost:false,onMsg:null,onJoin:null,onLeave:null,onLocal:null,onHostLocal:null,toHostConn:null,
seen:{},watch:null,beat:null,lastRx:0,code:'',

makeCode(){const L='ABCDEFGHJKLMNPQRSTUVWXYZ';let c='';for(let i=0;i<4;i++)c+=L[Math.floor(Math.random()*L.length)];return c},
rate(){return this.mode==='mqtt'?100:66},
// (game.js/server.js nutzen rate(), falls vorhanden)
t(x){return this.TOPIC+this.code+'/'+x},

// MQTT: Bibliothek laden (falls nötig) und mit EINEM Server verbinden
loadLib(ok,fail){if(typeof mqtt!=='undefined'){ok();return}const s=document.createElement('script');s.src='https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js';s.onload=ok;s.onerror=()=>{const s2=document.createElement('script');s2.src='https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js';s2.onload=ok;s2.onerror=()=>fail('Die Multiplayer-Bibliothek konnte nicht geladen werden. Internet prüfen und neu laden.');document.head.append(s2)};document.head.append(s)},
connectOne(i,will,ok,fail){const B=this.BROKERS[i];let done=false;this.status('Verbinde mit Spielserver '+(i+1)+' von '+this.BROKERS.length+' …');
 let c;try{c=mqtt.connect(B.u,{clientId:'aw_'+Math.random().toString(36).slice(2,12),keepalive:15,reconnectPeriod:2000,connectTimeout:6000,clean:true,will,username:B.user,password:B.pass})}catch(e){fail();return}
 const to=setTimeout(()=>{if(!done){done=true;try{c.end(true)}catch(e){}fail()}},6500);
 c.on('connect',()=>{if(done)return;done=true;clearTimeout(to);this.mq=c;ok(c)});c.on('error',()=>{})},
// Host: erster Server, der klappt
mqConnect(will,ok,fail){this.loadLib(()=>{const tryI=i=>{if(i>=this.BROKERS.length){fail('Kein Spielserver erreichbar. Internet prüfen – oder einen Handy-Hotspot probieren.');return}this.connectOne(i,will,c=>ok(c,i),()=>tryI(i+1))};tryI(0)},fail)},
pub(topic,msg){if(this.mq){try{this.mq.publish(topic,JSON.stringify(msg),{qos:0})}catch(e){}}},

// ---------- Host ----------
host(cb,tries){tries=tries||0;const code=this.makeCode();this.code=code;this.isHost=true;this.id='H';
 if(this.mode==='local'){this.bc=new BroadcastChannel('aw-'+code);this.bc.onmessage=e=>{const m=e.data;if(m.to!=='H')return;this.hostRx(m.from,m.k,m.d)};setTimeout(()=>cb.ready(code),50);this.startWatch();return}
 if(this.mode==='mqtt'){this.mqConnect(undefined,c=>{c.subscribe(this.t('h'));c.on('message',(tp,pl)=>{let m;try{m=JSON.parse(pl.toString())}catch(e){return}if(m&&m.f)this.hostRx(m.f,m.k,m.d)});cb.ready(code);this.startWatch()},cb.error);return}
 if(typeof Peer==='undefined'){cb.error('Die Multiplayer-Bibliothek konnte nicht geladen werden.');return}
 const p=new Peer(this.PREFIX+code,{debug:0});this.peer=p;
 p.on('open',()=>cb.ready(code));
 p.on('error',e=>{if(e.type==='unavailable-id'&&tries<5){p.destroy();this.host(cb,tries+1)}else if(e.type!=='peer-unavailable')cb.error('Verbindungsfehler: '+(e.type||e))});
 p.on('disconnected',()=>{try{p.reconnect()}catch(e){}});
 p.on('connection',c=>{c.on('open',()=>{this.conns[c.peer]=c;this.hostRx(c.peer,'open')});c.on('data',d=>this.hostRx(c.peer,'d',d));
  const gone=()=>this.hostRx(c.peer,'close');c.on('close',gone);c.on('error',gone)})},
// alles, was beim Host ankommt
hostRx(from,k,d){this.seen[from]=Date.now();
 if(k==='open'){if(!this.conns[from]){this.conns[from]=this.conns[from]||1;this.onJoin&&this.onJoin(from)}return}
 if(k==='close'){if(this.conns[from]){delete this.conns[from];delete this.seen[from];this.onLeave&&this.onLeave(from)}return}
 if(k==='beat')return;
 if(!this.conns[from]){this.conns[from]=1}
 this.onMsg&&this.onMsg(from,d)},
// verschwundene Spieler erkennen (kein Lebenszeichen seit 15 s)
startWatch(){clearInterval(this.watch);if(this.mode==='peer')return;this.watch=setInterval(()=>{const t=Date.now();for(const id in this.conns){if(t-(this.seen[id]||0)>15000)this.hostRx(id,'close')}},3000)},
send(to,msg){if(to==='H'){this.onLocal&&this.onLocal(msg);return}
 if(this.mode==='local'){this.bc&&this.bc.postMessage({to,from:'H',d:msg});return}
 if(this.mode==='mqtt'){this.pub(this.t('c/'+to),msg);return}
 const c=this.conns[to];if(c&&c.open){try{c.send(msg)}catch(e){}}},
all(msg){this.onLocal&&this.onLocal(msg);
 if(this.mode==='local'){this.bc&&this.bc.postMessage({to:'*',from:'H',d:msg});return}
 if(this.mode==='mqtt'){this.pub(this.t('all'),msg);return}
 for(const k in this.conns){const c=this.conns[k];if(c.open){try{c.send(msg)}catch(e){}}}},

// ---------- Mitspieler ----------
join(code,cb){this.isHost=false;code=code.toUpperCase();this.code=code;this.lastRx=Date.now();
 const rx=m=>{this.lastRx=Date.now();if(m&&m.t==='welcome')this.gotWelcome=true;this.onMsg&&this.onMsg('H',m)};
 const startBeat=()=>{clearInterval(this.beat);this.beat=setInterval(()=>{this.raw('beat');if(Date.now()-this.lastRx>15000){clearInterval(this.beat);cb.close()}},4000)};
 if(this.mode==='local'){this.id='L'+Math.random().toString(36).slice(2,8);this.bc=new BroadcastChannel('aw-'+code);
  this.bc.onmessage=e=>{const m=e.data;if(m.to===this.id||m.to==='*')rx(m.d)};
  this.raw('open');addEventListener('pagehide',()=>this.raw('close'));setTimeout(()=>{cb.open();startBeat()},50);return}
 if(this.mode==='mqtt'){this.id='m'+Math.random().toString(36).slice(2,10);
  const will={topic:this.t('h'),payload:JSON.stringify({f:this.id,k:'close'}),qos:0,retain:false};
  this.loadLib(()=>{const tryI=i=>{if(i>=this.BROKERS.length){cb.error('Keine Lobby mit diesem Code gefunden. Code prüfen – und der Host muss die Lobby offen haben.');return}
   this.connectOne(i,will,c=>{c.subscribe([this.t('all'),this.t('c/'+this.id)]);
    c.on('message',(tp,pl)=>{if(this.mq!==c)return;let m;try{m=JSON.parse(pl.toString())}catch(e){return}rx(m)});
    this.status('Suche Lobby '+code+' …');this.raw('open');cb.open();
    setTimeout(()=>{if(this.gotWelcome){startBeat();addEventListener('pagehide',()=>this.raw('close'));return}try{c.end(true)}catch(e){}if(this.mq===c)this.mq=null;tryI(i+1)},4500)},()=>tryI(i+1))};tryI(0)},cb.error);return}
 if(typeof Peer==='undefined'){cb.error('Die Multiplayer-Bibliothek konnte nicht geladen werden.');return}
 const p=new Peer({debug:0});this.peer=p;let opened=false;
 const to=setTimeout(()=>{if(!opened)cb.error('Lobby nicht gefunden oder keine Verbindung. Code prüfen!')},12000);
 p.on('open',id=>{this.id=id;const c=p.connect(this.PREFIX+code,{reliable:true,serialization:'json'});this.toHostConn=c;
  c.on('open',()=>{opened=true;clearTimeout(to);cb.open()});c.on('data',d=>rx(d));c.on('close',()=>cb.close());c.on('error',()=>cb.close())});
 p.on('error',e=>{clearTimeout(to);cb.error(e.type==='peer-unavailable'?'Keine Lobby mit diesem Code gefunden.':'Verbindungsfehler: '+(e.type||e))})},
raw(k,d){if(this.mode==='local'){this.bc&&this.bc.postMessage({to:'H',from:this.id,k,d});return}if(this.mode==='mqtt')this.pub(this.t('h'),{f:this.id,k,d})},
up(msg){if(this.isHost){this.onHostLocal&&this.onHostLocal(msg);return}
 if(this.mode==='local'||this.mode==='mqtt'){this.raw('d',msg);return}
 const c=this.toHostConn;if(c&&c.open){try{c.send(msg)}catch(e){}}},

close(){try{if(!this.isHost)this.raw('close');if(this.bc)this.bc.close();if(this.mq)this.mq.end(true);if(this.peer)this.peer.destroy()}catch(e){}
 clearInterval(this.watch);clearInterval(this.beat);this.peer=null;this.bc=null;this.mq=null;this.conns={};this.seen={};this.toHostConn=null;this.isHost=false;this.gotWelcome=false}};
