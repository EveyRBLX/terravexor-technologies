// Updates between static deployments. Never evaluate staff-provided HTML.
(()=>{
const destinations={'/plans/':'Plans','/products/':'Products','/contact/':'Contact','/support/':'Support','/evaluate/':'Evaluation','/careers/':'Careers','/products/control-center/':'Control Center','/products/endpoint/':'Endpoint','https://demo.terravexor.com/':'Interactive demo'};
function extraIds(fields){return Object.keys(fields).filter(k=>/^z-[a-f0-9]{20}$/.test(k)).sort()}
function extra(value){
 try{
  const b=JSON.parse(value||'null');
  if(b&&['text','button','frame'].includes(b.kind)&&typeof b.text==='string'&&b.text.length<=(b.kind==='button'?100:1500)&&typeof b.title==='string'&&b.title.length<=100&&typeof b.url==='string'&&Object.hasOwn(destinations,b.url))return b;
 }catch{}
 return null;
}
function renderExtra(section,b,live){
 const box=document.createElement('div');
 box.className='container';
 Object.assign(box.style,{paddingBlock:'20px',overflowWrap:'anywhere'});
 const body=document.createElement(b.kind==='button'?'a':'p');
 if(b.kind==='frame'){
  Object.assign(box.style,{padding:'clamp(18px,4vw,42px)',border:'1px solid #bdd2e7',borderRadius:'18px',background:'#f1f7fd',color:'#112d49',marginBlock:'20px'});
  const heading=document.createElement('h2');heading.style.color='#112d49';heading.textContent=b.title;box.append(heading);
 }
 if(b.kind==='button'){body.className='button';if(live)body.setAttribute('href',b.url)}
 body.style.whiteSpace='pre-wrap';body.textContent=b.text;
 box.append(body);section.replaceChildren(box);
}
function layoutGroups(main){
 const groups=[];
 function add(kind,nodes){
  const ids=nodes.map(n=>n.dataset.extra||(n.matches('[data-copy]')?n:n.querySelector('[data-copy]'))?.getAttribute('data-copy')||(n.matches('.trust-strip')?'trust':''));
  if(nodes.length<2||ids.includes('')||new Set(ids).size!==nodes.length)return;
  groups.push({key:'order-'+kind+'-'+[...ids].sort()[0],kind,nodes,ids});
 }
 if(!main.querySelector('.evaluate-section'))add('sections',Array.from(main.querySelectorAll(':scope > section')));
 main.querySelectorAll('.feature-grid,.featured-grid,.product-grid,.values-grid,.resource-grid,.careers-grid,.related-grid,.solution-list').forEach(grid=>add('cards',Array.from(grid.children)));
 const parents=new Set();
 main.querySelectorAll('[data-copy]').forEach(n=>{
  const item=n.closest('a,.hero-badge,.availability,figcaption,.eyebrow')||n;
  if(item.parentElement)parents.add(item.parentElement);
 });
 parents.forEach(parent=>{
  if(parent.closest('form,.evaluate-section,table,.product-window'))return;
  const items=Array.from(parent.children).filter(n=>n.matches('h1[data-copy],h2[data-copy],h3[data-copy],p[data-copy],.button-row,a,.hero-badge,.availability,.eyebrow')&&(n.matches('[data-copy]')||n.querySelector('[data-copy]')));
  add(parent.matches('.button-row')?'buttons':'blocks',items);
 });
 return groups;
}
function ordered(group,value){
 const ids=value?.split(',')||[];
 return ids.length===group.ids.length&&new Set(ids).size===ids.length&&ids.every(id=>group.ids.includes(id))?ids:group.ids;
}
function arrange(group,value){
 const nodes=ordered(group,value).map(id=>group.nodes[group.ids.indexOf(id)]);
 const current=Array.from(nodes[0].parentElement.children).filter(n=>group.nodes.includes(n));
 if(current.every((n,i)=>nodes[i]===n))return;
 const slots=current.map(n=>{const slot=document.createComment('slot');n.before(slot);return slot});
 slots.forEach((s,i)=>s.parentNode.replaceChild(nodes[i],s));
}
 const key=document.currentScript.dataset.page;
 if(!key)return;
 fetch('https://admin.terravexor.com/api/public-copy?page='+encodeURIComponent(key),{credentials:'omit',referrerPolicy:'no-referrer'})
 .then(r=>r.ok?r.json():null).then(async fields=>{
 if(!fields)return;
 const main=document.querySelector('main');
 if(main)for(const id of extraIds(fields)){
  const b=extra(fields[id]);if(!b)continue;
  const section=document.createElement('section');section.dataset.extra=id;
  renderExtra(section,b,true);main.append(section);
 }
 if(main)for(const group of layoutGroups(main))arrange(group,fields[group.key]);
 const nodes=Array.from(document.querySelectorAll('main [data-copy]'));
 // A restored original must also undo changes baked into an earlier deploy.
 const original=await fetch('/editor/'+key+'.json').then(r=>r.json());
 const template=document.createElement('template');
 template.innerHTML=original.body;
 for(const node of nodes){
 const id=node.dataset.copy;
 const initial=template.content.querySelector('[data-copy="'+CSS.escape(id)+'"]');
 if(!initial)continue;
 if(node.tagName==='IMG'){
 const src=fields[id];
 const target=typeof src==='string'&&/^data:image\/(jpeg|png|webp);base64,/.test(src)?src:initial.getAttribute('src');
 if(id==='img-hero')node.hidden=!target;
 if(target&&target!==node.getAttribute('src'))node.src=target;
 }else{
 const text=typeof fields[id]==='string'?fields[id]:initial.textContent;
 if(text!==node.textContent)node.textContent=text;
 }
 }
 }).catch(()=>{}); // Keep the static version when the network is unavailable.
})();