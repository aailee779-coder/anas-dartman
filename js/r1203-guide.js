/* Keep the original scoring GIFs, with a still canvas for reduced-motion users. */
document.addEventListener('DOMContentLoaded',()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 if(!reduce.matches)return;
 document.querySelectorAll('.r1203-guide img.kg-board-animation').forEach(image=>{
  const freeze=()=>{
   if(!image.naturalWidth)return;
   const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;canvas.className='kg-paused-animation';
   canvas.setAttribute('role','img');canvas.setAttribute('aria-label',image.alt.replace(/ animation$/,''));
   const ctx=canvas.getContext('2d');if(!ctx)return;ctx.drawImage(image,0,0);image.after(canvas);image.hidden=true;
  };
  if(image.complete)freeze();else image.addEventListener('load',freeze,{once:true});
 });
});
