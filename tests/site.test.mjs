import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../dist/',import.meta.url));
const files=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name)):[path.join(dir,e.name)]);
const html=files(root).filter(f=>f.endsWith('.html'));
const read=route=>fs.readFileSync(path.join(root,route,'index.html'),'utf8');
test('all public navigation targets resolve',()=>{
 const missing=[];
 for(const file of html){
  const body=fs.readFileSync(file,'utf8');
  for(const m of body.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
   const target=decodeURIComponent(m[1].split(/[?#]/)[0]);
   if(['/images/tvx_logo.png','/images/terravexor_t_icon.png','/images/terravexor_t_icon_white.png'].includes(target))continue;
   if(!fs.existsSync(path.join(root,target)))missing.push(path.relative(root,file)+': '+target);
  }
 }
 assert.deepEqual(missing,[]);assert.equal(html.length,21);
});
test('all five unreleased product pages state development status',()=>{
 for(const slug of ['control-center','endpoint','identity','service-desk','connect']){
  const body=read('products/'+slug);assert(body.includes('In development'));
  assert(body.includes('not currently available for production deployment'));
 }
});
test('contact and support forms retain Netlify processing, consent and success routing',()=>{
 for(const name of ['contact','support']){
  const body=read(name);assert(body.includes('data-netlify="true"'));
  assert(body.includes('name="form-name" value="terravexor-'+name+'"'));
  assert(body.includes('netlify-honeypot="company-fax"'));
  assert(body.includes('name="consent"'));assert(body.includes('action="/thank-you/"'));
 }
 assert(fs.existsSync(path.join(root,'thank-you/index.html')));
});
test('public employee access uses official services without collecting credentials',()=>{
 const body=read('employee-portal');
 assert(!/type="password"|ldap:\/\/|rdp:\/\//i.test(body));
 for(const host of ['m365.cloud.microsoft','myapps.microsoft.com','portal.manage.microsoft.com'])assert(body.includes(host));
});
test('published pages have no fictional history or obsolete hardware claims',()=>{
 for(const file of html){const body=fs.readFileSync(file,'utf8');assert(!/fictional|Station S400|Server R200|2008.2010|\uFFFD/.test(body),file);}
 assert(!fs.existsSync(path.join(root,'downloads')));assert(!fs.existsSync(path.join(root,'news')));
});
