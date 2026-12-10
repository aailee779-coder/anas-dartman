document.addEventListener('DOMContentLoaded',()=>{
 const root=document.querySelector('.dartman-know-dart');if(!root)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(!reduced.matches&&'IntersectionObserver'in window){
  root.classList.add('r-motion');
  const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');reveal.unobserve(e.target)}}),{threshold:.08});
  document.querySelectorAll('.r-reveal').forEach(e=>reveal.observe(e));
 }
 // Animate only visible demonstrations and keep reading available without JS.
 const motion=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('r-playing',e.isIntersecting&&!reduced.matches)),{threshold:.2});
 document.querySelectorAll('[data-r-motion]').forEach(e=>motion.observe(e));
 document.addEventListener('visibilitychange',()=>root.classList.toggle('r-paused',document.hidden));
});

/* Explicit controls keep the lesson readable, keyboard accessible and motion optional. */
document.addEventListener('DOMContentLoaded',()=>{
 const scoring=document.querySelector('.g-scoring-panel');
 scoring?.querySelectorAll('.g-zone-panel').forEach(panel=>panel.hidden=panel.id!=='score-single');
 scoring?.querySelectorAll('button[data-score]').forEach(button=>button.addEventListener('click',()=>{
  const selected=button.dataset.score;scoring.dataset.score=selected;
  scoring.querySelectorAll('button[data-score]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  scoring.querySelectorAll('.g-zone-panel').forEach(panel=>panel.hidden=panel.id!=='score-'+selected);
 }));
 const player=document.querySelector('.g-throw-player');
 player?.querySelectorAll('.g-throw-panel').forEach(panel=>panel.hidden=panel.id!=='throw-0');
 player?.querySelectorAll('button[data-throw]').forEach(button=>button.addEventListener('click',()=>{
  const selected=button.dataset.throw;
  player.querySelectorAll('button[data-throw]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  player.querySelectorAll('.g-throw-panel').forEach(panel=>panel.hidden=panel.id!=='throw-'+selected);
 }));
});

/* Keep section landings flush with the fixed header and chapter bar. */
document.addEventListener('DOMContentLoaded',()=>{
 const root=document.querySelector('.dartman-know-dart'),menu=root?.querySelector('.g-chapters'),header=root?.querySelector('.u-ln');if(!root||!menu)return;
 const links=[...menu.querySelectorAll('a[href^="#"]')];const sections=links.map(a=>document.getElementById(a.hash.slice(1))).filter(Boolean);let offset=0,queued=false;
 function mark(){queued=false;let current=null;for(const s of sections)if(s.getBoundingClientRect().top<=offset+8)current=s;for(const a of links){if(a.hash==='#'+current?.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}}
 function measure(){document.documentElement.style.setProperty('--know-dart-local-height',(header?.getBoundingClientRect().height||0)+'px');offset=(header?.getBoundingClientRect().height||0)+menu.getBoundingClientRect().height;document.documentElement.style.setProperty('--know-dart-offset',offset+'px');mark()}
 const observer=new ResizeObserver(measure);observer.observe(menu);if(header)observer.observe(header);measure();
 addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(mark)}},{passive:true});
 const initialHash=location.hash;document.fonts.ready.then(()=>{measure();if(initialHash&&location.hash===initialHash){const target=document.getElementById(decodeURIComponent(initialHash.slice(1)));if(target&&root.contains(target))requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}))}});
});
