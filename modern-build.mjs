import {privacyBody,termsBody,supportDetails} from './legal-pages.mjs';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url)),out=path.join(root,'dist');
if(path.dirname(out)!==root||path.basename(out)!=='dist')throw Error('Invalid output path');
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});fs.mkdirSync(path.join(out,'images'));
for(const file of ['tvx_logo.png','terravexor_t_icon.png','tvx_logo_white.png','terravexor_t_icon_white.png','terravexor_favicon.png']){const source=path.join(root,'public/images',file);if(fs.existsSync(source))fs.copyFileSync(source,path.join(out,'images',file));}
// Keep the conventional crawler URL alongside the larger browser icon.
fs.copyFileSync(path.join(root,'public/favicon.ico'),path.join(out,'favicon.ico'));
const devicesPath='images/terravexor-devices.png';
for(const file of ['images/control-center-screenshot.png','images/microsoft_intune.png','images/microsoft_intune_white.png']){
 const source=path.join(root,'public',file);
 if(fs.existsSync(source))fs.copyFileSync(source,path.join(out,file));
}
fs.copyFileSync(path.join(root,'public',devicesPath),path.join(out,devicesPath));
// Keep the original preview URL available for previously shared pages.
fs.copyFileSync(path.join(out,devicesPath),path.join(out,'og-image.png'));
fs.mkdirSync(path.join(out,'media'),{recursive:true});
fs.copyFileSync(path.join(root,'public/media/terravexor-branded.jpg'),path.join(out,'media/terravexor-branded.jpg'));
// Reassemble the original H.264 file from its repository-sized parts.
const film=Buffer.concat(['00','01','02'].map(n=>fs.readFileSync(path.join(root,'film/clip.'+n))));
if(createHash('sha256').update(film).digest('hex')!=='9c085859f6a7be416a9d0b5f3482270f5709018b9cb2f1e1b8903f706f4d90c1')throw Error('Unexpected video content');
fs.writeFileSync(path.join(out,'media/terravexor-branded.mp4'),film);
for(const file of ['modern.css','modern.js'])fs.copyFileSync(path.join(root,'public',file),path.join(out,file));
const escape=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const icons={grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',endpoint:'M4 4h16v12H4z M8 21h8 M12 16v5',identity:'M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6z M9 11l2 2 4-4',service:'M4 5h16v11H9l-5 4z M8 9h8 M8 12h5',connect:'M8 5H4v14h4 M16 5h4v14h-4 M8 12h8 M11 9l-3 3 3 3 M13 9l3 3-3 3',arrow:'M5 12h14 M13 6l6 6-6 6',check:'M5 12l4 4L19 6',layers:'M12 3L2 8l10 5 10-5-10-5z M2 12l10 5 10-5 M2 16l10 5 10-5',code:'M8 7l-5 5 5 5 M16 7l5 5-5 5 M14 3l-4 18',external:'M14 3h7v7 M21 3L10 14 M10 3H3v18h18v-7',menu:'M3 6h18 M3 12h18 M3 18h18',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',users:'M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M22 20v-2a4 4 0 0 0-3-3.9 M16 4.1a4 4 0 0 1 0 7.8',lock:'M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4',plug:'M9 2v6 M15 2v6 M6 8h12v4a6 6 0 0 1-12 0z M12 18v4'};
const icon=(name,cls='')=>'<svg class="icon '+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(icons[name]||icons.grid)+'"/></svg>';
const products=[
 {slug:'control-center',demo:'https://demo.terravexor.com/workspaces',short:'Control Center',name:'Terravexor Control Center',category:'IT operations',icon:'grid',color:'blue',headline:'A clearer view of your IT environment.',description:'Check device inventory, manage workspace users and review policies. The Intune preview is read-only. Windows Endpoint supports direct management.',focus:['Review device status and last check-in times','Invite teammates and assign workspace roles','Manage approved Windows PCs with Endpoint'],workflow:['Sign in and choose a workspace.','Open Devices to check inventory and find the PC you need.','Review assigned apps and policies before acting on a device.']},
 {slug:'endpoint',demo:'https://demo.terravexor.com/endpoint',short:'Endpoint',name:'Terravexor Endpoint',category:'Device management',icon:'endpoint',color:'cyan',headline:'Manage Windows PCs directly from Control Center.',description:'A Windows app and service that keeps your PCs inventoried, secured with your policies and up to date, now in early access.',focus:['Hardware, Windows, storage and app inventory for every PC','Windows, Defender, BitLocker, Edge and Chrome policies, grouped into collections','Apps installed from collections, plus restart, shut down, lock and message actions','Signed automatic updates and administrator approval for enrollment'],workflow:['Install Terravexor Endpoint on a Windows PC and sign in, or use a one-time enrollment code.','An administrator approves the PC in Control Center and assigns it to collections.','Endpoint applies the policies and apps, reports back and keeps itself up to date.'],download:'https://github.com/EveyRBLX/terravexor-endpoint-releases/releases/latest',downloadNote:'Windows 10 and 11, 64-bit. Some policies need Windows Enterprise or Education.'},
 {slug:'identity',short:'Identity',name:'Terravexor Identity',category:'Identity & access',icon:'identity',color:'violet',headline:'Put identity at the center of administration.',description:'Identity visibility and access workflows for IT teams.',focus:['Identity and access visibility','Clear administrative workflows','Security-conscious access management experiences'],workflow:['Understand the identity involved in a request.','Review relevant access context before making changes.','Keep the administrative process clear and accountable.']},
 {slug:'service-desk',short:'Service Desk',name:'Terravexor Service Desk',category:'IT support',icon:'service',color:'teal',headline:'Give every support request a clearer path.',description:'IT support and ticketing with organized requests, clear ownership and useful context.',focus:['Structured support requests','Ticket organization and ownership','Clear communication around support work'],workflow:['Capture the issue with the context an IT team needs.','Organize the work and identify the next step.','Keep the request and its resolution connected.']},
 {slug:'connect',short:'Connect',name:'Terravexor Connect',category:'Remote support',icon:'connect',color:'orange',headline:'Bring people and technical help closer.',description:'Remote technical support with clear session context and deliberate administrative control.',focus:['Remote technical assistance workflows','Clear session context and user awareness','A practical experience for support teams'],workflow:['Understand the support request before starting a session.','Make the purpose and scope of assistance clear.','Keep people informed throughout the support process.']}
];
const button=(url,label,secondary=false)=>'<a class="button'+(secondary?' secondary':'')+'" href="'+url+'">'+label+icon('arrow')+'</a>';
const isEarlyAccess=p=>['control-center','endpoint'].includes(p.slug);
const status=p=>'<span class="status"><i></i> '+(isEarlyAccess(p)?'Early access':'Planned')+'</span>';
const link=(url,label)=>'<a class="text-link" href="'+url+'">'+label+icon('arrow')+'</a>';
const productCard=p=>{
 const available=isEarlyAccess(p);
 return '<article class="product-card reveal'+(available?' featured-product':'')+'"><span class="product-icon '+p.color+'">'+icon(p.icon)+'</span><span class="card-category">'+p.category+'</span><h3><a href="/products/'+p.slug+'/">'+p.name+'</a></h3><p>'+p.description+'</p><div class="card-bottom">'+status(p)+link(available?'/plans/':'/contact/',available?'View plans':'Ask about availability')+'</div></article>';
};
const portfolioCards=()=>'<div class="featured-grid">'+products.filter(isEarlyAccess).map(productCard).join('')+'</div><h2 class="roadmap-heading">On the roadmap</h2><div class="product-grid roadmap-grid">'+products.filter(p=>!isEarlyAccess(p)).map(productCard).join('')+'</div>';
const screenshotPath='images/control-center-screenshot.png';
const screenshot='<figure class="product-window" aria-label="Control Center screenshot"><div class="product-window-bar"><span aria-hidden="true"></span> Terravexor Control Center</div>'+
 (fs.existsSync(path.join(root,'public',screenshotPath))
  ?'<img src="/'+screenshotPath+'" alt="Terravexor Control Center console" fetchpriority="high">'
  :consolePreview())+'</figure>';
