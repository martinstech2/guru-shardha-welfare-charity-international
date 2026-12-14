import {chromium} from '@playwright/test';
import sharp from 'sharp';
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:1440,height:900}});
try{
 for(const path of ['/','/gallery/','/about-us/','/blogs/']){
  try{const r=await page.goto('https://gurushardhawelfarecharity.com'+path,{waitUntil:'domcontentloaded',timeout:35000});await page.waitForTimeout(1500);console.log('VENTURE_SOURCE',path,r?.status());const result=await page.evaluate(()=>{
    const links=[...document.querySelectorAll('a[href]')].map(a=>a.href).filter(x=>/https?:\/\/(www\.)?(facebook\.com|instagram\.com|x\.com|twitter\.com|linkedin\.com|youtube\.com)\//.test(x));
    const imgs=[...document.querySelectorAll('img')].map(x=>({src:x.currentSrc||x.src,alt:x.alt,w:x.naturalWidth,h:x.naturalHeight})).filter(x=>x.w>=450&&x.h>=280);
    const backgrounds=[...document.querySelectorAll('main *, body > *')].flatMap(x=>{const b=getComputedStyle(x).backgroundImage;const rect=x.getBoundingClientRect();return rect.width>350&&rect.height>200?[...b.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map(m=>({src:m[1],w:rect.width,h:rect.height,alt:'Background image'})):[]});
    return {links:[...new Set(links)],images:[...imgs,...backgrounds].filter((x,i,a)=>a.findIndex(y=>y.src===x.src)===i).slice(0,22)}
  });console.log('VENTURE_LINKS',JSON.stringify(result.links));const good=[];
  for(const x of result.images){try{const u=new URL(x.src);if(!['gurushardhawelfarecharity.com','i0.wp.com','i1.wp.com','i2.wp.com'].includes(u.hostname))continue;const r=await fetch(u,{signal:AbortSignal.timeout(12000)});if(!r.ok)continue;const b=Buffer.from(await r.arrayBuffer());const m=await sharp(b).metadata();if(m.width<400||m.height<250)continue;good.push({...x,width:m.width,height:m.height,thumb:await sharp(b).resize(210,125,{fit:'cover'}).jpeg({quality:70}).toBuffer()})}catch{}}
  if(good.length){const cells=good.map((x,i)=>({input:x.thumb,left:i%4*210,top:Math.floor(i/4)*125}));const sheet=await sharp({create:{width:840,height:Math.ceil(cells.length/4)*125,channels:3,background:'#fff'}}).composite(cells).jpeg({quality:65}).toBuffer();console.log('VENTURE_MEDIA '+path+' '+JSON.stringify(good.map(({thumb,...x})=>x)));console.log('VENTURE_SHEET '+path+' '+sheet.toString('base64'))}
  }catch(e){console.log('VENTURE_AUDIT_ERROR',path,String(e))}
 }
}finally{await browser.close()}
