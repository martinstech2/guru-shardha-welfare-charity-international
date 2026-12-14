import assert from 'node:assert/strict';
const base=new URL(process.env.BASE_URL||'http://localhost:3000');
const paths=['/','/about-us','/blogs','/partners','/contact-us','/privacy-policy'];
for(const path of paths){const r=await fetch(new URL(path,base),{signal:AbortSignal.timeout(15000)});assert.equal(r.status,200,path+' HTTP status');const body=await r.text();assert.match(body,/<h1(?:\s[^>]*)?>/i,path+' H1');assert.match(body,/<title>/i,path+' title');assert.match(body,/<link[^>]+rel="canonical"/i,path+' canonical');assert.match(body,/<meta[^>]+name="description"/i,path+' meta description');assert.doesNotMatch(body,/Lorem ipsum|St\. John.s|SCO 29|3016 5 Ave|1835 Albert St/i,path+' restricted content');console.log('PASS',path)}
const missing=await fetch(new URL('/missing-page-for-smoke-test',base));assert.equal(missing.status,404);console.log('PASS custom 404');
const sitemap=await fetch(new URL('/sitemap.xml',base));assert.equal(sitemap.status,200);const xml=await sitemap.text();for(const p of paths)assert.ok(xml.includes(new URL(p,base).pathname));console.log('PASS sitemap');
const robots=await fetch(new URL('/robots.txt',base));assert.equal(robots.status,200);assert.match(await robots.text(),/Sitemap:/i);console.log('PASS robots');
if(process.env.EXPECT_FORM_DISABLED==='1'){const r=await fetch(new URL('/api/contact',base),{method:'POST',headers:{Origin:base.origin,'Content-Type':'application/json'},body:'{}'});assert.equal(r.status,503);assert.equal((await r.json()).ok,false);console.log('PASS unconfigured contact rejects delivery')}