// Illustrative console built in HTML/CSS. Sample data only, labelled as such.
function consolePreview(){
 const rows=[['FIN-LT-0142','Windows 11 Enterprise','ok','Compliant','2 min ago'],['ENG-WS-0087','Windows 11 Pro','ok','Compliant','6 min ago'],['OPS-LT-0213','Windows 10 Enterprise','warn','Update required','1 hr ago'],['SLS-LT-0331','Windows 11 Enterprise','ok','Compliant','12 min ago'],['HR-LT-0056','macOS 14','ok','Compliant','24 min ago']];
 return '<div class="cp" aria-hidden="true"><div class="cp-rail">'+['Overview','Devices','Applications','Policies','Users'].map((n,i)=>'<span'+(i===1?' class="on"':'')+'>'+n+'</span>').join('')+'</div><div class="cp-main"><div class="cp-head"><b>Devices</b><span class="cp-chip">Synced from Microsoft Intune</span></div><div class="cp-stats"><div><small>Managed</small><b>248</b></div><div><small>Compliant</small><b>231</b></div><div><small>Needs attention</small><b class="warn">17</b></div></div><div class="cp-table"><div class="cp-row cp-th"><span>Device</span><span>Operating system</span><span>Compliance</span><span>Last sync</span></div>'+rows.map(r=>'<div class="cp-row"><span>'+r[0]+'</span><span>'+r[1]+'</span><span><i class="dot '+r[2]+'"></i>'+r[3]+'</span><span>'+r[4]+'</span></div>').join('')+'</div></div></div><p class="cp-caption">Illustration with sample data</p>';
}
const sitemap=[];
// Source copy and layout remain in Git. Only tagged content accepts approved overrides.
const pageKeys={'/':'home','/about/':'about','/products/':'products','/solutions/':'solutions','/resources/':'resources','/products/control-center/':'control-center','/products/endpoint/':'endpoint','/careers/':'careers','/evaluate/':'evaluate'};
fs.mkdirSync(path.join(out,'editor'));
const liveUrl='https://admin.terravexor.com/api/public-copy';
const published=process.env.CONTEXT==='production'?await fetch(liveUrl,{signal:AbortSignal.timeout(4500)}).then(r=>r.ok?r.json():{}).catch(()=>({})):{};
// Retain the Website editor field IDs used by saved drafts and published overrides.
const previousIds={
 "btn-81dbc076d81f2c":"btn-81cd22c871f4a0",
 "btn-3414e98eca0b70": "btn-34099862728550",
 "p-edc8846ae54db3": "p-1d8161a4ba7216",
 "btn-86a1816334d51e": "btn-372f8a0aaaac64",
 "btn-2b9f9c69aa2371": "btn-56fca4b91ef256",
 "p-2ba3344571b2fa": "p-7b449e1e645399",
 "p-a23f6b6ab6f471": "p-07085130ed4be9",
 "p-faea7f63b5e557": "p-a552f3bca73e30",
 "btn-5d140992d10b06": "btn-206d9876ef212a",
 "btn-149319a4ee0040": "btn-fb68c3c396d9f2",
 "btn-149319a4ee0040x": "btn-fb68c3c396d9f2x",
 "h2-120e7f7c7ee72d": "h2-7398bbb746ce63",
 "p-1771c7d197119c": "p-44f9e9e4b9f1f6",
 "btn-84749d22f31afa": "btn-c5dc24e17cc571",
 "btn-3ab0ab8ee06aad": "btn-56abc3d7fd3de9",
 "p-693849daecafad": "p-794faafe00c339",
 "p-ceecb74440e019": "p-bcadf85459d43b",
 "btn-f09a6856604975": "btn-ebf70580ea5908",
 "btn-f9955f76f4d19e": "btn-6b17802ae3deb0",
 "note-887a4175001376": "note-ec86045d1aa4d3",
 "btn-023ea411aa3973": "btn-406d1e8343352b",
 "h3-db55245cd897bd": "h3-1c7c828d1dc24f",
 "p-969b19d09ec811": "p-1447bc1d584fde",
 "h3-b4eb2ada38d7b9": "h3-2cb6c5442dd083",
 "p-bef3be58f7eccd": "p-ab9ef3715f84a4",
 "h3-c42a8c1e57f8aa": "h3-01f3a466430428",
 "p-6e3f4db23bbc03": "p-0820ca64ed017c",
 "h3-f27f74d3727faa": "h3-e009c71b7c6aef",
 "p-0e0c579467e06e": "p-9e1572b0266bae",
 "btn-5d140992d10b06x": "btn-206d9876ef212ax",
 "btn-149319a4ee0040xx": "btn-fb68c3c396d9f2xx",
 "p-f0e3c02a202645": "p-25aa9d7239ce7e",
 "p-9539ea7981bc27": "p-02689f163ac1d6",
 "h2-ba73d36a9ebf4d": "h2-17bf07daae5730",
 "p-6a949e61d6bce0": "p-27ffa021ab093e",
 "h2-abe8215968821d": "h2-b5a8133b2f3885",
 "p-e14659e3829ae4": "p-918bce29a26aaf",
 "h2-be7eb15e7be43f": "h2-8895d03677849c",
 "p-15d162a765ec88": "p-06d705b70fbb8c",
 "p-0618da68bb27ab": "p-b6bc1ba5e3e252",
 "h2-58232fc8307e7f": "h2-c11b9fa3a6259e",
 "p-58a3608482c8c5": "p-45aa645d3ecb69"
};
function editableBody(body,key){
 const ids=new Set();
 const identify=(tag,original)=>{
  let id=tag+'-'+createHash('sha256').update(original).digest('hex').slice(0,14);
  while(ids.has(id))id+='x';
  ids.add(id);return id;
 };
 const imagePattern=/<img\b[^>]*?src="\/images\/(?:control-center-screenshot|terravexor-devices)\.png"[^>]*>/gi;
 if(key==="home")body=body.replace('<figure class="product-window"','<img class="custom-hero" data-copy="img-hero" alt="Terravexor Control Center" hidden><figure class="product-window"');
 const core=body.replace(/<(h[1-3]|p)([^>]*)>([^<>]+)<\/\1>/gi,(all,tag,attrs,copy)=>{
  if(!copy.trim()||attrs.includes('eyebrow')||attrs.includes('status')||attrs.includes('price'))return all;
  return '<'+tag+attrs+' data-copy="'+identify(tag,all)+'">'+copy+'</'+tag+'>';
 }).replace(imagePattern,all=>all.replace('<img ','<img data-copy="'+identify('img',all)+'" '));
 // Keep original field IDs stable. Only replace label text, never link targets or icons.
 const label=(kind,all,copy)=>'<span data-copy="'+identify(kind,all)+'">'+copy+'</span>';
 const annotated=core.replace(/(<a\b[^>]*>)([^<>]+)(?=<svg\b|<\/a>)/gi,(all,open,copy)=>
  copy.trim()&&!open.includes('/media/')?open+label('btn',all,copy):all)
 .replace(/(<p class="(?:hero-badge|availability)">(?:<i><\/i>|<svg\b[^>]*>.*?<\/svg>)?|<p class="eyebrow">|<figcaption\b[^>]*>)([^<>]+)(?=<\/(?:p|figcaption)>)/gi,
  (all,open,copy)=>copy.trim()?open+label('note',all,copy):all);
 const marked=annotated.replace(/data-copy="([a-z0-9-]+)"/g,(attr,id)=>key==='home'&&id==='btn-86a1816334d51e'?attr:previousIds[id]?'data-copy="'+previousIds[id]+'"':attr);
 fs.writeFileSync(path.join(out,'editor',key+'.json'),JSON.stringify({body:marked}));
 const fields=published[key]||{};
 const withHero=key==='home'&&/^data:image\/(jpeg|png|webp);base64,[a-zA-Z0-9+/=]+$/.test(fields['img-hero'])?marked.replace('alt="Terravexor Control Center" hidden>', 'alt="Terravexor Control Center" src="'+fields['img-hero']+'">'):marked;
 return withHero.replace(/(<(?:h[1-3]|p|span)\b[^>]* data-copy="([^"]+)">)([^<>]+)/g,(all,open,id)=>typeof fields[id]==='string'?open+escape(fields[id]):all)
 .replace(/<img data-copy="([^"]+)"[^>]*>/g,(all,id)=>/^data:image\/(jpeg|png|webp);base64,[a-zA-Z0-9+/=]+$/.test(fields[id])?all.replace(/src="[^"]+"/,'src="'+fields[id]+'"'):all);
}
fs.copyFileSync(path.join(root,'public/site-copy.js'),path.join(out,'site-copy.js'));
function page(route,title,description,body,active=''){
 const editKey=pageKeys[route];
 if(editKey)body=editableBody(body,editKey)+'<script defer src="/site-copy.js" data-page="'+editKey+'"></script>';
 const canonical='https://terravexor.com'+route;
 const pageTitle=route==='/' ? escape(title) : escape(title)+' | Terravexor Technologies';
 const preview='https://terravexor.com/'+devicesPath;
 const sharing=[
  route==='/' ? '<script type="application/ld+json">'+JSON.stringify({
    '@context':'https://schema.org', '@type':'WebSite',
    name:'Terravexor Technologies', alternateName:'Terravexor', url:canonical
  })+'</script>' : '',
  '<meta property="og:type" content="website">',
  '<meta property="og:site_name" content="Terravexor Technologies">',
  '<meta property="og:title" content="'+pageTitle+'">',
  '<meta property="og:description" content="'+escape(description)+'">',
  '<meta property="og:url" content="'+canonical+'">',
  '<meta property="og:image" content="'+preview+'">',
  '<meta property="og:image:type" content="image/png">',
  '<meta property="og:image:width" content="2800">',
  '<meta property="og:image:height" content="1867">',
  '<meta property="og:image:alt" content="Terravexor homepage on a phone, desktop and laptop">',
  '<meta name="twitter:card" content="summary_large_image">',
  '<meta name="twitter:image" content="'+preview+'">'
 ].join('');
 const html='<!doctype html><html lang="en" id="top"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="'+escape(description)+'"><meta name="theme-color" content="#153a5b"><title>'+pageTitle+'</title><link rel="canonical" href="'+canonical+'">'+sharing+'<link rel="icon" type="image/x-icon" sizes="32x32" href="/favicon.ico"><link rel="icon" type="image/png" sizes="64x64" href="/images/terravexor_favicon.png"><link rel="stylesheet" href="/modern.css"></head><body><a class="skip" href="#main">Skip to content</a><header class="site-header"><div class="nav-wrap"><a class="brand" href="/" aria-label="Terravexor Technologies home"><picture><source media="(prefers-color-scheme: dark)" srcset="/images/tvx_logo_white.png"><img src="/images/tvx_logo.png" alt="Terravexor Technologies" width="176" height="50"></picture><span class="brand-fallback" hidden>Terravexor <small>TECHNOLOGIES</small></span></a><button class="menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="primary-nav">'+icon('menu')+'</button><nav id="primary-nav" aria-label="Main navigation"><div class="nav-products"><button class="products-toggle'+(active==='products'?' current':'')+'" aria-expanded="false" aria-controls="products-menu">Products <span aria-hidden="true">⌄</span></button><div id="products-menu" class="products-menu" hidden><div class="menu-heading"><span>The Terravexor portfolio</span><a href="/products/">View all products '+icon('arrow')+'</a></div>'+products.map(p=>'<a href="/products/'+p.slug+'/"><span class="menu-icon '+p.color+'">'+icon(p.icon)+'</span><span><b>'+p.short+'</b><small>'+(isEarlyAccess(p)?'Early access':'Planned')+'</small></span></a>').join('')+'</div></div><a'+(active==='solutions'?' class="current"':'')+' href="/solutions/">Solutions</a><a'+(active==='company'?' class="current"':'')+' href="/about/">Company</a><a'+(active==='careers'?' class="current"':'')+' href="/careers/">Careers</a><a'+(active==='resources'?' class="current"':'')+' href="/resources/">Resources</a><a href="/plans/"'+(active==='plans'?' aria-current="page"':'')+'>Plans</a><a href="/demo/">Demo</a><a href="/sign-in/">Sign in</a><a class="nav-contact" href="/contact/">Contact sales '+icon('arrow')+'</a></nav></div></header><main id="main">'+body+'</main><footer><div class="footer-main container"><div class="footer-brand"><a href="/" aria-label="Terravexor home"><picture><source media="(prefers-color-scheme: dark)" srcset="/images/tvx_logo_white.png"><img src="/images/tvx_logo.png" alt="Terravexor Technologies" width="254" height="72"></picture></a><p>Enterprise software built around the work of IT.</p></div><div><h2>Products</h2>'+products.map(p=>'<a href="/products/'+p.slug+'/">'+p.short+'</a>').join('')+'</div><div><h2>Company</h2><a href="/about/">About Terravexor</a><a href="/security/">Security</a><a href="/careers/">Careers <span class="hiring-tag">Hiring</span></a><a href="/contact/">Contact</a></div><div><h2>Resources</h2><a href="/resources/">Resource center</a><a href="/guides/">Windows setup guide</a><a href="/support/">Contact support</a><a href="/plans/">Plans</a><a href="/demo/">Demo</a><a href="/evaluate/">Evaluate Control Center</a><a href="/sign-in/">Admin sign-in</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></div></div><div class="footer-bottom container"><span>© 2026 Terravexor Technologies. All rights reserved.</span><a href="#top" class="back-top">Back to top ↑</a></div></footer><script src="/modern.js" defer></script></body></html>';
 const file=route==='/'?'index.html':route==='/404.html'?'404.html':route.slice(1)+'index.html';fs.mkdirSync(path.dirname(path.join(out,file)),{recursive:true});fs.writeFileSync(path.join(out,file),html);
 if(!['/404.html','/thank-you/'].includes(route))sitemap.push({route,title,description});
}
const intro=(eyebrow,title,description,extra='')=>'<section class="page-intro container"><p class="eyebrow">'+eyebrow+'</p><h1>'+title+'</h1><p class="intro-copy">'+description+'</p>'+extra+'</section>';
const cta=(title='Questions about your rollout?',desc='Tell us how many devices you manage and which tools you use today.')=>'<section class="cta-section container reveal"><div><p class="eyebrow">Start a conversation</p><h2>'+title+'</h2><p>'+desc+'</p></div>'+button('/contact/','Contact sales')+'</section>';
const intuneLight='images/microsoft_intune.png';
const intuneDark='images/microsoft_intune_white.png';
const hasImage=file=>fs.existsSync(path.join(root,'public',file));
const intuneLogo=hasImage(intuneLight)
 ? '<picture class="trust-logo">'+(hasImage(intuneDark)?'<source media="(prefers-color-scheme: dark)" srcset="/'+intuneDark+'">':'')+'<img src="/'+intuneLight+'" alt="Microsoft Intune" width="148"></picture>'
 : '<strong>Microsoft Intune</strong>';

