// Two-player PeerJS rooms; public signaling, no guaranteed TURN relay.
const PREFIX='road-rush-room-';
const normalize=v=>String(v||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);
export function createMultiplayer(onRemote,onStatus){
 let peer=null,conn=null,room='',active=false,generation=0,timeout=null;
 const status=m=>{onStatus(m);console.info('[ROAD RUSH multiplayer]',m);};
 const clear=()=>{clearTimeout(timeout);timeout=null;};
 function reset(){generation++;clear();const c=conn,p=peer;conn=null;peer=null;active=false;c?.close();p?.destroy();onRemote(null);}
 function fail(m){reset();status(m);}
 function wire(c,g){
  if(g!==generation||conn){c.close();return;}conn=c;
  clear();timeout=setTimeout(()=>{if(g===generation&&!active)fail('Peer connection timed out. Try another network or room.');},20000);
  c.on('open',()=>{if(g!==generation)return;clear();active=true;status('Connected · 2/2 players · Room '+room);c.send({type:'hello'});});
  c.on('data',d=>{if(g!==generation||!d||typeof d!=='object')return;if(d.type==='position'&&[d.x,d.y,d.z].every(Number.isFinite))onRemote(d);});
  c.on('close',()=>{if(g!==generation)return;clear();active=false;conn=null;onRemote(null);status('Friend disconnected. Create or join a room again.');});
  c.on('error',e=>{if(g===generation)fail('Connection error: '+(e.type||e.message||'unknown'));});
 }
 async function open(id,g){
  const mod=await import('https://esm.sh/peerjs@1.5.5');if(g!==generation)return null;
  const Peer=mod.Peer||mod.default?.Peer||mod.default;
  if(typeof Peer!=='function')throw Error('PeerJS module unavailable');
  const p=id?new Peer(id,{debug:1}):new Peer({debug:1});peer=p;
  return new Promise((resolve,reject)=>{
   timeout=setTimeout(()=>reject(Error('Signaling timeout')),15000);
   p.on('open',()=>{clear();resolve(p);});
   p.on('error',e=>{reject(e);if(g===generation)fail('Room error: '+(e.type||e.message||'unknown'));});
   p.on('disconnected',()=>{if(g===generation){status('Signaling disconnected · reconnecting');try{p.reconnect();}catch{fail('Signaling disconnected. Try again.');}}});
  });
 }
 return {
 async create(){reset();const g=generation;room=Array.from(crypto.getRandomValues(new Uint8Array(6)),v=>'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[v%36]).join('');status('Creating room…');try{const p=await open(PREFIX+room,g);if(!p||g!==generation)return null;p.on('connection',c=>wire(c,g));status('Room '+room+' ready · 1/2 players');return room;}catch(e){if(g===generation)fail('Cannot create room: '+(e.type||e.message));return null;}},
 async join(input){const code=normalize(input);if(code.length!==6){status('Enter a 6-character room code.');return;}reset();const g=generation;room=code;status('Joining '+code+'…');try{const p=await open(null,g);if(!p||g!==generation)return;wire(p.connect(PREFIX+room,{reliable:true}),g);}catch(e){if(g===generation)fail('Cannot join: '+(e.type||e.message));}},
 send(position){if(active&&conn?.open)try{conn.send({type:'position',...position});}catch(e){fail('Sending failed. Rejoin the room.');}},
 get room(){return room;},get connected(){return active;},close(){reset();room='';status('Multiplayer disconnected.');}
 };
}
