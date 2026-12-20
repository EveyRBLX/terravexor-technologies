// Pure helpers for the site-builder edge function (kept separate so `npm test` can check them in Node).
// They put a page published from the staff panel's website builder into the static page shell. Every value they receive
// was validated and rendered by the staff panel's /api/site-page; these helpers still escape everything they insert.
export const API='https://admin.terravexor.com/api/site-page';
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const SITE='https://terravexor.com';
const BUILTIN_NAV=new Set(['/solutions/','/about/','/careers/','/resources/','/plans/','https://demo.terravexor.com/']);
const isHref=h=>typeof h==='string'&&(/^\/([a-z0-9-]+\/)*$/.test(h)||h==='https://demo.terravexor.com/');

// Only page addresses: never files, the API, or the protected routes (sign-in, plans, legal, contact, support, forms).
export const PROTECTED=/^\/(api|images|media|editor|sign-in|plans|privacy|terms|security|contact|support|thank-you|employee-portal|\.netlify)(\/|$)/;
export function isPagePath(path){return /^\/([a-z0-9-]+\/)*$/.test(path)&&path.length<=200&&!PROTECTED.test(path)}

function setMeta(html,attr,name,content){
 const re=new RegExp('<meta '+attr+'="'+name+'" content="[^"]*">');
 const tag='<meta '+attr+'="'+name+'" content="'+esc(content)+'">';
 return re.test(html)?html.replace(re,()=>tag):html.replace('</head>',()=>tag+'</head>');
}
export function swapNav(html,nav,path){
 if(!Array.isArray(nav)||!nav.length)return html;
 // The configurable links sit between the products menu and "Sign in".
 const re=/(<\/div><\/div>)((?:<a(?: class="current")? href="[^"]*">[^<]*<\/a>)*)(<a href="\/sign-in\/">)/;
 if(!re.test(html))return html;
 const links=nav.filter(i=>i&&isHref(i.href)&&typeof i.label==='string'&&i.label.length<=60).slice(0,20)
  .map(i=>'<a'+(i.href===path?' class="current"':'')+' href="'+esc(i.href)+'">'+esc(i.label)+'</a>').join('');
 return html.replace(re,(all,a,b,c)=>a+links+c);
}
export function swapPage(html,page,path){
 const main=String(page.main??'');
 const start=html.indexOf('<main id="main">'),end=html.lastIndexOf('</main>');
 if(start<0||end<start)return null;
 let out=html.slice(0,start)+'<main id="main">'+main+html.slice(end);
 const css=String(page.css??'').replace(/<\/?(style|script)/gi,'');
 out=out.replace('</head>',()=>'<style data-tvx-builder>'+css+'</style></head>');
 if(page.title){
  const title=esc(page.title)+(path==='/'?'':' | Terravexor Technologies');
  out=out.replace(/<title>[^<]*<\/title>/,()=>'<title>'+title+'</title>');
  out=setMeta(out,'property','og:title',page.title);
 }
 if(page.description){out=setMeta(out,'name','description',page.description);out=setMeta(out,'property','og:description',page.description)}
 if(typeof page.image==='string'&&/^https:\/\//.test(page.image)){out=setMeta(out,'property','og:image',page.image);out=setMeta(out,'name','twitter:image',page.image)}
 if(page.custom){
  out=out.replace(/<link rel="canonical" href="[^"]*">/,()=>'<link rel="canonical" href="'+SITE+esc(path)+'">');
  out=setMeta(out,'property','og:url',SITE+path);
  // The 404 shell marks no link as current; mark the page's own link if it is in the navigation.
 }
 if(page.noindex)out=out.replace('</head>',()=>'<meta name="robots" content="noindex"></head>');
 return out;
}
export function addToSitemap(xml,pages){
 if(!Array.isArray(pages)||!pages.length)return xml;
 const urls=pages.filter(p=>p&&/^\/([a-z0-9-]+\/)+$/.test(p.path)&&!PROTECTED.test(p.path)&&!xml.includes('<loc>'+SITE+p.path+'</loc>'))
  .map(p=>'<url><loc>'+SITE+p.path+'</loc>'+(/^\d{4}-\d\d-\d\d/.test(p.updated??'')?'<lastmod>'+p.updated.slice(0,10)+'</lastmod>':'')+'</url>').join('');
 return xml.replace('</urlset>',()=>urls+'</urlset>');
}
export {BUILTIN_NAV};
