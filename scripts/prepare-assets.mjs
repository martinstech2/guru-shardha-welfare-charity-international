import sharp from 'sharp';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const manifest=JSON.parse(await readFile('content/photography.json','utf8'));
const original='https://gurushardhawelfarecharity.com/wp-content/uploads/2026/01/cropped-Guru_shardha_logo__1_-removebg-preview.png';
const logoSources=[original,'https://guru-shardha-welfare-charity-intern.vercel.app/media/official-logo.png','https://i0.wp.com/gurushardhawelfarecharity.com/wp-content/uploads/2026/01/cropped-Guru_shardha_logo__1_-removebg-preview.png','https://guru-shardha-welfare-charity-intern.vercel.app/_next/image?url='+encodeURIComponent(original)+'&w=384&q=85'];
await mkdir('public/media',{recursive:true});
async function imageBytes(url){
 let last;for(let attempt=0;attempt<3;attempt++){try{
 const response=await fetch(url,{signal:AbortSignal.timeout(24000),headers:{'User-Agent':'Mozilla/5.0 (compatible; GuruShardhaAssetBuild/1.0)','Accept':'image/avif,image/webp,image/png,image/jpeg,*/*'}});
 if(!response.ok)throw new Error('HTTP '+response.status);
 const bytes=Buffer.from(await response.arrayBuffer());
 if(bytes.length<1000||bytes.length>20000000)throw new Error('Unexpected size '+bytes.length);
 const meta=await sharp(bytes).metadata();const supported=['png','webp','jpeg','avif','gif','tiff'].includes(meta.format)||(meta.format==='heif'&&meta.compression==='av1');if(!meta.width||!meta.height||!supported)throw new Error('Unsupported image decoder '+String(meta.format)+' compression '+String(meta.compression)+' dimensions '+meta.width+'x'+meta.height);
 return {bytes,meta};
 }catch(e){last=e;await new Promise(r=>setTimeout(r,350*(attempt+1)))}}throw new Error(url+' '+last);
}
async function photoBytes(photo){
 const original=new URL(photo.url);
 const jpeg=new URL(original);jpeg.searchParams.delete('auto');jpeg.searchParams.set('fm','jpg');
 try{return await imageBytes(original.href)}catch(e){console.warn('Retrying photo as JPEG',photo.id,String(e));return await imageBytes(jpeg.href)}
}
let logo;for(const src of logoSources){try{logo=await imageBytes(src);console.log('OFFICIAL_LOGO_SOURCE',src,logo.meta.width,logo.meta.height);break}catch(e){console.warn('Logo source unavailable',String(e))}}
if(!logo)throw new Error('Official logo could not be obtained; refusing to invent a brand palette.');
const logoPath='public/media/official-logo.png';
await sharp(logo.bytes).rotate().resize({width:500,height:500,fit:'inside',withoutEnlargement:true}).png().toFile(logoPath);
const {data,info}=await sharp(logo.bytes).rotate().ensureAlpha().resize({width:220,height:220,fit:'inside'}).raw().toBuffer({resolveWithObject:true});
const bins=new Map();
for(let i=0;i<data.length;i+=info.channels){const [r,g,b,a]=[data[i],data[i+1],data[i+2],data[i+3]];if(a<180)continue;const high=Math.max(r,g,b),low=Math.min(r,g,b),delta=high-low;if(delta<30||high<40||low>231)continue;const key=[r,g,b].map(x=>Math.floor(x/24)).join(',');const bin=bins.get(key)||{n:0,r:0,g:0,b:0};bin.n++;bin.r+=r;bin.g+=g;bin.b+=b;bins.set(key,bin)}
const swatches=[...bins.values()].sort((a,b)=>b.n-a.n).map(x=>({rgb:[x.r,x.g,x.b].map(v=>Math.round(v/x.n)),n:x.n}));
if(!swatches.length)throw new Error('Official logo has no extractable chromatic pixels. Inspect source artwork before continuing.');
const dominant=swatches[0].rgb;
function hue([r,g,b]){const h=Math.max(r,g,b),l=Math.min(r,g,b),d=h-l;if(!d)return 0;return ((h===r?(g-b)/d:h===g?(b-r)/d+2:(r-g)/d+4)*60+360)%360}
const diff=(a,b)=>Math.min(Math.abs(hue(a)-hue(b)),360-Math.abs(hue(a)-hue(b)));
const secondary=swatches.find(x=>x.n>swatches[0].n*.045&&diff(x.rgb,dominant)>32)?.rgb||dominant;
const hex=rgb=>'#'+rgb.map(x=>Math.max(0,Math.min(255,Math.round(x))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>a.map((v,i)=>v*(1-t)+b[i]*t);
const lum=rgb=>rgb.map(v=>{v=v/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
function darkForWhite(rgb){let v=rgb;while(contrast(v,[255,255,255])<5.25)v=mix(v,[0,0,0],.09);return v;}
const primary=darkForWhite(dominant),deep=mix(primary,[12,15,18],.72),accent=secondary,accentDark=darkForWhite(secondary),paper=mix([255,255,255],dominant,.055),soft=mix([255,255,255],dominant,.12),line=mix([255,255,255],dominant,.24);
const colors={logoDominant:hex(dominant),logoSecondary:hex(secondary),primary:hex(primary),deep:hex(deep),accent:hex(accent),accentDark:hex(accentDark),paper:hex(paper),soft:hex(soft),line:hex(line)};
console.log('BRAND_PALETTE',JSON.stringify(colors));
console.log('LOGO_PRIMARY_CONTRAST',contrast(primary,[255,255,255]).toFixed(2));
await writeFile('app/brand.generated.css',':root{--logo-dominant:'+colors.logoDominant+';--brand:'+colors.primary+';--brand-deep:'+colors.deep+';--accent:'+colors.accent+';--accent-dark:'+colors.accentDark+';--paper:'+colors.paper+';--soft:'+colors.soft+';--line:'+colors.line+';}\n');
await writeFile('public/media/brand-palette.json',JSON.stringify(colors,null,2));
const entries=Object.entries(manifest);if(new Set(entries.map(([,p])=>p.id)).size!==entries.length)throw Error('Duplicate photography IDs');
const audit=[];
for(let i=0;i<entries.length;i+=5){await Promise.all(entries.slice(i,i+5).map(async ([key,p])=>{const {bytes,meta}=await photoBytes(p);if(meta.width<700||meta.height<450)throw new Error('Photo too small '+key+' '+meta.width+'x'+meta.height);const out=await sharp(bytes).rotate().resize({width:key==='hero'?2100:1440,height:key==='hero'?1600:1440,fit:'inside',withoutEnlargement:true}).webp({quality:82}).toBuffer();await writeFile('public/media/'+key+'.webp',out);const final=await sharp(out).metadata();const record={key,id:p.id,width:final.width,height:final.height,bytes:out.length,sha256:createHash('sha256').update(out).digest('hex'),source:p.source};audit.push(record);console.log('PHOTO_OK',key,p.id,final.width+'x'+final.height,out.length);}));}
if(new Set(audit.map(a=>a.sha256)).size!==audit.length)throw Error('Duplicate photo bytes');
await writeFile('public/media/image-audit.json',JSON.stringify(audit.sort((a,b)=>a.key.localeCompare(b.key)),null,2));
console.log('ASSET_AUDIT_PASS',audit.length+' unique photos, official logo and contrast-checked palette');