page('/','Terravexor Technologies | Enterprise IT Management','Manage Windows devices, deploy apps and apply policies with Terravexor Control Center and Endpoint. Explore early access and pricing.',
 '<section class="home-hero"><div class="container hero"><div class="hero-copy"><p class="hero-badge"><i></i>New: Terravexor Endpoint for Windows is in early access</p><h1>One console for your devices, users and support.</h1><p class="hero-description">Control Center brings device, identity and policy data from the tools you already use into one clear view, so your team can act faster without jumping between consoles. Start with the Microsoft Intune preview, or manage Windows PCs directly with Terravexor Endpoint. Google Workspace is planned.</p><div class="button-row">'+button('/plans/','View plans')+button('https://demo.terravexor.com/','Open free demo',true)+button('#overview','Watch the 70-second demo',true)+'</div><p class="availability">'+icon('lock')+'Free demo with sample data. Manage real PCs in your own workspace.</p></div>'+screenshot+'</div></section>'+
 '<section class="trust-strip"><div class="container"><span>Read-only preview</span>'+intuneLogo+'<span class="trust-more">Also: Terravexor Endpoint for Windows. Planned: Google Workspace</span></div></section>'+
 '<section class="section container film-section" id="overview" aria-labelledby="film-title"><div class="film-layout"><figure class="film-player"><video controls playsinline preload="none" poster="/media/terravexor-branded.jpg" width="2560" height="1072" aria-label="Terravexor Control Center walkthrough, 70 seconds" aria-describedby="film-description film-note"><source src="/media/terravexor-branded.mp4" type="video/mp4">Your browser does not support embedded video. <a href="/media/terravexor-branded.mp4">Watch the Terravexor film</a>.</video><figcaption id="film-note">1 min 10 sec · Silent with captions · Simulated devices</figcaption></figure><div class="film-copy"><p class="eyebrow">Introducing Control Center</p><h2 id="film-title">A clearer view<br> starts here.</h2><p id="film-description">Follow a Zoom rollout from app assignment to a failed install, then check firewall policies and review device activity.</p><div class="button-row">'+button('/plans/','View plans')+'</div>'+link('/demo/','Follow the demo guide')+'</div></div></section>'+
 '<section class="section container"><div class="section-heading center"><p class="eyebrow">What’s in early access</p><h2>See your fleet before you act.</h2><p>Control Center gives your IT team one organized place for device, app and policy information, with a read-only Microsoft Intune preview and Terravexor Endpoint for Windows today. Google Workspace integration is on the roadmap.</p></div><div class="feature-grid">'+[
 ['users','Workspaces for your team','Early access','Sign in with an email code, create an organization and invite colleagues by verified email.'],
 ['endpoint','Device inventory','Early access','Managed devices, operating systems and last sync in one list.'],
 ['layers','Intune apps and policies','Preview','Read managed apps and configuration policies through delegated Microsoft Graph permissions.'],
 ['eye','Read-only Intune connection','Preview','No device wipe, deletion or policy edits in your Intune tenant. Control Center reads from Intune; it doesn’t change it.'],
 ['plug','Your own Intune tenant','Planned','Connect your organization’s tenant, verify domains and configure organization sign-in.'],
 ['lock','Terravexor Endpoint','Early access','Enroll Windows PCs directly, then assign policies and apps to approved devices through collections.'],
 ['grid','Google Workspace','Planned','Bring in inventory for ChromeOS devices managed by your organization.']
 ].map(([ic,title,state,description])=>'<article class="feature reveal"><div class="feature-top"><span class="feature-icon">'+icon(ic)+'</span><span class="tag'+(state==='Planned'?' planned':'')+'">'+state+'</span></div><h3>'+title+'</h3><p>'+description+'</p></article>').join('')+'</div></section>'+
 '<section class="steps-section"><div class="container"><div class="section-heading"><div><p class="eyebrow">Get started</p><h2>Try it with a small pilot.</h2></div>'+link('/evaluate/','Read the evaluation guide')+'</div><ol class="steps">'+[
 ['Explore the free demo','Use sample devices to check inventory and follow an app rollout. No sign-in or payment required.'],
 ['Choose a workspace plan','The $25 evaluation covers all devices in one workspace for 31 days. Renewal starts enabled.'],
 ['Test one Windows PC','Install Endpoint on an authorized test PC, approve it and check its inventory before expanding.']
 ].map(([title,description],index)=>'<li class="reveal"><span>'+(index+1)+'</span><h3>'+title+'</h3><p>'+description+'</p></li>').join('')+'</ol></div></section>'+
 '<section class="section container" id="portfolio"><div class="section-heading"><div><p class="eyebrow">The Terravexor platform</p><h2>Control Center and Endpoint today. More on the way.</h2></div>'+link('/products/','View all products')+'</div>'+portfolioCards()+'</section>'+
 '<section class="principles-section"><div class="container approach-grid"><div><p class="eyebrow">How we work</p><h2>Less friction.<br>More understanding.</h2>'+link('/about/','Get to know Terravexor')+'</div><div class="principles">'+[
 ['Know before you act.','Device, user and policy details side by side, so decisions don’t take five consoles.'],
 ['Built around real tasks.','Onboarding, compliance checks and support requests handled as workflows, not menus.'],
 ['Clear about what’s ready.','We label everything as available, in preview, or planned. No surprises.']
 ].map(([title,description],index)=>'<article class="reveal"><span aria-hidden="true">'+String(index+1).padStart(2,'0')+'</span><div><h3>'+title+'</h3><p>'+description+'</p></div></article>').join('')+'</div></div></section>'+cta('Ready to see your fleet in one place?','Tell us about your devices and the first task you want to test.'));
