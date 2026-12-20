// Serves pages published from the staff panel's website builder (admin.terravexor.com/owner › Website).
// For each page view it asks the staff panel for the published version of this address (cached for about 15 seconds)
// and puts it into the static page. Anything unexpected (no published version, a slow or failed answer) serves the
// static page exactly as it was built, so the site keeps working if the staff panel is down.
import {API,isPagePath,swapPage,swapNav,addToSitemap} from '../site-builder-swap.mjs';

export const config={
 path:'/*',
 excludedPath:['/api/*','/images/*','/media/*','/editor/*','/sign-in/*','/plans/*','/privacy/*','/terms/*','/security/*','/contact/*','/support/*','/thank-you/*','/employee-portal/*','/*.css','/*.js','/*.png','/*.jpg','/*.ico','/*.webp','/*.svg','/*.txt','/*.json','/*.mp4','/*.webm','/*.woff2'],
 onError:'bypass',
};
const ask=async query=>{
 const r=await fetch(API+'?'+query,{signal:AbortSignal.timeout(2500),headers:{accept:'application/json'}});
 if(!r.ok)throw Error('site-page '+r.status);
 return r.json();
};
export default async function handler(request,context){
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.pathname==='/sitemap.xml'){
  const res=await context.next();
  try{const {pages}=await ask('sitemap=1');return new Response(addToSitemap(await res.text(),pages),{status:res.status,headers:res.headers})}
  catch{return res}
 }
 if(!isPagePath(url.pathname))return;
 let data;
 try{data=await ask('path='+encodeURIComponent(url.pathname))}catch{return}
 const {page,nav}=data??{};
 if(!page&&!nav)return;
 // A new page has no static file: use the 404 page as its shell.
 const base=page?.custom?await fetch(new URL('/404.html',url)):await context.next();
 if(!page?.custom&&(base.status!==200||!(base.headers.get('content-type')??'').includes('text/html')))return base;
 if(page?.custom&&base.status!==200&&base.status!==404)return;
 let html=await base.text();
 if(page){const swapped=swapPage(html,page,url.pathname);if(swapped)html=swapped}
 html=swapNav(html,nav,url.pathname);
 const headers=new Headers(base.headers);
 headers.delete('content-length');headers.set('content-type','text/html; charset=utf-8');headers.set('cache-control','public, max-age=0, must-revalidate');
 return new Response(html,{status:200,headers});
}
