/* CAPA NAVIDAD · Perfumarte. Una sola línea: <script src="navidad.js">. Se saca la línea (o ACTIVA:false) y la web queda como estaba.
   No modifica ningún bloque: solo agrega adornos que no se pueden tocar (pointer-events:none). */
(function(){
var C={ACTIVA:true, guirnalda:true, arriba:false, barra:true, colgantes:true, fondo:true, bloques:true}, IMG=window.PXNAV_IMG||'img/', u=function(n){return 'url("'+new URL(IMG+n+'.webp?v=3',document.baseURI).href+'")'};
var css=`
.pxn{pointer-events:none!important;user-select:none}
html:not(.pxn-on) .pxn,html:not(.pxn-arriba) .pxn-g,html:not(.pxn-guirnalda) .pxn-m,html:not(.pxn-colgantes) .pxn-c,html:not(.pxn-bloques) .pxn-b{display:none!important}
.pxn-g{position:absolute;left:0;right:0;top:100%;margin-top:-12px;height:84px;z-index:2;filter:drop-shadow(0 5px 6px rgba(0,0,0,.3))}
.pxn-g i{position:absolute;inset:0;background:center top/360px 84px repeat-x}
.pxn-g i:nth-child(1){background-image:${u('guirnalda')}}
.pxn-g i:nth-child(2){background-image:${u('luces-a')};animation:pxnl 3.2s ease-in-out infinite}
.pxn-g i:nth-child(3){background-image:${u('luces-b')};animation:pxnl 3.2s -1.6s ease-in-out infinite}
@keyframes pxnl{50%{opacity:.25}}
.pxn-m{position:relative;height:56px;z-index:3}
.pxn-m i{position:absolute;left:0;right:0;top:-46px;height:160px;background:center top/480px 160px repeat-x}
.pxn-m i:nth-child(1){background-image:${u('gran')};filter:drop-shadow(0 5px 6px rgba(0,0,0,.3))}
.pxn-m i:nth-child(2){background-image:${u('gran-a')};animation:pxnl 3.2s ease-in-out infinite}
.pxn-m i:nth-child(3){background-image:${u('gran-b')};animation:pxnl 3.2s -1.6s ease-in-out infinite}
.pxa,.pxn-t{display:none}
html.pxn-on.pxn-barra .section-topbar.pxa-ok{position:relative;height:42px;padding:0;overflow:visible;z-index:4}
html.pxn-barra .pxa-ok .adbar-message{display:none!important}
html.pxn-barra .pxa-ok .social-icon{position:relative;z-index:3}
html.pxn-barra .pxa-ok .container-fluid{padding-top:2px}
html.pxn-barra .pxa{display:block;position:absolute;left:0;right:0;top:0;height:30px;overflow:hidden;z-index:2;line-height:30px;font-size:13px;font-weight:700;letter-spacing:.06em;white-space:nowrap}
.pxa-v{display:flex;width:max-content;animation:pxam linear infinite;will-change:transform}
.pxa-v>span{display:flex;flex:none}
.pxa a,.pxa b{color:#fff!important;text-decoration:none;display:inline-flex;align-items:center;font-weight:700}
.pxa svg{width:12px;height:12px;margin:0 22px;fill:#ffe2a3;flex:none}
@keyframes pxam{to{transform:translateX(-50%)}}
html.pxn-barra .pxn-t{display:block;position:absolute;left:0;right:0;bottom:-18px;height:34px;z-index:2}
.pxn-t i{position:absolute;inset:0;background:center top/192px 34px repeat-x}
.pxn-t i:nth-child(1){background-image:${u('tira')}}
.pxn-t i:nth-child(2){background-image:${u('tira-a')};animation:pxnl2 1.8s ease-in-out infinite}
.pxn-t i:nth-child(3){background-image:${u('tira-b')};animation:pxnl2 1.8s -.9s ease-in-out infinite}
@keyframes pxnl2{50%{opacity:0}}
@media(min-width:768px){html.pxn-barra .pxa{left:96px}}
.pxn-c{position:fixed;top:0;left:0;width:150px;height:225px;z-index:90;background:${u('esquina')} 0 0/100% 100% no-repeat;opacity:0;transition:opacity .35s;filter:drop-shadow(0 4px 5px rgba(0,0,0,.22))}
.pxn-c.der{left:auto;right:0;transform:scaleX(-1)}
html.pxn-bajo .pxn-c{opacity:1}
html.pxn-on.pxn-fondo body{background:#fff ${u('trama')} center 0/420px 420px!important}
html.pxn-on.pxn-fondo .section-featured-home .swiper-slide{background:#fff}
html.pxn-on.pxn-fondo .section-featured-home .swiper-container{background:#fff;box-shadow:0 0 16px 14px #fff}
html.pxn-on.pxn-fondo .section-featured-home h2{background:radial-gradient(ellipse 260px 100% at center,#fff 60%,rgba(255,255,255,0))}
html.pxn-on.pxn-fondo footer.js-hide-footer-while-scrolling{background-color:#e5e5e5!important}
.pxn-rama{position:absolute;top:0;right:0;width:260px;height:170px;background:${u('rama')} 0 0/100% 100% no-repeat;z-index:1}
.pxn-rama.izq{right:auto;left:0;transform:scaleX(-1)}
.pxn-nieve{position:absolute;left:0;right:0;top:-18px;height:40px;background:${u('nieve')} center top/480px 40px repeat-x;z-index:2;-webkit-mask-image:linear-gradient(transparent,#000 46%);mask-image:linear-gradient(transparent,#000 46%)}
@media(max-width:1300px){.pxn-c{width:104px;height:156px}.pxn-rama{width:200px;height:131px}}
@media(max-width:767px){
 .pxn-m{height:34px}.pxn-m i{top:-26px;height:96px;background-size:288px 96px}
 .pxn-g{height:50px;margin-top:-7px}.pxn-g i{background-size:215px 50px}
 .pxn-c{width:74px;height:111px}
 .pxn-rama{width:104px;height:68px}.pxn-rama.izq{display:none!important}
 .pxn-nieve{top:-12px;height:24px;background-size:290px 24px}
 html.pxn-on.pxn-fondo body{background-size:300px 300px!important}
}
@media(prefers-reduced-motion:reduce){.pxn-g i,.pxn-m i,.pxn-t i{animation:none!important}}
@media print{.pxn{display:none!important}}`;
function el(c,p,h){var e=document.createElement('div');e.className='pxn '+c;e.setAttribute('aria-hidden','true');if(h)e.innerHTML=h;p.appendChild(e);return e}
function pos(e){if(getComputedStyle(e).position==='static')e.style.position='relative'}
function va(){var r=document.documentElement;r.classList.toggle('pxn-on',C.ACTIVA);['guirnalda','arriba','barra','colgantes','fondo','bloques'].forEach(function(k){r.classList.toggle('pxn-'+k,C.ACTIVA&&C[k])})}
function arma(){
 if(document.getElementById('pxn-css'))return;
 var s=document.createElement('style');s.id='pxn-css';s.textContent=css;document.head.appendChild(s);
 var h=document.querySelector('.js-head-main');if(h){el('pxn-g',h,'<i></i><i></i><i></i>')}
 el('pxn-c',document.body);el('pxn-c der',document.body);
 var q=function(x){return document.querySelector(x)},f;
 var tb=q('.section-topbar'),am=tb&&tb.querySelector('.adbar-message'),tx=am&&am.textContent.replace(/\s+/g,' ').trim();
 if(tx){tb.classList.add('pxa-ok');var l=am.querySelector('a'),mk=function(oc){var e=document.createElement(l?'a':'b');if(l)e.href=l.href;e.textContent=tx;if(oc){e.tabIndex=-1;e.setAttribute('aria-hidden','true')}e.insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12z"/></svg>');return e};
  var cx=document.createElement('div'),v=document.createElement('div');cx.className='pxa';v.className='pxa-v';cx.appendChild(v);tb.appendChild(cx);
  var llena=function(){v.innerHTML='';var a=document.createElement('span');v.appendChild(a);a.appendChild(mk(0));va();var w=a.offsetWidth||380,n=Math.ceil(Math.max(innerWidth,600)/w)+1;for(var i=1;i<n;i++)a.appendChild(mk(1));var b=a.cloneNode(true);[].forEach.call(b.children,function(e){e.tabIndex=-1;e.setAttribute('aria-hidden','true')});v.appendChild(b);v.style.animationDuration=(w*n/45)+'s'};
  llena();var aw=innerWidth;addEventListener('resize',function(){if(innerWidth!==aw){aw=innerWidth;llena()}});
  el('pxn-t',tb,'<i></i><i></i><i></i>')}
 if(f=q('[data-store="home-slider"]')){var m=el('pxn-m',f.parentNode,'<i></i><i></i><i></i>');f.parentNode.insertBefore(m,f.nextSibling)}
 if(f=q('[data-store="banner-services"]')){pos(f);el('pxn-b pxn-nieve',f)}
 if(f=q('.perfumarte-proof-section')){pos(f);el('pxn-b pxn-nieve',f)}
 if(f=q('.perfumarte-faq-wrap > *')){pos(f);el('pxn-b pxn-rama izq',f)}
 if(f=q('.pf-fin')){pos(f);el('pxn-b pxn-rama',f)}
 function sc(){document.documentElement.classList.toggle('pxn-bajo',!h||h.getBoundingClientRect().bottom<60)}
 addEventListener('scroll',sc,{passive:true});sc();va();
}
window.PXNAV={set:function(k,v){C[k]=v;va()},get:function(k){return C[k]}};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',arma):arma();
})();
