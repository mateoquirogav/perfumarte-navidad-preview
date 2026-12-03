/* Solo del mockup: carruseles y preguntas sin los scripts de la tienda + tablero de prueba. No va a la web real. */
(function(){
addEventListener('click',function(e){var a=e.target.closest('a,button,input[type=submit]');if(a&&!a.closest('#pxm'))e.preventDefault()},true);
addEventListener('submit',function(e){e.preventDefault()},true);
document.querySelectorAll('video').forEach(function(v){v.muted=true;v.loop=true;v.playsInline=true;v.play&&v.play().catch(function(){})});
document.querySelectorAll('.js-home-slider,.js-home-slider-mobile').forEach(function(s){
 var w=s.querySelector('.swiper-wrapper'),i=0;s.querySelectorAll('.swiper-slide-duplicate').forEach(function(d){d.remove()});
 var n=w.children.length;[].forEach.call(w.children,function(c){c.style.cssText='width:100%;flex:0 0 100%;opacity:1;transform:none'});
 var b=s.querySelectorAll('.swiper-pagination-bullet');
 function go(k){i=(k+n)%n;w.style.cssText='transform:translateX('+(-100*i)+'%);transition:transform .5s;display:flex';b.forEach(function(x,j){x.classList.toggle('swiper-pagination-bullet-active',j==i)})}
 go(0);if(n>1)setInterval(function(){go(i+1)},5000);
 var z=s.parentNode;z.addEventListener('click',function(e){if(e.target.closest('[class*=swiper-button-next],[class*=-next]:not(.swiper-slide)'))go(i+1);else if(e.target.closest('[class*=swiper-button-prev],[class*=-prev]:not(.swiper-slide)'))go(i-1)})});
document.querySelectorAll('.js-swiper-featured,.js-swiper-new').forEach(function(s){
 s.querySelectorAll('.swiper-slide-duplicate').forEach(function(d){d.remove()});var w=s.querySelector('.swiper-wrapper');
 w.style.cssText='transform:none;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none';
 [].forEach.call(w.children,function(c){c.style.cssText='flex:0 0 '+(innerWidth<768?'68%':'25%')+';width:auto;scroll-snap-align:start'});
 (s.closest('section')||s).addEventListener('click',function(e){var d=e.target.closest('[class*=-next]:not(.swiper-slide)')?1:e.target.closest('[class*=-prev]:not(.swiper-slide)')?-1:0;if(d)w.scrollBy({left:d*w.clientWidth/(innerWidth<768?1:4),behavior:'smooth'})})});
document.querySelectorAll('.perfumarte-faq-question').forEach(function(q){q.addEventListener('click',function(){var i=q.parentNode,a=i.querySelector('.perfumarte-faq-answer'),o=i.classList.toggle('active');a.style.maxHeight=o?a.scrollHeight+'px':'0px'})});
var P=[['guirnalda','Guirnalda'],['arriba','Guirnalda arriba'],['barra','Barra de anuncio'],['colgantes','Colgantes'],['fondo','Fondo'],['bloques','Nieve y ramas']];
var d=document.createElement('div');d.id='pxm';
d.innerHTML='<style>#pxm{position:fixed;left:12px;bottom:12px;z-index:2147483646;background:#fff;color:#0e2f3a;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.28);font:600 13px Poppins,Montserrat,sans-serif;padding:10px 12px}@media(max-width:767px){#pxm{bottom:112px;left:8px}}#pxm label{display:flex;align-items:center;gap:8px;margin:0;padding:7px 0;cursor:pointer;min-height:34px}#pxm input{appearance:none;-webkit-appearance:none;width:38px;height:22px;border-radius:11px;background:#c5ced1;position:relative;margin:0;flex:none;cursor:pointer}#pxm input:after{content:"";position:absolute;width:18px;height:18px;border-radius:50%;background:#fff;left:2px;top:2px;transition:left .15s}#pxm input:checked{background:#c98a3a}#pxm input:checked:after{left:18px}#pxm div{border-top:1px solid #e4e9eb;margin-top:4px;padding-top:4px}#pxm button{border:0;background:none;font:inherit;color:#0e4856;text-decoration:underline;padding:6px 0;cursor:pointer}#pxm div[hidden]{display:none}</style><label><input type="checkbox" data-k="ACTIVA" checked>Navidad</label><button type="button">Elegir adornos</button><div hidden>'+P.map(function(p){return '<label><input type="checkbox" data-k="'+p[0]+'"'+(p[0]=='arriba'?'':' checked')+'>'+p[1]+'</label>'}).join('')+'</div>';
document.body.appendChild(d);
d.querySelector('button').onclick=function(){var x=d.querySelector('div');x.hidden=!x.hidden;this.textContent=x.hidden?'Elegir adornos':'Cerrar'};
d.addEventListener('change',function(e){PXNAV.set(e.target.dataset.k,e.target.checked)});
var was=innerWidth<768;addEventListener('resize',function(){if((innerWidth<768)!=was)location.replace('index.html')});
})();
