import {chromium} from '@playwright/test';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import sharp from 'sharp';
const server=spawn('npm',['start','--','--hostname','127.0.0.1','--port','3010'],{stdio:'ignore'});
const base='http://127.0.0.1:3010';
try{
 for(let i=0;i<40;i++){try{if((await fetch(base)).ok)break}catch{}await new Promise(r=>setTimeout(r,500))}
 await mkdir('test-results/v4-visual',{recursive:true});
 const browser=await chromium.launch({headless:true});
 for(const viewport of [{width:1440,height:900},{width:768,height:1024},{width:390,height:844}]){
 const page=await browser.newPage({viewport,deviceScaleFactor:1,reducedMotion:'reduce'});
 for(const [key,path] of Object.entries({home:'/',about:'/about-us',blogs:'/blogs',partners:'/partners',contact:'/contact-us',privacy:'/privacy-policy'})){
  await page.goto(base+path,{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
  const selectors=key==='home'?['.home-hero','.focus-rail','.introduction','.mission-vision','.initiative-section','.impact-v4','.values-section','.collaboration','.home-connect','.footer']:['main','.footer'];
  const initial=await page.screenshot();await writeFile('test-results/v4-visual/'+viewport.width+'-'+key+'-first.png',initial);
  if(viewport.width!==768){const thumbnail=await sharp(initial).resize({width:viewport.width===1440?900:390}).jpeg({quality:57}).toBuffer();console.log('V4_SHOT '+viewport.width+'-'+key+'-first '+thumbnail.toString('base64'))}
  if(key==='home'){for(const selector of selectors){const el=page.locator(selector);if(await el.count()){await el.scrollIntoViewIfNeeded();await page.waitForTimeout(150);let shot=await page.screenshot();await writeFile('test-results/v4-visual/'+viewport.width+'-'+selector.slice(1)+'.png',shot);if(viewport.width===1440){console.log('V4_SHOT '+viewport.width+'-'+selector.slice(1)+' '+(await sharp(shot).resize({width:900}).jpeg({quality:55}).toBuffer()).toString('base64'))}}}}
 }
 await page.close();}
 const page=await browser.newPage();await page.goto(base+'/media/image-audit.json');const records=JSON.parse(await page.locator('body').innerText());const cells=[];for(const [i,record] of records.entries()){const bytes=Buffer.from(await(await fetch(base+'/media/'+record.key+'.webp')).arrayBuffer());const thumb=await sharp(bytes).resize(220,144,{fit:'cover'}).png().toBuffer();cells.push({input:thumb,left:(i%4)*220,top:Math.floor(i/4)*144});}const sheet=await sharp({create:{width:880,height:Math.ceil(cells.length/4)*144,channels:3,background:'#ffffff'}}).composite(cells).jpeg({quality:70}).toBuffer();console.log('V4_PHOTOS '+records.map(x=>x.key).join(',')+' '+sheet.toString('base64'));await writeFile('test-results/v4-visual/photo-sheet.jpg',sheet);
 await browser.close();
}finally{server.kill('SIGTERM')}
