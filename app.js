// 统计：百度统计，和笔记共用一个站点，只在正式站计数
(function(){if(location.hostname!=='tiachen-design.github.io'||location.pathname.indexOf('/staging/')===0)return;window._hmt=window._hmt||[];var g=document.createElement('script');g.async=true;g.src='https://hm.baidu.com/hm.js?10054f580907fb6ebd8fbbef86bea088';document.head.appendChild(g)})();
{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const L=x=>x&&typeof x==='object'?`<span class="zh">${esc(x.zh)}</span><span class="en">${esc(x.en)}</span>`:esc(x);
const Z=x=>x&&typeof x==='object'?x.zh:x;
/* chapter renderer: window.CH = {sections:[{id,tag,title,desc,links:[[label,url]],parts:[{tag,title,items}],items:[[src,caption]]}], two:bool} */
const host=$('#chapter');
if(host&&window.CH){
  const ext='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3h7v7M13 3 4 12"/></svg>';
  const fig=(it,i)=>it.strip!==undefined
    ? `<div class="strip rv"><div><b>${L(it.strip.t)}</b><p>${L(it.strip.d)}</p></div>${it.strip.btn?`<a class="btn solid" href="${esc(it.strip.btn[1])}" target="_blank" rel="noopener">${L(it.strip.btn[0])}${ext}</a>`:''}</div>`
    : it.embed!==undefined
    ? `<figure class="slide live rv"><div class="livecap"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g transform="translate(0 24) scale(1 -1)"><path d="M22 14a8 8 0 0 1-8 8"/><path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1"/><path d="M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10"/><path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g></svg>${L({zh:"可操作",en:"Interactive"})}</div><div class="frame"><iframe data-src="${esc(it.embed)}" title="${esc(Z(it.cap)||'')}"></iframe></div></figure>`
    : it.video!==undefined
    ? `<div class="vslot rv">${it.video?`<video src="${esc(it.video)}" controls preload="metadata"></video>`:`<div><b>${L({zh:'视频位',en:'Video'})}</b><br>${L(it.cap)}</div>`}</div>`
    : /\.mp4$|^data:video/.test(it[0])
    ? `<figure class="slide anim rv${it[2]==='wide'?' wide':''}${i%2?' d1':''}"><div class="frame"><video muted loop playsinline preload="none" poster="${esc(it[3]||it[0].replace(/\.mp4$/,'.jpg'))}" src="${esc(it[0])}" aria-label="${esc(Z(it[1])||'')}"></video><span class="animtag">${L({zh:'动效',en:'Motion'})}</span></div></figure>`
    : `<figure class="slide rv${it[2]==='wide'?' wide':''}${i%2?' d1':''}"><div class="frame"><img loading="lazy" decoding="async" ${/^img\/.+\.(jpe?g|png)$/.test(it[0])?`src="${esc(it[0].replace(/\.(jpe?g|png)$/,'@m.jpg'))}" data-full="${esc(it[0])}"`:`src="${esc(it[0])}"`} alt="${esc(Z(it[1])||'')}"></div></figure>`;
  const grid=(items,two)=>{let n=0;return `<div class="slides${(window.CH.two||two)?' two':''}">${items.map(it=>fig(it,it.strip!==undefined||it.embed!==undefined||it.video!==undefined?n:n++)).join('')}</div>`};
  host.innerHTML=window.CH.sections.map(s=>`<section class="case" id="${esc(s.id)}"><div class="wrap">
    ${s.nohead?"":`<div class="case-head"><div class="rv"><small>${L(s.tag)}</small><h2>${L(s.title)}</h2>${s.desc?`<p>${L(s.desc)}</p>`:''}</div>
    ${s.links&&s.links.length?`<div class="links rv d1">${s.links.map(l=>`<a class="btn" href="${esc(l[1])}" target="_blank" rel="noopener">${L(l[0])}${ext}</a>`).join('')}</div>`:''}</div>`}
    ${s.items?grid(s.items,s.two):''}
    ${(s.parts||[]).map(p=>`<div class="part rv"><small>${L(p.tag)}</small><b>${L(p.title)}</b><span>${p.items.filter(x=>x.video===undefined&&x.strip===undefined&&x.embed===undefined).length} ${L({zh:'页',en:'pages'})}</span></div>${grid(p.items,p.two)}`).join('')}
  </div></section>`).join('');
}

/* lazy embeds */
{const fr=[...$$('iframe[data-src]')];if(fr.length){const go=t=>{if(!t.getAttribute('src'))t.src=t.dataset.src};if('IntersectionObserver' in window){const lo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){go(e.target);lo.unobserve(e.target)}}),{rootMargin:'2400px 0px'});fr.forEach(f=>lo.observe(f));const seq=()=>{const t=fr.find(f=>!f.getAttribute('src'));if(!t)return;go(t);let d=0;const n=()=>{if(d)return;d=1;setTimeout(seq,200)};t.addEventListener('load',n,{once:true});setTimeout(n,5000)};addEventListener('load',()=>setTimeout(seq,600),{once:true})}else fr.forEach(go)}}
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(el=>io.observe(el));

