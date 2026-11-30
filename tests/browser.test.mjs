import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true,args:['--enable-unsafe-swiftshader']});
try {
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[],missing=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400&&r.url().startsWith('http://127.0.0.1')&&!r.url().endsWith('favicon.ico'))missing.push(r.url());});
 await page.addInitScript(()=>{window.__vibrations=[];Object.defineProperty(navigator,'vibrate',{configurable:true,value:p=>{window.__vibrations.push(p);return true;}});});
 await page.goto('http://127.0.0.1:8123/');
 if(await page.locator('#maintenance-screen').count()){assert.match(await page.locator('h1').innerText(),/503/);assert.equal(await page.evaluate(()=>typeof window.__game),'undefined');assert.deepEqual(errors,[]);assert.deepEqual(missing,[]);console.log('Maintenance page checks passed');}else{
 await page.waitForFunction(()=>!!window.__game,{},{timeout:30000});
 assert.equal(await page.locator('#music-toggle').count(),1);
 assert.equal(await page.locator('.launch #music-toggle').count(),1);
 assert.equal(await page.locator('#vibration-setting').count(),1);
 await page.locator('#vibration-setting').evaluate(e=>{e.checked=false;e.dispatchEvent(new Event('change'));});
 assert.equal(await page.evaluate(()=>localStorage.getItem('roadrush.vibration')),'off');
 await page.locator('#vibration-setting').evaluate(e=>{e.checked=true;e.dispatchEvent(new Event('change'));});
 await page.locator('#play-btn').click();
 await page.waitForFunction(()=>window.__game.G.state==='playing');
 await page.evaluate(()=>{window.__game.CONFIG.maxSpeed=0;});
 await page.waitForTimeout(350);
 await page.evaluate(()=>{window.__game.obstacles.length=0;window.__game.G.pz-=75;});
 await page.waitForFunction(()=>!document.querySelector('#quiz-overlay').classList.contains('hidden'),{},{timeout:10000});
 await page.waitForFunction(()=>window.__vibrations.some(p=>Array.isArray(p)?p.some(x=>x>0):p>0),{},{timeout:5000});
 assert.match(await page.locator('#quiz-progress').innerText(),/(19|20)s remaining/);
 assert.equal(await page.locator('#quiz-overlay').evaluate(e=>getComputedStyle(e).zIndex),'100');
 assert.equal(await page.locator('#road-hud').evaluate(e=>getComputedStyle(e).visibility),'hidden');
 await page.evaluate(()=>{window.__game.G.quizCorrect=9;});
 for(let i=0;i<4;i++){
  if(!await page.locator('#quiz-overlay').isVisible())break;
  const b=page.locator('.quiz-choice').nth(i);if(await b.count())await b.click();
 }
 await page.waitForFunction(()=>window.__game.G.quizCorrect===10,{},{timeout:5000});
 await page.waitForFunction(()=>document.querySelector('#challenge-hud').textContent.includes('FREE RUN'));
 assert.equal(await page.locator('#quiz-overlay').isVisible(),false);
 assert.deepEqual(errors,[]);assert.deepEqual(missing,[]);
 console.log('Mobile browser checks passed: startup, menu, quiz, answer, Free Run, local requests.');
 }
} finally {await browser.close();}
