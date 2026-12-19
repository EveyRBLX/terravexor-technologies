// Updates between static deployments. Never evaluate staff-provided HTML.
(()=>{
 const key=document.currentScript.dataset.page;
 if(!key)return;
 fetch('https://admin.terravexor.com/api/public-copy?page='+encodeURIComponent(key),{credentials:'omit',referrerPolicy:'no-referrer'})
 .then(r=>r.ok?r.json():null).then(async fields=>{
 if(!fields)return;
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