/* counters */
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,to=+el.dataset.to,suf=el.dataset.suf||'',t0=performance.now();
  const tick=t=>{const k=Math.min(1,(t-t0)/1400),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=v+suf;if(k<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}),{threshold:.6});
$$('[data-to]').forEach(el=>co.observe(el));

/* curtain transitions */
requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add('ready')));
window.addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('leaving')});
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');if(!a||a.target||e.metaKey||e.ctrlKey)return;
  const h=a.getAttribute('href');if(!/\.html(#.*)?$/.test(h))return;const u=new URL(h,location.href);if(u.pathname===location.pathname){if(u.hash){e.preventDefault();const t=document.querySelector(u.hash);if(t)t.scrollIntoView({behavior:'smooth'});history.replaceState(null,'',u.hash)}return}
  e.preventDefault();const c=$('.curtain');if(c){c.style.setProperty('--cc',a.dataset.color||'');const s=$('span',c);if(s)s.textContent=(document.documentElement.dataset.lang==='en'&&a.dataset.labelEn)||a.dataset.label||'';const LG={'osl.html':'img/me/wm-osl.svg','pingan.html':'img/me/wm-pingan.png'}[(a.getAttribute('href')||'').split('#')[0]];if(s&&LG)s.innerHTML='<img src="'+LG+'" alt="'+(a.dataset.label||'')+'">';}
  const touch=matchMedia('(hover:none)').matches;if(touch){document.body.classList.add('leaving');setTimeout(()=>location.href=h,30);return}document.body.classList.add('leaving');setTimeout(()=>location.href=h,560);
});

/* presenter / lightbox */
const lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-label','演示模式');
lb.innerHTML='<header><b class="t"></b><button class="x" aria-label="关闭">关闭 Esc</button></header><div class="stage"></div><footer><button class="p" aria-label="上一页">←</button><span class="n mono"></span><button class="nx" aria-label="下一页">→</button></footer><div class="prog"></div>';
document.body.appendChild(lb);
let list=[],idx=0;
const show=(i,dir=1)=>{idx=(i+list.length)%list.length;const im=list[idx];$('.stage',lb).innerHTML=im.tagName==='IFRAME'?`<iframe class="lv ${dir<0?'back':''}" src="${esc(im.getAttribute('src')||im.dataset.src)}" title="live"></iframe>`:im.tagName==='VIDEO'?`<video class="${dir<0?'back':''}" src="${esc(im.currentSrc||im.src)}" autoplay muted loop playsinline controls></video>`:`<img class="${dir<0?'back':''}" src="${esc(im.currentSrc||im.src)}" data-full="${esc(im.dataset.full||'')}" alt="">`;$('.t',lb).textContent=(im.tagName==='IFRAME'?'LIVE':im.tagName==='VIDEO'?(im.getAttribute('aria-label')||''):(document.documentElement.dataset.lang==='en'&&im.closest('figure')&&$('.en',im.closest('figure'))?$('.en',im.closest('figure')).textContent:im.alt))||'';$('.n',lb).textContent=`${idx+1} / ${list.length}`;$('.prog',lb).style.width=((idx+1)/list.length*100)+'%'};
const open=i=>{list=$$('.slide img, .slide video, .slide.live iframe');if(!list.length)return;lb.classList.add('open');document.body.style.overflow='hidden';show(i||0)};
const close=()=>{lb.classList.remove('open');document.body.style.overflow='';const im=list[idx];if(im)im.scrollIntoView({block:'center'})};
document.addEventListener('click',e=>{const f=e.target.closest('.slide:not(.live)');if(f){const m=$('img,video',f);if(!m)return;const all=$$('.slide img, .slide video, .slide.live iframe');open(Math.max(0,all.indexOf(m)))}});
$$('[data-present]').forEach(b=>b.addEventListener('click',()=>open(0)));
$('.x',lb).onclick=close;$('.p',lb).onclick=()=>show(idx-1,-1);$('.nx',lb).onclick=()=>show(idx+1);
$('.stage',lb).addEventListener('click',e=>{if(e.target===e.currentTarget)close()});
document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();show(idx+1)}if(e.key==='ArrowLeft')show(idx-1,-1)});
let sx=0;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)d<0?show(idx+1):show(idx-1,-1)});

