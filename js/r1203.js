document.addEventListener('DOMContentLoaded',()=>{
 const root=document.querySelector('body.r1203');if(!root)return;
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
