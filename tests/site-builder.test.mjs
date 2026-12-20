import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {isPagePath,swapPage,swapNav,addToSitemap} from '../netlify/site-builder-swap.mjs';

const about=fs.readFileSync(new URL('../dist/about/index.html',import.meta.url),'utf8');
const shell=fs.readFileSync(new URL('../dist/404.html',import.meta.url),'utf8');

test('only page addresses outside protected routes are handled',()=>{
 for(const p of ['/','/about/','/schools/','/products/endpoint/'])assert.ok(isPagePath(p),p);
 for(const p of ['/sign-in/','/plans/','/privacy/','/contact/','/support/','/api/x/','/images/a.png','/about','/a/../b/','/thank-you/','/editor/home.json'])assert.ok(!isPagePath(p),p);
});
test('a published page replaces only the main content, keeps the header and footer',()=>{
 const out=swapPage(about,{main:'<section class="tvx-x"><h1>New</h1></section>',css:'.x1{color:red}</style><script>',title:'Company & team',description:'About "us"'},'/about/');
 assert.match(out,/<main id="main"><section class="tvx-x"><h1>New<\/h1><\/section><\/main>/);
 assert.ok(!out.includes('data-copy'),'old content removed');
 assert.ok(out.includes('<header class="site-header">')&&out.includes('<footer'));
 assert.ok(out.includes('<title>Company &amp; team | Terravexor Technologies</title>'));
 assert.ok(out.includes('content="About &quot;us&quot;"'));
 assert.ok(!/<script>/.test(out.split('<style data-tvx-builder>')[1].split('</style>')[0]),'style cannot break out');
});
test('a new page uses the 404 shell with its own address',()=>{
 const out=swapPage(shell,{main:'<p>Hi</p>',css:'',title:'Schools',custom:true,noindex:true},'/schools/');
 assert.ok(out.includes('<link rel="canonical" href="https://terravexor.com/schools/">'));
 assert.ok(out.includes('<meta name="robots" content="noindex">'));
 assert.ok(out.includes('<main id="main"><p>Hi</p></main>'));
});
test('navigation links are reordered, escaped and limited to site addresses',()=>{
 const out=swapNav(about,[{label:'Schools',href:'/schools/'},{label:'Company',href:'/about/'},{label:'<b>x',href:'javascript:alert(1)'}],'/about/');
 assert.ok(out.includes('</div></div><a href="/schools/">Schools</a><a class="current" href="/about/">Company</a><a href="/sign-in/">Sign in</a>'));
 assert.ok(!out.includes('javascript:'));
 assert.equal(swapNav(about,null,'/about/'),about);
});
test('published new pages are added to the sitemap once',()=>{
 const xml='<urlset><url><loc>https://terravexor.com/about/</loc></url></urlset>';
 const out=addToSitemap(xml,[{path:'/schools/',updated:'2026-12-19T10:00:00Z'},{path:'/about/'},{path:'/sign-in/'}]);
 assert.equal(out,'<urlset><url><loc>https://terravexor.com/about/</loc></url><url><loc>https://terravexor.com/schools/</loc><lastmod>2026-12-19</lastmod></url></urlset>');
});
