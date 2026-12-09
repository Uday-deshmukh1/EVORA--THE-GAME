import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir} from 'node:fs/promises';
import {generateCase} from '../src/engine.js';
const server=spawn(process.execPath,['scripts/serve.mjs'],{windowsHide:true,stdio:'ignore'});
let browser;
try{
 for(let i=0;i<50;i++){try{if((await fetch('http://localhost:4173')).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({channel:'msedge',headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://localhost:4173');await page.waitForSelector('#play');await mkdir('test-results',{recursive:true});
 await page.screenshot({path:'test-results/desktop-home.png'});
 await page.click('#play');await page.waitForSelector('#game:not([hidden])');
 await page.screenshot({path:'test-results/desktop-game.png'});
 const c=generateCase(1);
 for(let i=0;i<3;i++){
  await page.click(`[data-location="${i}"]`);
  if(i<2){await page.fill('#answer',c.puzzles[i].answer);await page.click('#answer-form button');}
  else {await page.click('#replay');await page.waitForFunction(()=>document.querySelector('[data-pad="0"]')?.disabled===false);for(const n of c.puzzles[2].sequence)await page.click(`[data-pad="${n}"]`);}
  await page.waitForSelector('#continue');await page.click('#continue');
  if(i===0){await page.reload();await page.click('#play');assert.equal(await page.textContent('#evidence-count'),'1/3');}
 }
 await page.click('[data-accuse="1"]');assert.match(await page.textContent('#feedback'),/doesn’t hold up/);
 await page.click('[data-accuse="0"]');await page.waitForSelector('#next-case');
 assert.match(await page.textContent('#modal-content'),/\+140/);
 await page.screenshot({path:'test-results/case-closed.png'});
 await page.click('#next-case');assert.match(await page.textContent('#case-number'),/0002/);assert.equal(await page.textContent('#evidence-count'),'0/3');
 await page.click('[data-location="2"]');await page.click('#replay');await page.click('#close-modal');await page.waitForTimeout(1000);assert.equal(await page.locator('dialog[open]').count(),0);
 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});mobile.on('pageerror',e=>errors.push(e.message));await mobile.goto('http://localhost:4173');await mobile.screenshot({path:'test-results/mobile-home.png'});await mobile.click('#daily');await mobile.waitForSelector('#game:not([hidden])');await mobile.screenshot({path:'test-results/mobile-game.png'});assert.equal(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);await mobile.click('#suspects');assert.equal(await mobile.locator('[data-accuse]:disabled').count(),4);await mobile.screenshot({path:'test-results/mobile-suspects.png'});assert.deepEqual(errors,[]);console.log('PASS: desktop full case, wrong accusation, XP, reload/resume, next case, cancelled memory, mobile daily, locked accusations, no overflow or page errors.');
}finally{await browser?.close();server.kill();}