/* language switch */
const setL=l=>{document.documentElement.dataset.lang=l;try{localStorage.setItem('lang',l)}catch(e){}$$('.lsw button').forEach(b=>b.classList.toggle('on',b.dataset.l===l));document.documentElement.lang=l==='en'?'en':'zh-CN'};
$$('.lsw button').forEach(b=>b.addEventListener('click',()=>setL(b.dataset.l)));setL(document.documentElement.dataset.lang||'zh');

/* active nav on scroll */
const navs=$$('.bar nav a[href^="#"]');
if(navs.length){const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)navs.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});navs.forEach(a=>{const t=$(a.getAttribute('href'));if(t)so.observe(t)})}
}

['img/me/wm-osl.svg','img/me/wm-pingan.png'].forEach(u=>{const i=new Image();i.src=u});

/* 页脚二维码放大 */
document.addEventListener('click',e=>{const b=e.target.closest('.sf-qb');if(!b)return;let z=document.querySelector('.qrz');if(!z){z=document.createElement('div');z.className='qrz';z.innerHTML='<img src="img/me/qr.png" alt="微信二维码">';z.addEventListener('click',()=>z.classList.remove('on'));document.body.appendChild(z)}requestAnimationFrame(()=>z.classList.add('on'))});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const z=document.querySelector('.qrz.on');if(z)z.classList.remove('on')}});

;(function(){var go=function(){var vs=document.querySelectorAll('figure.anim video');if(!vs.length)return;
if(!('IntersectionObserver' in window)){vs.forEach(function(v){v.preload='auto';v.play().catch(function(){})});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){if(v.preload!=='auto')v.preload='auto';v.play().catch(function(){})}else{v.pause()}})},{threshold:.35});
vs.forEach(function(v){io.observe(v)})};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(go,50)});else setTimeout(go,50)})();
/* look-ahead: start images and videos ~3 screens before they scroll in */
;(function(){var go=function(){if(!('IntersectionObserver' in window))return;var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;if(t.tagName==='IMG')t.loading='eager';else if(t.preload!=='auto')t.preload='auto';o.unobserve(t)}})},{rootMargin:'2600px 0px'});document.querySelectorAll('.slide img[loading=lazy], figure.anim video').forEach(function(x){o.observe(x)})};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(go,60)});else setTimeout(go,60)})();

/* desktop: show light image first, then swap in the sharp one near the viewport, two at a time */
;(function(){var go=function(){if(innerWidth<=900||!('IntersectionObserver' in window))return;var q=[],busy=0;
var pump=function(){while(busy<2&&q.length){var im=q.shift();if(!im.dataset.full||im.dataset.up)continue;im.dataset.up=1;busy++;var p=new Image();p.decoding='async';p.onload=function(t){return function(){t.src=t.dataset.full;busy--;pump()}}(im);p.onerror=function(){busy--;pump()};p.src=im.dataset.full}};
var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){o.unobserve(e.target);var im=e.target;var add=function(){q.push(im);q.sort(function(a,b){return Math.abs(a.getBoundingClientRect().top)-Math.abs(b.getBoundingClientRect().top)});pump()};im.complete?add():im.addEventListener('load',add,{once:true})}})},{rootMargin:'900px 0px'});
document.querySelectorAll('img[data-full]').forEach(function(x){o.observe(x)})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(go,80)});else setTimeout(go,80)})();

/* lightbox: show the loaded image at once, fitted, then swap in the full one when it has fully downloaded */
;(function(){var st=document.querySelector('.lb .stage');if(!st)return;
var fit=function(img){var w=img.naturalWidth,h=img.naturalHeight;if(!w||!h)return;var r=st.getBoundingClientRect();var s=Math.min(r.width/w,r.height/h);img.style.width=Math.round(w*s)+'px';img.style.height=Math.round(h*s)+'px'};
new MutationObserver(function(){var img=st.querySelector('img');if(!img||img.dataset.seen)return;img.dataset.seen=1;
var go=function(){fit(img);var f=img.dataset.full;if(f&&img.getAttribute('src')!==f){var p=new Image();p.onload=function(){if(img.isConnected)img.src=f};p.src=f}};
img.complete&&img.naturalWidth?go():img.addEventListener('load',go,{once:true})}).observe(st,{childList:true});
addEventListener('resize',function(){var img=st.querySelector('img');if(img)fit(img)})})();