page('/products/','Product portfolio','Explore Control Center and Endpoint early access and the Terravexor product roadmap.',intro('The Terravexor portfolio','Enterprise IT products','Explore Control Center and Endpoint, and see what’s on the roadmap.')+'<section class="container section compact">'+portfolioCards()+'</section>'+cta(),'products');
for(const p of products){page('/products/'+p.slug+'/',p.name,p.description,intro(p.category,p.headline,p.description,'<div class="intro-status">'+status(p)+'<span>'+p.name+'</span></div>')+'<section class="container product-overview"><div class="product-focus"><span class="product-icon '+p.color+'">'+icon(p.icon)+'</span><p class="eyebrow">Product focus</p><h2>'+p.short+',<br>with a clearer purpose.</h2><ul class="check-list">'+p.focus.map(s=>'<li>'+icon('check')+s+'</li>').join('')+''+(p.demo?'<p class="download-note">The free demo uses sample data. '+link('/demo/','See the walkthrough')+'</p>':'')+'<div class="button-row">'+(p.download?button(p.download,'Download for Windows')+button('/plans/','View plans',true):button(isEarlyAccess(p)?'/plans/':'/contact/',isEarlyAccess(p)?'View plans':'Ask about availability'))+(p.demo?button(p.demo,'Open free demo',true):'')+'</div>'+(p.downloadNote?'<p class="download-note">'+p.downloadNote+' Connect PCs to a workspace from <a href="https://admin.terravexor.com/workspaces/devices">Control Center</a>.</p>':'')+'</div><div class="workflow-panel"><div class="panel-top"><span>'+p.name+'</span><small>'+(isEarlyAccess(p)?'How it works':'Planned workflow')+'</small></div>'+p.workflow.map((s,i)=>'<div class="workflow-step"><span>0'+(i+1)+'</span><p>'+s+'</p></div>').join('')+'</div></section><section class="section container"><div class="section-heading"><div><p class="eyebrow">Explore the portfolio</p><h2>Related priorities.</h2></div>'+link('/products/','All products')+'</div><div class="related-grid">'+products.filter(x=>x.slug!==p.slug).slice(0,3).map(productCard).join('')+'</div></section>'+cta(),'products');}
// Extend the solutions page with substantive focus-area content.
const solutionBody=intro('Solutions & focus areas','Technology that supports<br>the work behind the business.','Our development direction connects administrative visibility with purposeful workflows across modern IT.')+'<section class="container solution-list">'+[
 ['01','IT operations','A clear operational starting point helps administrators understand priorities and move between related tasks. Control Center provides that starting point in early access.','control-center'],
 ['02','Endpoint administration','Device information and lifecycle work should be organized around useful administrative context. Terravexor Endpoint brings Windows PCs, policies and apps into Control Center, in early access.','endpoint'],
 ['03','Identity & access workflows','Identity is part of nearly every administrative decision. Terravexor Identity focuses on making access easier to understand.','identity'],
 ['04','Support & service operations','From a structured request to remote technical assistance, support work needs context and communication. Service Desk and Connect address ticket ownership and remote assistance on our roadmap.','service-desk']
].map(r=>'<article class="solution-row reveal"><span>'+r[0]+'</span><div><h2>'+r[1]+'</h2><p>'+r[2]+'</p>'+link('/products/'+r[3]+'/','Explore the product direction')+'</div></article>').join('')+'</section><section class="container availability-panel"><h2>Business automation</h2><p>We’re exploring how repeatable administrative work can become more consistent through automation. We will publish specific capabilities and integrations as development progresses.</p></section>'+cta();
page('/solutions/','Enterprise solutions','Explore Terravexor’s development focus across IT operations, endpoints, identity and business automation.',solutionBody,'solutions');
const aboutBody=intro('About Terravexor','Built around the people<br>who keep technology working.','Terravexor Technologies is developing enterprise software for IT management, endpoint administration and business automation.')+'<section class="container editorial"><div><p class="eyebrow">Our direction</p><h2>A practical approach<br>to enterprise software.</h2></div><div><p>IT work spans systems, devices, identities and people. Our goal is to create products that make that work easier to understand and more coherent to manage.</p><p>We’re developing the Terravexor portfolio around five areas: centralized IT management, endpoint management, identity and access, service operations and remote technical support.</p><p>Control Center and Endpoint are available in early access. The other three products are on the roadmap.</p></div></section><section class="container values-grid section compact"><article><span>Clarity</span><h3>Make the next step understandable.</h3><p>Information should help people make deliberate administrative decisions.</p></article><article><span>Purpose</span><h3>Build around meaningful work.</h3><p>Start with real workflows and the people responsible for them.</p></article><article><span>Accountability</span><h3>Be clear about what is available.</h3><p>Distinguish product plans from released capabilities and verified outcomes.</p></article></section><section class="container availability-panel hiring-panel"><div><p class="eyebrow">We’re hiring</p><h2>Join the team building Terravexor.</h2><p>Remote roles in engineering, design, support and sales, full-time or part-time.</p></div>'+button('/careers/','See open roles')+'</section>'+cta('Help us understand your priorities.','Tell us about the IT administration or support challenge you’re working through.');
page('/about/','About Terravexor','Terravexor Technologies is developing modern enterprise software for IT management and business automation.',aboutBody,'company');
function form(name,support=false){return '<form name="'+name+'" method="post" action="/thank-you/" data-netlify="true" netlify-honeypot="company-fax" class="contact-form"><input type="hidden" name="form-name" value="'+name+'"><div class="honeypot" aria-hidden="true"><label>Leave empty<input name="company-fax" tabindex="-1" autocomplete="off"></label></div><div class="form-row"><label for="contact-name">Name<input id="contact-name" name="name" maxlength="100" autocomplete="name" required></label><label for="contact-email">Work email<input id="contact-email" name="email" type="email" maxlength="150" autocomplete="email" required></label></div>'+(support?'':'<div class="form-row"><label for="organization">Organization (optional)<input id="organization" name="organization" maxlength="120" autocomplete="organization"></label><label for="fleet">Devices (optional)<select id="fleet" name="devices"><option value="">Not sure yet</option><option>1–25</option><option>26–100</option><option>101–500</option><option>501–1,000</option><option>1,001+</option></select></label></div>')+'<label for="contact-topic">'+(support?'Product or topic':'What would you like to discuss?')+'<select id="contact-topic" name="topic"><option>General inquiry</option>'+products.map(p=>'<option>'+p.name+'</option>').join('')+'<option>Pricing and billing</option><option>Request a walkthrough</option><option>Security question</option><option>IT administration</option><option>Website feedback</option></select></label><label for="contact-message">'+(support?'How can we help?':'What do you want to try or learn?')+'<textarea id="contact-message" name="message" rows="4" maxlength="4000" required></textarea></label><label class="consent"><input type="checkbox" name="consent" value="yes" required><span>I agree that Terravexor can store this inquiry and use my details to respond. <a href="/privacy/">Privacy notice</a></span></label><p class="form-note">Please do not include passwords, access tokens, private system details or confidential files.</p><button class="button" type="submit">Send inquiry '+icon('arrow')+'</button></form>';}
page('/contact/','Contact Terravexor','Discuss product requirements, IT administration and business automation with Terravexor Technologies.',intro('Contact','Contact sales','Tell us what you’re working on, which product interests you or what your IT team needs next.')+'<section class="container contact-layout"><aside><h2>Planning a pilot?</h2><p>Include your operating systems and the first task you want to test. We’ll reply by email.</p><div class="contact-note"><span>'+icon('code')+'</span><p>This form does not create a product order, service agreement or guaranteed response time.</p></div><a class="text-link" href="/support/">Looking for support? '+icon('arrow')+'</a>'+supportDetails+'</aside>'+form('terravexor-contact')+'</section>');
page('/support/','Support & inquiries','Contact Terravexor about product information and support-related questions.',intro('Support','A clear place to ask.','Send a product question, report a website issue or share the context around a support need.')+'<section class="container contact-layout"><aside><h2>Useful context<br>makes a difference.</h2><p>Tell us which product or resource you are asking about and describe the issue without sharing credentials or confidential information.</p><p>For Control Center early access, include your workspace name and a brief description of the issue.</p>'+supportDetails+link('/resources/','Explore resources')+'</aside>'+form('terravexor-support',true)+'</section>','resources');
// The free simulation and the paid evaluation have different entry points.
const demoPage='/demo/';
const release=products.find(p=>p.slug==='endpoint').download;
const salesUrl='/contact/?topic=Terravexor%20Control%20Center';
const tile=(url,ic,title,body,action)=>'<a class="resource-card" href="'+url+'">'+icon(ic)+'<h2>'+title+'</h2><p>'+body+'</p><span>'+action+' '+icon('arrow')+'</span></a>';
const guide=(number,title,body,action)=>'<article class="guide-step"><div class="guide-num">'+number+'</div><div><h2>'+title+'</h2><p>'+body+'</p>'+action+'</div></article>';
page(demoPage,'Interactive demo','Explore a simulated IT workspace with sample devices, or compare it with a paid evaluation.',
 '<section class="container demo-tour"><div><p class="eyebrow">Interactive demo · Free</p><h1>Explore a sample IT workspace.</h1><p class="intro-copy">Try Control Center with simulated users and devices. You can explore without signing in, entering a card or connecting a computer.</p><div class="button-row">'+button('https://demo.terravexor.com/','Open free demo')+button('#walkthrough','Follow the steps',true)+'</div></div><figure class="film-player"><video controls playsinline preload="none" poster="/media/terravexor-branded.jpg" width="2560" height="1072" aria-label="Control Center walkthrough with captions"><source src="/media/terravexor-branded.mp4" type="video/mp4"></video><figcaption>70 seconds · Captions · Sample devices</figcaption></figure></section>'+
 '<section class="container guide-list" id="walkthrough"><p class="eyebrow">Try these tasks</p>'+
 guide('01','Find a device that needs attention','Open Devices in the sample workspace. Compare the last check-in and compliance status of two computers. Which one would you investigate first?',link('https://demo.terravexor.com/workspaces/devices','Explore sample devices'))+
 guide('02','Investigate a failed app install','In the walkthrough above, follow the Zoom rollout. Look for the failed install and compare it with the device activity before deciding what to check next.',link('/#overview','Watch the rollout'))+
 guide('03','Explore the Windows experience','Open the Endpoint simulation to see the device side of the workflow. Actions in the demo stay separate from your organization and its devices.',link(products[1].demo,'Open Endpoint demo'))+
 '</section><section class="container availability-panel"><h2>Ready to use your own PCs?</h2><p>The $25 Business evaluation covers all devices in one workspace for 31 days. Renewal is on by default. Turn it off before the evaluation ends to avoid starting a Business subscription.</p><div class="button-row">'+button('/plans/','Compare plans')+button('/evaluate/','Read the evaluation guide',true)+'</div></section>','resources');
