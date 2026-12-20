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
   if(['/images/tvx_logo.png','/images/terravexor_t_icon.png','/images/terravexor_t_icon_white.png','/images/terravexor_favicon.png'].includes(target))continue;
   if(!fs.existsSync(path.join(root,target)))missing.push(path.relative(root,file)+': '+target);
  }
 }
 assert.deepEqual(missing,[]);assert.equal(html.length,24);
});
test('Control Center, Endpoint and roadmap pages state the correct availability',()=>{
 for(const slug of ['control-center','endpoint'])assert.match(read('products/'+slug), /class="status"><i><\/i> Early access/);
 assert.match(read('products/endpoint'), /terravexor-endpoint-releases\/releases\/latest/);
 for(const slug of ['identity','service-desk','connect']){
  assert.match(read('products/'+slug), /class="status"><i><\/i> Planned/);
 }
 assert.doesNotMatch(read('products'), /In development/);
});
test('every page shares the published device image',()=>{
 const image='images/terravexor-devices.png';
 const png=fs.readFileSync(path.join(root,image));
 assert.deepEqual(fs.readFileSync(path.join(root,'og-image.png')),png);
 assert.equal(png.toString('hex',0,8),'89504e470d0a1a0a');
 for(const file of html){
  const body=fs.readFileSync(file,'utf8');
  for(const field of ['title','description','image','url'])assert(body.includes('property="og:'+field+'"'),file);
  const url='https://terravexor.com/'+image;
  assert(body.includes('property="og:image" content="'+url+'"'),file);
  assert(body.includes('name="twitter:image" content="'+url+'"'),file);
  assert(body.includes('property="og:image:width" content="'+png.readUInt32BE(16)+'"'),file);
  assert(body.includes('property="og:image:height" content="'+png.readUInt32BE(20)+'"'),file);
  assert(body.includes('name="twitter:card" content="summary_large_image"'),file);
 }
});
test('early access pages use the expected pricing, evaluation copy and hero',()=>{
 const home=read('');
 assert.match(home, /class="hero-copy"/);
 assert(home.includes('<figure class="product-window"'));
 assert(!home.split('<body>')[1].includes('/images/terravexor-devices.png'));
 assert.deepEqual(fs.readFileSync(path.join(root,'images/terravexor-devices.png')),
  fs.readFileSync(path.join(root,'../public/images/terravexor-devices.png')));
 assert.doesNotMatch(home, /class="hero-copy reveal"|portfolio-visual/);
 assert(read('plans').includes('or $7 per device / month billed annually ($84 upfront, save 22%)'));
 assert.doesNotMatch(read('evaluate'), /Supabase|PostgreSQL|Internal pilot/);
 assert.match(read('evaluate'), /delegated read permissions for Microsoft Graph/);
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

test('publish the original root favicon and retain the larger PNG',()=>{
 const ico=fs.readFileSync(path.join(root,'favicon.ico'));
 assert.deepEqual(ico,fs.readFileSync(new URL('../public/favicon.ico',import.meta.url)));
 assert.equal(ico.readUInt16LE(2),1);
 const home=read('');
 assert.ok(home.includes('sizes="32x32" href="/favicon.ico"'));
 assert.ok(home.includes('sizes="64x64" href="/images/terravexor_favicon.png"'));
});

test('editor uses only the allowlisted marketing pages',()=>{
 const keys=fs.readdirSync(path.join(root,'editor'));
 assert.equal(keys.length,9);
 assert(!keys.includes('plans.json'));
 const preview=JSON.parse(fs.readFileSync(path.join(root,'editor','home.json'),'utf8'));
 assert.match(preview.body,/data-copy="img-hero"/);
 assert.match(preview.body,/data-copy="h1-/);
 assert(read('').includes('/site-copy.js'));
 assert(!read('plans').includes('/site-copy.js'));
});

test('button and small label edits preserve links and arrows',()=>{
 const home=read('');
 assert.match(home,/<a class="button" href="\/plans\/"><span data-copy="btn-[^"]+">[^<]+<\/span><svg/);
 assert.match(home,/class="hero-badge"><i><\/i><span data-copy="note-/);
 assert.match(home,/class="availability"><svg.*?<\/svg><span data-copy="note-/);
});

test('sample data and paid evaluation have separate paths',()=>{
 const tour=read('demo');
 assert.match(tour,/simulated users and devices/);
 assert.match(tour,/demo\.terravexor\.com\/workspaces\/devices/);
 assert.match(tour,/Renewal is on by default/);
 assert.match(read('plans'),/billing\?intent=evaluation/);
 assert.match(read('plans'),/billing\?intent=buy/);
 assert.match(read('resources'),/terravexor-endpoint-releases\/releases\/latest/);
 assert.doesNotMatch(read('resources'),/no released Terravexor|four products on our roadmap/);
 assert.match(read('guides'),/Enroll and approve/);
 assert.match(read('security'),/delegated Microsoft Graph/);
 assert.match(read('security'),/install apps/);
 assert.match(read('careers'),/Apply now/);
 assert.match(read('contact'),/name="organization"/);
 assert.match(read('contact'),/name="devices"/);
 assert.doesNotMatch(read('support'),/name="devices"/);
});
test('each editor ID is unique per page',()=>{
 for(const f of fs.readdirSync(path.join(root,'editor'))){
  const {body}=JSON.parse(fs.readFileSync(path.join(root,'editor',f),'utf8'));
  const ids=[...body.matchAll(/data-copy="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length,f);
 }
});
