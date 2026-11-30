// Free Run combat: bounded attacks, HP and deterministic cleanup.
export function damageHP(hp,amount){return Math.max(0,Math.min(100,hp-Math.max(0,amount)));}
export function healHP(hp,amount){return Math.min(100,Math.max(0,hp)+Math.max(0,amount));}
export function avoided(kind,player,laneX,laneWidth){if(kind==='quake')return player.py>.65;if(kind==='duck')return player.rollTimer>0&&player.py<.45;return Math.abs(player.px-laneX)>laneWidth*.47||player.py>1.25;}
export function createBossArena({THREE,scene,G,laneWidth,textureFor,flash,beep,playRecordedMeme,onHit=()=>{},onDeath}){
 const hud=document.getElementById('boss-hud'),hpBar=document.getElementById('player-health'),hpText=document.getElementById('player-health-text'),bossGroup=document.getElementById('boss-health-group'),bossBar=document.getElementById('boss-health'),bossText=document.getElementById('boss-health-text'),warning=document.getElementById('boss-warning');
 const bossTexture=new THREE.TextureLoader().load('./assets/boss.svg',undefined,undefined,()=>{});bossTexture.colorSpace=THREE.SRGBColorSpace;
 const boss=new THREE.Sprite(new THREE.SpriteMaterial({map:bossTexture,transparent:true}));boss.scale.set(5.4,5.4,1);scene.add(boss);boss.visible=false;
 const geom=new THREE.BoxGeometry(1,1,1),disc=new THREE.PlaneGeometry(1,1);
 const mat=new THREE.MeshBasicMaterial({color:0xff4c35}),quakeMat=new THREE.MeshBasicMaterial({color:0xffbb33,transparent:true,opacity:.65});
 let hp=100,bhp=100,round=0,nextBoss=0,cooldown=0,invul=0,bossOn=false,attack=null,active=false,clock=0,notice='';
 function display(){hud.hidden=!active;bossGroup.hidden=!bossOn;hpBar.value=hp;hpText.textContent='HP '+hp+'/100 · Coins restore health';bossBar.value=bhp;bossText.textContent='MEME TITAN '+round+' · '+bhp+' HP';warning.textContent=notice;}
 function clearAttack(){if(!attack)return;scene.remove(attack.mesh);if(attack.ownMaterial)attack.mesh.material.dispose();attack=null;}
 function reset(){clearAttack();hp=100;bhp=100;round=0;nextBoss=0;cooldown=0;invul=0;bossOn=false;active=false;clock=0;notice='';boss.visible=false;display();}
 function start(score){reset();active=true;nextBoss=score+240;cooldown=1.5;notice='Free Run · boss approaching';display();}
 function hide(){clearAttack();active=false;boss.visible=false;display();}
 function damage(n){if(!active||invul>0||hp<=0)return false;hp=damageHP(hp,n);invul=1.1;onHit();G.shake=.32;flash(.22);beep(110,.18,'sawtooth',.035,.5);display();return true;}
 function heal(n){if(active){hp=healHP(hp,n);display();}}
 function win(){bossOn=false;boss.visible=false;clearAttack();round=Math.max(1,round);nextBoss=G.score+350;cooldown=3;G.coins+=30;heal(20);notice='BOSS DEFEATED! +30 coins · +20 HP';beep(660,.25,'triangle',.05,1.6);}
 function strike(){if(!bossOn)return false;bhp=damageHP(bhp,25);if(!bhp)win();display();return true;}
 function launch(){
  const kind=['quake','duck','throw'][(Math.floor(clock)+round)%3],lane=(Math.floor(Math.random()*3)-1)*laneWidth;
  const mesh=new THREE.Mesh(kind==='throw'?disc:geom,kind==='quake'?quakeMat:mat);let ownMaterial=false;
  if(kind==='throw'){const tex=textureFor(Math.floor(clock*3));if(tex){mesh.material=new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide});ownMaterial=true;}mesh.scale.set(1.35,1.35,1);mesh.position.y=1.25;}
  else if(kind==='duck'){mesh.scale.set(laneWidth*3.05,.45,.55);mesh.position.y=1.35;}
  else {mesh.scale.set(laneWidth*3.1,.07,1.65);mesh.position.y=.07;}
  mesh.position.x=kind==='throw'?lane:0;mesh.position.z=G.pz-25;scene.add(mesh);
  attack={kind,lane,mesh,ownMaterial,age:0,duration:1.7,hit:false};
  notice=kind==='quake'?'EARTHQUAKE — JUMP!':kind==='duck'?'LOW BAR — DUCK!':'MEME THROW — SWITCH LANES!';
  if(kind==='quake')G.shake=.55;beep(300,.18,'triangle',.035,1.6);display();
 }
 function update(dt,prev){
  if(!active)return;clock+=dt;invul=Math.max(0,invul-dt);cooldown-=dt;
  if(!bossOn&&G.score>=nextBoss){clearAttack();bossOn=true;round++;bhp=100;boss.visible=true;cooldown=1.3;notice='MEME TITAN — dodge attacks or spend 50 coins on FLIP';playRecordedMeme();display();}
  if(bossOn){boss.position.set(Math.sin(clock*1.4)*.65,2.8+Math.sin(clock*4)*.16,G.pz-12);boss.material.rotation=Math.sin(clock*2)*.025;}
  if(!attack&&cooldown<=0)launch();
  if(attack){const a=attack;a.age+=dt;const p=Math.min(1,a.age/a.duration);a.mesh.position.z=G.pz-25*(1-p);
   if(a.kind==='throw')a.mesh.rotation.z=p*5;
   if(a.kind==='quake')G.shake=Math.max(G.shake,.12);
   if(p>=1){const safe=avoided(a.kind,G,a.lane,laneWidth);clearAttack();cooldown=bossOn?Math.max(.65,1.35-round*.08):2.2;
    if(safe){notice='DODGED!';if(bossOn){bhp=damageHP(bhp,20);if(!bhp)win();}}
    else{damage(bossOn?22:15);notice='HIT! Collect coins to recover.';if(hp<=0){onDeath();hide();return;}}
    display();}
  }
 }
 return {get hp(){return hp;},reset,start,hide,damage,heal,strike,update};
}
