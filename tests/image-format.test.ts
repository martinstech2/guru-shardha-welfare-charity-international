import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
test('Sharp recognizes AVIF in a HEIF container with AV1 compression',async()=>{
 const bytes=await sharp({create:{width:80,height:80,channels:3,background:'#6cb355'}}).avif().toBuffer();
 const meta=await sharp(bytes).metadata();
 assert.ok(meta.width&&meta.height);
 assert.ok(meta.format==='avif'||(meta.format==='heif'&&meta.compression==='av1'));
 const result=await sharp(bytes).webp().toBuffer();
 assert.equal((await sharp(result).metadata()).format,'webp');
});
