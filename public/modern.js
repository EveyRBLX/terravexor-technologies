(()=>{
 const menu=document.querySelector('.menu-toggle'),nav=document.getElementById('primary-nav'),products=document.querySelector('.products-toggle'),panel=document.getElementById('products-menu');
 function closeProducts(){panel.hidden=true;products.setAttribute('aria-expanded','false');}
 menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open',open);if(!open)closeProducts();});
 products.addEventListener('click',()=>{const open=panel.hidden;panel.hidden=!open;products.setAttribute('aria-expanded',String(open));});
 document.addEventListener('click',e=>{if(!e.target.closest('.nav-products'))closeProducts();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const expanded=products.getAttribute('aria-expanded')==='true';closeProducts();if(expanded)products.focus();else if(nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');menu.focus();}}});
 document.querySelectorAll('img').forEach(img=>{function fallback(){if(img.closest('.brand')){img.hidden=true;img.closest('.brand').querySelector('.brand-fallback').hidden=false;}else img.style.visibility='hidden';}img.addEventListener('error',fallback);if(img.complete&&img.naturalWidth===0)fallback();});
 const topic=new URLSearchParams(location.search).get('topic'),select=document.getElementById('contact-topic');if(select&&topic&&Array.from(select.options).some(o=>o.value===topic))select.value=topic;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if('IntersectionObserver'in window&&!reduced){const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}},{threshold:0,rootMargin:'0px 0px 120px 0px'});document.querySelectorAll('.reveal').forEach(el=>{if(el.getBoundingClientRect().top > window.innerHeight + 120){el.classList.add('is-observed');observer.observe(el);}});}
 document.querySelectorAll('.back-top').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,behavior:reduced?'instant':'smooth'});}));
})();