page('/guides/','Windows pilot checklist','A practical checklist for IT teams evaluating Windows device management with Terravexor Endpoint.',
 intro('Setup guide','Run a Windows pilot','Start with one approved test PC. Use this checklist to decide whether to expand to a classroom, office or second location.')+
 '<section class="container guide-list">'+
 guide('01','Choose a test PC and a goal','Use a Windows 10 or 11 PC with a 64-bit installation that you have permission to manage. Pick a task, such as checking inventory before a software rollout. Record the Windows edition and the app version you expect to see.',link('/products/endpoint/','Check Endpoint requirements'))+
 guide('02','Set up a real workspace','Sign in to Control Center and create or select your organization. An owner or admin can choose a plan under Billing. The free demo uses sample data and cannot enroll your PC.',link('/plans/','Review pricing and renewal'))+
 guide('03','Enroll and approve the PC','Download the Windows installer from the official GitHub release. Install Endpoint on the test PC and sign in or use an enrollment code. In Control Center, verify the device name and workspace before approving the request.',link(release,'Get Windows Endpoint'))+
 guide('04','Compare the inventory','Open Devices and compare the PC’s operating system, installed apps and last check-in with your notes. If the PC is missing, check its network connection, approval status and selected workspace.',link('https://admin.terravexor.com/workspaces/devices','Open your devices'))+
 guide('05','Decide whether to expand','Check the members and permissions in your workspace. If you test a policy, scope it to the pilot PC and verify the result before adding other devices. Review renewal in Billing before the end of the evaluation.',link('/support/','Ask for setup help'))+
 '</section><section class="container availability-panel"><h2>Planning a school rollout?</h2><p>Use a staff-managed test device and sample accounts. Keep student records out of the pilot. If you need Chromebook support, confirm device and enrollment requirements with us before purchasing.</p>'+link(salesUrl,'Discuss your requirements')+'</section>','resources');
