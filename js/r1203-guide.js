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
