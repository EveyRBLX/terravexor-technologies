import fs from 'node:fs';import zlib from 'node:zlib';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
function crc(b){let c=0xffffffff;for(const n of b){c^=n;for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;}
function chunk(type,b){const t=Buffer.from(type),len=Buffer.alloc(4),check=Buffer.alloc(4);len.writeUInt32BE(b.length);check.writeUInt32BE(crc(Buffer.concat([t,b])));return Buffer.concat([len,t,b,check]);}
function png(width,height,pixel){const raw=Buffer.alloc(height*(1+width*3));let p=0;for(let y=0;y<height;y++){raw[p++]=0;for(let x=0;x<width;x++){const c=pixel(x,y);for(let j=0;j<3;j++)raw[p++]=c[j];}}const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(width);ihdr.writeUInt32BE(height,4);ihdr[8]=8;ihdr[9]=2;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);}
const gradients=[['body-gradient',300,[248,250,251],[229,232,235]],['nav-gradient',37,[68,109,142],[19,61,93]],['button-gradient',34,[78,139,180],[24,81,121]],['silver-gradient',37,[250,251,252],[213,223,231]],['hero-gradient',270,[241,248,251],[207,226,239]],['feature-gradient',190,[255,255,255],[238,243,247]],['equipment-gradient',110,[180,192,201],[61,78,91]]];
for(const [name,h,a,b] of gradients){fs.writeFileSync(path.join(root,'public/images',name+'.png'),png(1,h,(x,y)=>a.map((v,i)=>Math.round(v+(b[i]-v)*y/(h-1)))));}
fs.writeFileSync(path.join(root,'public/images/bullet.png'),png(4,6,(x,y)=>x<=Math.min(y,5-y)?[91,139,172]:[255,255,255]));
console.log('Created period-style PNG gradient strips and navigation bullet.');