page('/resources/','Resource center','Explore the free demo, download Windows Endpoint, check product availability and plan an evaluation.',intro('Resources','Get started with Terravexor','Choose a walkthrough, check what’s available or set up your first Windows PC.')+'<section class="container resource-grid section compact">'+
 tile('/products/','grid','Product availability','Control Center and Endpoint are in early access. Identity, Service Desk and Connect are planned.','Compare products')+
 tile('/security/','identity','Security and access','See what the Intune preview can read and what an approved Endpoint device can do.','Review permissions')+
 tile(demoPage,'eye','Interactive demo','Explore a simulated workspace with sample devices. No payment or sign-in required.','Try the demo')+
 tile('/support/','service','Contact support','Tell us what you tried and what happened. Leave out credentials and personal records.','Get help')+
 tile('/guides/','endpoint','Windows setup guide','Follow one test PC from installation through approval and inventory checks.','Start the checklist')+
 tile('/evaluate/','layers','Business evaluation','Check requirements, compare the demo with a real workspace and review automatic renewal.','Plan an evaluation')+
 '</section><section class="container availability-panel"><h2>Download Endpoint for Windows</h2><p>Early access for 64-bit Windows 10 and 11. Choose the installer under Assets on the latest GitHub release. You’ll need an authorized workspace to manage a device.</p><div class="button-row">'+button(release,'View Windows downloads')+button('/guides/','Installation steps',true)+'</div></section>'+cta(),'resources');
