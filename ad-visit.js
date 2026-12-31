/* Notes in the inquiry email whether someone came through one of our Google ads.
   Nothing is stored in the browser: the mark only travels in the links while they click through the site. */
(function(){
  var q;try{q=new URLSearchParams(location.search);}catch(e){return;}
  var ad=q.get('via')==='ad'||q.has('gclid')||q.has('gbraid')||q.has('wbraid');
  var f=document.getElementById('inq');
  if(f){var i=document.createElement('input');i.type='hidden';i.name='Google ad';i.value=ad?'Yes, came through a Google ad':'No ad click seen';f.appendChild(i);}
  if(!ad)return;
  function mark(ev){
    var a=ev.target.closest&&ev.target.closest('a[href]');if(!a)return;
    var u;try{u=new URL(a.href);}catch(e){return;}
    if(!/^https?:$/.test(u.protocol)||u.host!==location.host)return;
    if(u.pathname===location.pathname&&u.hash)return;
    u.searchParams.set('via','ad');a.href=u.href;
  }
  document.addEventListener('click',mark,true);
  document.addEventListener('auxclick',mark,true);
})();
