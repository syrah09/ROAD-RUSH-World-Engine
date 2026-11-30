// Frame-driven haptics. Patterns are bounded; no repeating timers or per-frame vibration calls.
export const HAPTIC_PATTERNS=Object.freeze({
 appear:[55,65,55],light:45,near:70,danger:[85,35,85],hit:220,catch:600
});
const intervals={light:680,near:360,danger:240};
const amplitudes={appear:.035,light:.025,near:.045,danger:.075,hit:.12,catch:.16};
const duration=p=>Array.isArray(p)?p.reduce((a,b)=>a+b,0):p;
export function chaseIntensity(progress){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 return p>=.82?'danger':p>=.45?'near':'light';
}
export function createHaptics({vibrate=null,now=()=>performance.now(),enabled=true,reducedMotion=()=>false}={}){
 let stage='idle',next=0,until=0,priority=0,physical=false,suspended=false,visual=0,visualEnd=0;
 function cancel(){if(physical&&vibrate){try{vibrate(0);}catch{}}physical=false;visual=0;visualEnd=0;until=0;priority=0;}
 function pulse(kind,rank=0){
  if(!enabled||suspended)return false;
  const time=now();if(time<until&&rank<priority)return false;
  const pattern=HAPTIC_PATTERNS[kind];if(pattern===undefined)return false;
  const length=duration(pattern);physical=false;
  if(vibrate){try{physical=vibrate(pattern)!==false;}catch{}}
  visual=physical||reducedMotion()?0:amplitudes[kind];visualEnd=time+length;
  until=time+length;priority=rank;return true;
 }
 function update(kind){
  if(!enabled||suspended)return;
  const time=now(),changed=kind!==stage;stage=kind;
  if(kind==='idle'){if(changed&&priority===0)cancel();return;}
  if(kind==='appear'){if(changed){pulse('appear');next=time+duration(HAPTIC_PATTERNS.appear);}return;}
  const interval=intervals[kind];if(!interval)return;
  if(changed)next=Math.min(next||time,time);
  if(time>=next&&time>=until){pulse(kind);next=time+interval;}
 }
 function escape(){stage='idle';next=0;if(priority===0||now()>=until)cancel();}
 function reset(){stage='idle';next=0;cancel();}
 return {update,escape,reset,hit:()=>pulse('hit',1),catch:()=>pulse('catch',2),setEnabled(value){enabled=!!value;reset();},setSuspended(value){suspended=!!value;reset();},shake:()=>enabled&&!suspended&&!reducedMotion()&&now()<visualEnd?visual:0};
}