page('/security/','Security and access','Check how Intune permissions, Endpoint enrollment and sample data differ before a pilot.',
 intro('Security and access','What can Terravexor access?','Access depends on the connection you choose. Check these boundaries before you connect a device or invite a teammate.')+
 '<section class="container guide-list">'+
 guide('01','Free demo · Sample data','The interactive demo uses simulated devices and users. It does not connect your organization or enroll a PC. Use sample information when exploring it.',link('/demo/','See the demo walkthrough'))+
 guide('02','Intune preview · Read-only','The preview uses delegated Microsoft Graph permissions to read device, app and policy information. It cannot wipe devices or edit Intune policies. A workspace sign-in alone does not connect your Microsoft tenant.',link('/evaluate/','Check integration availability'))+
 guide('03','Windows Endpoint · Device management','Once an administrator approves a PC, Endpoint can apply assigned policies, install apps and perform actions such as locking or restarting that PC. Confirm the target device and assignment scope first.',link(release,'Check the official Windows release'))+
 guide('04','Workspace and personal data','Invite only the people who need access. Review the privacy policy for information about data handling and how to contact Terravexor about your information.',link('/privacy/','Read the privacy policy'))+
 '</section><section class="container availability-panel"><h2>Report a security concern</h2><p>Send a brief description of the affected product and what you observed. Leave out passwords, tokens, customer data and technical exploit details. Ask for a secure way to share sensitive information.</p>'+link('/support/','Contact support')+'</section>','company');
const careerRoles=[['Engineering','full-stack-software-engineer','Full-Stack Software Engineer'],['Engineering','endpoint-device-management-engineer','Endpoint &amp; Device Management Engineer'],['Engineering','identity-security-engineer','Identity &amp; Security Engineer'],['Engineering','devops-cloud-engineer','DevOps / Cloud Engineer'],['Product & Design','product-designer','Product Designer (UI/UX)'],['Customer-facing','it-support-specialist','IT Support Specialist (Service Desk)'],['Customer-facing','solutions-engineer','Solutions Engineer / Sales Engineer'],['Customer-facing','account-executive','Account Executive',true],['Other','internship','Internship (Engineering or IT)']];
page('/careers/','Careers','Join Terravexor Technologies. Remote roles in engineering, design, support and sales, full-time or part-time.',intro('Careers','Help build the future<br>of IT management.','We’re growing the team behind Control Center and the Terravexor portfolio. Every role is remote and open to full-time or part-time.','<div class="button-row">'+button('https://careers.terravexor.com/#roles','View open roles')+button('https://careers.terravexor.com/#apply','Apply now',true)+'</div>')+'<section class="container section compact"><div class="section-heading"><div><p class="eyebrow">Open roles</p><h2><span data-open-count>'+careerRoles.filter(r=>!r[3]).length+'</span> roles open now.</h2></div>'+link('https://careers.terravexor.com/','See details and apply')+'</div><div class="careers-grid">'+careerRoles.map(([dept,slug,title,closed])=>'<a class="career-card reveal'+(closed?' is-closed':'')+'" data-slug="'+slug+'" href="https://careers.terravexor.com/#'+slug+'"><span class="card-category">'+dept+'</span><h3>'+title+'</h3><span class="career-meta">Remote · Full-time or part-time</span>'+icon('arrow')+'</a>').join('')+'</div><p class="careers-note">Don’t see the right fit? Send a <a href="https://careers.terravexor.com/#general-application">general application</a> or email <a href="mailto:careers@terravexor.com">careers@terravexor.com</a>.</p></section>'+cta('Ready to join the team?','Applications take about five minutes. We review every one.').replace('/contact/','https://careers.terravexor.com/#apply').replace('Contact sales','Apply now').replace('Start a conversation','Join the team'),'careers');
page('/employee-portal/','Employee access','Access Microsoft 365 and Company Portal through Microsoft’s official sign-in services.',intro('Employee access','Your workspace.<br>The right place to sign in.','Use Microsoft’s official services to access your organization’s applications and device resources.')+'<section class="container resource-grid section compact">'+[['https://m365.cloud.microsoft/','Microsoft 365','Open Microsoft 365 applications and your work resources.','grid'],['https://myapps.microsoft.com/','My Apps','Access applications made available to your work account.','identity'],['https://portal.manage.microsoft.com/','Company Portal','View device resources and applications provided through Microsoft Intune.','endpoint']].map(r=>'<a class="resource-card" href="'+r[0]+'" rel="noopener noreferrer" target="_blank">'+icon(r[3])+'<h2>'+r[1]+'</h2><p>'+r[2]+'</p><span>Open Microsoft service '+icon('external')+'</span></a>').join('')+'</section><p class="container access-note">Sign-in takes place on Microsoft’s services. The Terravexor public website does not collect work-account passwords or provide direct access to internal servers.</p>');
page('/privacy/','Privacy Policy','How Terravexor handles information across its website, support and Control Center.',intro('Legal','Privacy Policy','Effective December 10, 2026')+privacyBody);
page('/terms/','Terms of Service','Terms for the Terravexor website, Workspaces and applicable trials and subscriptions.',intro('Legal','Terms of Service','Effective December 18, 2026')+termsBody);
page('/thank-you/','Inquiry received','Your inquiry has been submitted to Terravexor Technologies.',intro('Thank you','Your inquiry<br>has been submitted.','Terravexor can review your message in its contact workflow. Thank you for sharing the context.')+'<section class="container confirmation-links">'+button('/','Return to the homepage')+button('/products/','Explore the portfolio',true)+'</section>');
page('/404.html','Page not found','The requested Terravexor page could not be found.',intro('404','Let’s find<br>the right place.','This page may have moved as Terravexor’s website evolves.')+'<section class="container confirmation-links">'+button('/','Go to the homepage')+button('/products/','Browse products',true)+'</section>');

