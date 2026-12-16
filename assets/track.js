/* Révision Joëlle · temps de révision et dernière activité (stockés sur l'appareil) */
(function(){
  var K='rjt:',act=Date.now(),H=document.documentElement;
  function g(k){try{return localStorage.getItem(K+k)}catch(e){return null}}
  function s(k,v){try{localStorage.setItem(K+k,v)}catch(e){}}
  function day(d){d=d||new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function add(k,n){s(k,(+g(k)||0)+n)}
  ['mousemove','keydown','touchstart','scroll','click'].forEach(function(e){addEventListener(e,function(){act=Date.now()},{passive:true})});
  setInterval(function(){
    if(document.visibilityState!=='visible'||Date.now()-act>120000)return;
    add('total',15);add('d:'+day(),15);if(H.dataset.rjSec)add('s:'+H.dataset.rjSec,15);
    if(H.dataset.rjTitle)s('last',JSON.stringify({t:H.dataset.rjTitle,sub:H.dataset.rjSub||'',href:H.dataset.rjHref||'',sec:H.dataset.rjSec||'',at:Date.now()}));
  },15000);
  window.RJT={get:g,day:day};
})();
/* compte à rebours des soutenances : <span data-countdown="AAAA-MM-JJ"> */
(function(){
  function run(){document.querySelectorAll('[data-countdown]').forEach(function(e){
    var p=e.dataset.countdown.split('-'),d=new Date(+p[0],p[1]-1,+p[2]),n=new Date();n.setHours(0,0,0,0);
    var k=Math.round((d-n)/864e5),m=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
    e.textContent=k===0?"C'est aujourd'hui · bonne chance !":k===1?'Demain · '+d.getDate()+' '+m[d.getMonth()]:k>1?'Dans '+k+' jours · '+d.getDate()+' '+m[d.getMonth()]:'Passée · '+d.getDate()+' '+m[d.getMonth()]+' '+d.getFullYear()})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
