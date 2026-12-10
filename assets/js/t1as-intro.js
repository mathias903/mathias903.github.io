/* Logo T1as : intro animée (une fois par onglet) + clignotement dégradé */
(function(){
  var d=document.documentElement, on=false;
  try{ on=!sessionStorage.getItem('t1asIntro') && !matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){}
  if(on){ d.classList.add('splash-on'); try{ sessionStorage.setItem('t1asIntro','1'); }catch(e){} }

  document.addEventListener('DOMContentLoaded',function(){
    var logos=document.querySelectorAll('.brand img');
    for(var i=0;i<logos.length;i++){
      var b=document.createElement('b'); b.className='logo-hover'; b.setAttribute('aria-hidden','true'); b.innerHTML='<b></b>';
      logos[i].insertAdjacentElement('afterend',b);
    }
    if(!on) return;
    var target=logos[0];
    var ov=document.createElement('div'); ov.className='splash'; ov.setAttribute('aria-hidden','true');
    ov.innerHTML='<div class="splash-logo"><span class="splash-glow"><span class="splash-mark"></span><img class="splash-real" alt=""></span></div>';
    if(target) ov.querySelector('.splash-real').src=target.src;
    document.body.appendChild(ov); d.classList.add('splash-ready'); d.style.overflow='hidden';
    var big=ov.querySelector('.splash-glow'), done=false, t;
    function end(){ ov.remove(); d.classList.remove('splash-on'); d.style.overflow=''; }
    function fly(){
      if(done) return; done=true; clearTimeout(t);
      if(!target){ end(); return; }
      var a=big.getBoundingClientRect(), r=target.getBoundingClientRect(), s=r.height/a.height;
      var dx=(r.left+r.width/2)-(a.left+a.width/2), dy=(r.top+r.height/2)-(a.top+a.height/2);
      ov.classList.add('go');
      big.style.transform='translate('+dx+'px,'+dy+'px) scale('+s+')';
      setTimeout(function(){ target.classList.add('arrived'); ov.classList.add('out'); d.style.overflow=''; setTimeout(end,50); },1400);
    }
    ov.addEventListener('click',function(){ setTimeout(fly,0); });
    window.addEventListener('load',function(){ t=setTimeout(fly,2000); });
    setTimeout(fly,5500);
  });
})();
