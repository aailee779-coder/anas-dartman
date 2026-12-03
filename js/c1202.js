document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('.u6-strips, #events .u6-cards, #news .u6-cards').forEach((list,index)=>{
  const section=list.closest('section');section.classList.add('c1202-pager');
  if(list.matches('.u6-strips')){section.classList.add('c1202-gallery');section.dataset.theme='light';}
  const items=[...list.children],size=3,pages=Math.ceil(items.length/size);let current=0;
  const controls=document.createElement('div');controls.className='c1202-controls';
  list.id ||= `collection-${index}`;
  const status=document.createElement('span');status.setAttribute('aria-live','polite');
  const show=()=>{items.forEach((item,i)=>item.hidden=Math.floor(i/size)!==current);status.textContent=`${current+1} / ${pages}`;};
  for(const [label,dir,glyph] of [['Previous',-1,'‹'],['Next',1,'›']]){
   const button=document.createElement('button');button.type='button';button.textContent=glyph;button.setAttribute('aria-label',`${label} ${list.matches('.u6-strips')?'gallery photos':'cards'}`);button.setAttribute('aria-controls',list.id);
   button.addEventListener('click',()=>{current=(current+dir+pages)%pages;show();});controls.append(button);if(dir<0)controls.append(status);
  }
  show();section.append(controls);
 });
 // Global News menu opens the dedicated third-level collection pages.
 document.querySelectorAll('a[href]').forEach(a=>{const map={'/anas-dartman/recommended/event/#events':'/anas-dartman/recommended/event/events/','/anas-dartman/recommended/event/#cases':'/anas-dartman/recommended/event/cases/','/anas-dartman/recommended/event/#news':'/anas-dartman/recommended/event/news/'};for(const [from,to] of Object.entries(map)){if(a.getAttribute('href').endsWith(from)&&!a.closest('.u-ln'))a.href=a.getAttribute('href').replace(from,to);}});
});
document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('[data-language]').forEach(select=>select.addEventListener('change',()=>{location.href=select.value+location.hash;}));
 const lang=document.documentElement.lang;
 const labels=lang==='ja'?['前のカード','次のカード','前の写真','次の写真']:lang==='zh-CN'?['上一页卡片','下一页卡片','上一页图片','下一页图片']:null;
 if(labels){['Previous cards','Next cards','Previous gallery photos','Next gallery photos'].forEach((text,i)=>document.querySelectorAll(`[aria-label="${text}"]`).forEach(el=>el.setAttribute('aria-label',labels[i])));}
});
