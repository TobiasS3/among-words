// Among Words – Netzwerk
// Online: PeerJS (WebRTC). Der Host-Browser ist der Server, der Lobby-Code ist seine Peer-ID.
// Test: ?local im Link -> BroadcastChannel, dann spielen mehrere Tabs im selben Browser zusammen.
const NET={mode:new URLSearchParams(location.search).has('local')?'local':'peer',PREFIX:'among-words-v1-',
peer:null,conns:{},bc:null,id:null,isHost:false,onMsg:null,onJoin:null,onLeave:null,toHostConn:null,

makeCode(){const L='ABCDEFGHJKLMNPQRSTUVWXYZ';let c='';for(let i=0;i<4;i++)c+=L[Math.floor(Math.random()*L.length)];return c},

// Host: öffnet eine Lobby. cb.ready(code), cb.error(text)
host(cb,tries){tries=tries||0;const code=this.makeCode();this.isHost=true;this.id='H';
if(this.mode==='local'){this.bc=new BroadcastChannel('aw-'+code);this.bc.onmessage=e=>{const m=e.data;if(m.to!=='H')return;
 if(m.k==='open'){this.conns[m.from]=1;this.onJoin&&this.onJoin(m.from)}else if(m.k==='close'){delete this.conns[m.from];this.onLeave&&this.onLeave(m.from)}else this.onMsg&&this.onMsg(m.from,m.d)};
 setTimeout(()=>cb.ready(code),50);return}
if(typeof Peer==='undefined'){cb.error('Die Multiplayer-Bibliothek konnte nicht geladen werden. Internet prüfen und neu laden.');return}
const p=new Peer(this.PREFIX+code,{debug:0});this.peer=p;
p.on('open',()=>cb.ready(code));
p.on('error',e=>{if(e.type==='unavailable-id'&&tries<5){p.destroy();this.host(cb,tries+1)}else if(e.type!=='peer-unavailable')cb.error('Verbindungsfehler: '+(e.type||e))});
p.on('disconnected',()=>{try{p.reconnect()}catch(e){}});
p.on('connection',c=>{c.on('open',()=>{this.conns[c.peer]=c;this.onJoin&&this.onJoin(c.peer)});
 c.on('data',d=>this.onMsg&&this.onMsg(c.peer,d));
 const gone=()=>{if(this.conns[c.peer]){delete this.conns[c.peer];this.onLeave&&this.onLeave(c.peer)}};c.on('close',gone);c.on('error',gone)})},

// Host -> einzelner Spieler
send(to,msg){if(to==='H'){this.onLocal&&this.onLocal(msg);return}
 if(this.mode==='local'){this.bc&&this.bc.postMessage({to,from:'H',d:msg});return}
 const c=this.conns[to];if(c&&c.open){try{c.send(msg)}catch(e){}}},
// Host -> alle (inkl. eigener Client)
all(msg){this.onLocal&&this.onLocal(msg);
 if(this.mode==='local'){this.bc&&this.bc.postMessage({to:'*',from:'H',d:msg});return}
 for(const k in this.conns){const c=this.conns[k];if(c.open){try{c.send(msg)}catch(e){}}}},

// Client: tritt einer Lobby bei. cb.open(), cb.close(), cb.error(text)
join(code,cb){this.isHost=false;code=code.toUpperCase();
if(this.mode==='local'){this.id='L'+Math.random().toString(36).slice(2,8);this.bc=new BroadcastChannel('aw-'+code);
 this.bc.onmessage=e=>{const m=e.data;if(m.to===this.id||m.to==='*')this.onMsg&&this.onMsg('H',m.d)};
 this.bc.postMessage({to:'H',from:this.id,k:'open'});addEventListener('pagehide',()=>this.bc.postMessage({to:'H',from:this.id,k:'close'}));
 setTimeout(()=>cb.open(),50);return}
if(typeof Peer==='undefined'){cb.error('Die Multiplayer-Bibliothek konnte nicht geladen werden. Internet prüfen und neu laden.');return}
const p=new Peer({debug:0});this.peer=p;let opened=false;
const to=setTimeout(()=>{if(!opened)cb.error('Lobby nicht gefunden oder keine Verbindung. Code prüfen!')},12000);
p.on('open',id=>{this.id=id;const c=p.connect(this.PREFIX+code,{reliable:true,serialization:'json'});this.toHostConn=c;
 c.on('open',()=>{opened=true;clearTimeout(to);cb.open()});c.on('data',d=>this.onMsg&&this.onMsg('H',d));
 c.on('close',()=>cb.close());c.on('error',()=>cb.close())});
p.on('error',e=>{clearTimeout(to);cb.error(e.type==='peer-unavailable'?'Keine Lobby mit diesem Code gefunden.':'Verbindungsfehler: '+(e.type||e))})},

// Client -> Host
up(msg){if(this.isHost){this.onHostLocal&&this.onHostLocal(msg);return}
 if(this.mode==='local'){this.bc&&this.bc.postMessage({to:'H',from:this.id,d:msg});return}
 const c=this.toHostConn;if(c&&c.open){try{c.send(msg)}catch(e){}}},

close(){try{if(this.mode==='local'&&this.bc){if(!this.isHost)this.bc.postMessage({to:'H',from:this.id,k:'close'});this.bc.close()}if(this.peer)this.peer.destroy()}catch(e){}
 this.peer=null;this.bc=null;this.conns={};this.toHostConn=null;this.isHost=false}};