const plans = [
 {name:'Business evaluation',price:'$25 today',limit:'31 days · All devices in one workspace',description:'One trial per organization. Business starts automatically after 31 days at your chosen rate unless you turn off renewal. Get up to $25 off your first Business invoice.',action:'Start 31-day evaluation',url:'https://admin.terravexor.com/workspaces/billing?intent=evaluation'},
 {name:'Business',price:'$9 per device / month',limit:'or $7 per device / month billed annually ($84 upfront, save 22%)',description:'Choose monthly or annual billing in your workspace. Pay in USD at checkout. Renews until canceled.',action:'Buy Now',url:'https://admin.terravexor.com/workspaces/billing?intent=buy'},
 {name:'Enterprise',price:'Contact sales',limit:'For larger or specialized deployments',description:'Discuss device management, identity, onboarding and support requirements with Terravexor.',action:'Contact sales',url:'/contact/?topic=Terravexor%20Control%20Center'}
];
page('/plans/','Control Center plans','Compare Control Center plans and per-device pricing.',intro('Control Center plans','Plans for your device fleet.','Sign in or create a workspace to get started. Workspace owners and admins can choose a plan.')+'<section class="container plan-grid">'+plans.map(plan=>'<article class="plan-card"><h2>'+plan.name+'</h2><strong class="plan-price">'+plan.price+'</strong><p class="plan-limit">'+plan.limit+'</p><p>'+plan.description+'</p>'+button(plan.url,plan.action,true)+'</article>').join('')+'</section><section class="container availability-panel"><h2>Want to look around first?</h2><p>The free demo uses sample data. The paid evaluation lets you enroll your own devices. Review your renewal settings in Billing before the 31 days end.</p>'+link('/demo/','Explore the free demo')+'</section>','plans');
page('/sign-in/','Admin sign-in','Open the Terravexor Control Center admin portal.',intro('Control Center','Admin sign-in','Terravexor administrators can use their organization-issued Microsoft account to open Control Center.')+'<section class="container access-entry">'+button('https://admin.terravexor.com/','Continue to Control Center')+button('https://admin.terravexor.com/workspaces','Open your workspace',true)+'<p>For early access inquiries, use the <a class="text-link" href="/contact/?topic=Terravexor%20Control%20Center">contact form</a>.</p></section>');


const evaluationRows=[
 ['Workspaces','Early access','Email-code or password sign-in, profiles, organization setup and email-bound invitation links.'],
 ['Device inventory','Early access','Review operating systems and last check-in times for approved Windows devices.'],
 ['Customer Intune and SSO','Planned','Connect your own tenant, verify domains, and configure organization sign-in.'],
 ['Google Workspace','Planned','View inventory for ChromeOS devices managed by your organization.'],
 ['Terravexor Endpoint','Early access','Enroll Windows PCs directly with Terravexor: inventory, policies, app installs from collections and signed automatic updates. Download it from Control Center.']
];
const evaluateBody=intro('Control Center evaluation','See what you can evaluate today.','Use your own workspace for 31 days for $25. Business starts automatically at your chosen rate unless you switch off renewal before the evaluation ends.')+
 '<section class="container evaluate-section"><h2>What’s available</h2><p>Control Center and Windows Endpoint are in early access. The Microsoft Intune preview is read-only and does not include self-service connection of a new customer tenant.</p><div class="evaluation-table"><table><thead><tr><th scope="col">Capability</th><th scope="col">Status</th><th scope="col">Scope</th></tr></thead><tbody>'+evaluationRows.map(([name,state,scope])=>'<tr><th scope="row">'+name+'</th><td><strong>'+state+'</strong></td><td>'+scope+'</td></tr>').join('')+'</tbody></table></div>'+
 '<h2>Run a small pilot</h2><ol><li><strong>Start with a test organization.</strong> Sign in with an email code, create a workspace and use test information for the first walkthrough.</li><li><strong>Check access with a second account.</strong> Confirm it can’t see the workspace before you invite it. Send an invitation for that exact email, then check what the assigned role can see.</li><li><strong>Review your integration requirements.</strong> Identify the operating systems, reporting needs and Microsoft roles you need. Contact us if connecting your own tenant is a requirement.</li></ol>'+
 '<h2>Data and permissions</h2><p>Workspaces uses a secure authentication provider and database access rules that check workspace membership. See our <a href="/privacy/">Privacy Policy</a> for website and Workspaces data.</p><p>The Microsoft Intune integration uses delegated read permissions for Microsoft Graph. It can read managed devices, apps and configuration policies. It has no device wipe, deletion or policy edit actions. Workspaces sign-in alone does not connect an Intune tenant.</p>'+
 '<h2>Pricing and support</h2><p>See <a href="/plans/">Control Center plans</a> for early-access pricing. For an evaluation, tell us your fleet size, operating systems and the workflows you want to test. Please leave out credentials and inventory exports.</p><div class="button-row">'+button(plans[0].url,'Start 31-day evaluation')+button('https://admin.terravexor.com/workspaces','Open your workspace',true)+button('/demo/','Explore free demo',true)+button('/guides/','Windows setup guide',true)+button('/support/','Contact support',true)+'</div></section>';
page('/evaluate/','Evaluate Control Center','Review availability, access requirements and a pilot checklist for Terravexor Control Center.',evaluateBody,'resources');

const unique=[...new Map(sitemap.map(p=>[p.route,p])).values()];fs.writeFileSync(path.join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+unique.map(p=>'<url><loc>https://terravexor.com'+p.route+'</loc></url>').join('')+'</urlset>');
fs.writeFileSync(path.join(out,'robots.txt'),'User-agent: *\nAllow: /\nDisallow: /thank-you/\nSitemap: https://terravexor.com/sitemap.xml\n');
const legacy={downloads:'resources','software-downloads':'resources','knowledge-base':'resources',services:'solutions',networking:'solutions',compare:'products',legal:'privacy',news:'about'};
const redirects=[];
for(const [old,target] of Object.entries(legacy))for(const suffix of ['', '/', '.html'])redirects.push('/'+old+suffix+' /'+target+'/ 301!');
for(const slug of ['station-s400','station-p600','book-b140','server-r200','vault-v120','switch-n240'])for(const suffix of ['', '/', '.html'])redirects.push('/products/'+slug+suffix+' /products/ 301!');
fs.writeFileSync(path.join(out,'_redirects'),redirects.join('\n')+'\n');
fs.writeFileSync(path.join(root,'site-manifest.json'),JSON.stringify(unique,null,2));console.log('Built '+unique.length+' modern public pages plus confirmation and 404 pages.');
