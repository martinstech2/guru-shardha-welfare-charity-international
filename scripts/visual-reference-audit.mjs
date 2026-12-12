import {chromium} from '@playwright/test';
import sharp from 'sharp';
import {mkdir,writeFile} from 'node:fs/promises';
await mkdir('test-results/reference-audit',{recursive:true});
const browser=await chromium.launch({headless:true});
for(const [key,url] of Object.entries({reference:'https://www.solutionalliance.ca/',organization:'https://gurushardhawelfarecharity.com/',production:'https://guru-shardha-welfare-charity-intern.vercel.app/'})){
 const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});
 try{const r=await page.goto(url,{waitUntil:'domcontentloaded',timeout:35000});await page.waitForTimeout(2000);await page.evaluate(async()=>{await document.fonts.ready});console.log('AUDIT_STATUS',key,r?.status(),await page.title(),page.url());
 for(const y of [0,720,1450,2300,3200,4200,100000]){await page.evaluate(y=>window.scrollTo(0,y),y);await page.waitForTimeout(400);const shot=await page.screenshot({animations:'disabled'});await writeFile('test-results/reference-audit/'+key+'-'+y+'.png',shot);const small=await sharp(shot).resize({width:800}).jpeg({quality:55}).toBuffer();console.log('AUDIT_SHOT '+key+'-'+y+' '+small.toString('base64'))}
 }catch(e){console.log('AUDIT_ERROR',key,String(e))}finally{await page.close()}
}
await browser.close();