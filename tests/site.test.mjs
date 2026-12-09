import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import {fileURLToPath} from 'node:url';
const root=new URL('../public/',import.meta.url);
function files(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const all=files(fileURLToPath(root)),html=all.filter(f=>f.endsWith('.html'));
test('every local navigation and download target resolves, with the user-supplied logo reserved',()=>{
 const missing=[];for(const file of html){const text=fs.readFileSync(file,'utf8');for(const m of text.matchAll(/(?:href|src)="(\/[^"]*)"/g)){const target=decodeURIComponent(m[1].split(/[?#]/)[0]);if(target==='/images/tvx_logo.png'||target==='/images/terravexor_t_icon.png')continue;if(!fs.existsSync(new URL('.'+target,root)))missing.push(path.basename(file)+': '+target);}}
 assert.deepEqual(missing,[]);assert(html.length>=30);
});
test('static forms include processing identity, honeypot, consent and an existing success page',()=>{
 for(const [file,name] of [['contact.html','terravexor-contact'],['support.html','terravexor-support']]){const s=fs.readFileSync(new URL(file,root),'utf8');assert(s.includes('data-netlify="true"'));assert(s.includes('name="form-name" value="'+name+'"'));assert(s.includes('netlify-honeypot="company-fax"'));assert(s.includes('name="consent"'));assert(s.includes('action="/thank-you"'));}
});
test('all downloads are real and the network utility contains no configuration-changing commands',()=>{
 const utility=fs.readFileSync(new URL('downloads/network-information.cmd',root),'utf8');assert(utility.includes('ipconfig /all'));assert(!/netsh|reg add|powershell|curl|invoke-webrequest|ipconfig \/(?:release|renew|flushdns)/i.test(utility));
 assert(fs.readFileSync(new URL('downloads/station-s400.rtf',root),'utf8').startsWith('{\\rtf1'));
});
test('public portal has no password field or connection to internal authentication',()=>{
 const s=fs.readFileSync(new URL('employee-portal.html',root),'utf8');assert(!/type="password"|ldap:\/\/|rdp:\/\//i.test(s));assert(s.includes('cannot access private systems'));assert(s.includes('id="portal-demo"'));
});
test('fictional-company disclosure appears on About Us without repeated site banners',()=>{
 for(const file of html){const text=fs.readFileSync(file,'utf8');assert(!text.includes('class="demo-bar"'));if(path.basename(file)==='about.html')assert(text.includes('is a fictional enterprise technology company'));else assert(!/fictional/i.test(text));}
});
test('search catalog includes product and knowledge-base pages and is valid as an ES3-style script',()=>{
 const context={};vm.runInNewContext(fs.readFileSync(new URL('search-index.js',root),'utf8'),context);assert.equal(context.TVX_PRODUCTS.length,6);assert(context.TVX_SEARCH_INDEX.some(p=>p.file==='kb/domain-sign-in.html'));assert(context.TVX_SEARCH_INDEX.some(p=>p.file==='products/server-r200.html'));
 const script=fs.readFileSync(new URL('site.js',root),'utf8');assert(!/\b(?:let|const)\s|=>|\bfetch\(|querySelector|\.forEach\(/.test(script));new vm.Script(script);
});
