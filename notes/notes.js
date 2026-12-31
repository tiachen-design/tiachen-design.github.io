// 章节目录：新增章节只改这里（由 notes-src/outline.py 和 en.py 生成）。字段：[编号, 文件名, 标题, 一句话, 是否写完, 短名]
window.NOTES={"parts": [{"k": "序", "t": "序", "d": "开始之前，先聊两件事。", "items": [["01", "prologue", "开始之前", "一个做了十来年设计系统的人，在 AI 的浪里找块石头站一站", true, "开始之前"], ["02", "still-needed", "AI 来了，谁还被需要", "在这片浪里，你我都不过是一朵浪花", true, "谁还被需要"]]}, {"k": "二", "t": "设计系统的基础概念", "d": "从一本书讲起，再把字体、色彩、图标、组件、规范、维护一个个拿出来。每个都分两半写：它原来是什么，到了 AI 这儿该怎么做。", "items": [["03", "perceptual-functional", "一切的源头：感知模式与功能模式", "一本旧书，讲的是设计系统的第一性原理", true, "一切的源头"], ["04", "tokens", "Token：设计稿和代码说同一种话", "每一个颜色、字号、圆角，都是体系里的标准零件", true, "Token"], ["05", "typography", "字体", "选字体像选室友，要长期相处，别只看第一眼", true, "字体"], ["06", "color", "色彩：从色值到意图", "给颜色起个用途名，AI 就知道它是干什么的", true, "色彩"], ["07", "icons", "图标", "一个图标库最怕的，是每个人都在往里画新的", true, "图标"], ["08", "components", "组件与变体", "变体做多了会爆炸，做少了不够用，中间那条线很窄", true, "组件"], ["09", "ai-readable", "规范文档：组件管不到的地方", "组件之间怎么组合、放在页面哪里、留多少白，要靠规范", true, "规范文档"], ["10", "tools", "推动落地：原则、工具和 AI", "设计系统推不下去，就是一份很厚的文档", true, "推动落地"], ["11", "governance", "走查与维护：设计系统怎么活下去", "设计系统最常见的死法：做完了，没人管", true, "走查与维护"]]}, {"k": "三", "t": "AI 设计系统工作流", "d": "一个人怎么带着 AI 做设计系统：先分清人和 AI 的边界，再把标准写成 Skill，然后一个人带一支 AI 队伍协同，最后从设计直接交付到代码。", "items": [["12", "what-changed", "人和 AI 的边界", "哪些交给 AI，哪些人自己留着", true, "人和 AI 的边界"], ["13", "skills", "建立标准：把规矩写成 Skill", "AI 照着做、做完能自查的那份说明", true, "建立标准"], ["14", "agent-team", "高效协同：一个人，一支队伍", "派活、跟进、验收，其实就是项目管理", true, "高效协同"], ["15", "design-to-code", "交付：从设计直接到代码", "设计和代码同源，组件库可以由设计来做", true, "交付到代码"]]}, {"k": "四", "t": "这些年沉淀下来的思维", "d": "结构化、表格化、可视化。不只用在设计系统上，这些年做什么都靠它们。", "items": [["16", "structured-thinking", "结构化思维：一个不会过时的思维习惯", "脑子一团乱的时候，先别急着想细节，先找结构", true, "结构化思维"], ["17", "table-thinking", "表格化思维：一张表能解决大半", "表格到底是什么，什么时候该做一张，怎么做好", true, "表格化思维"], ["18", "visual-thinking", "可视化思维：让人一眼看懂", "把关系变成位置，让人一眼看懂", true, "可视化思维"]]}, {"k": "五", "t": "番外：用 AI 解决身边的小事", "d": "跑个题。每篇讲起因、思路、我是怎么做的，再给一个拿走就能用的模板或小工具。", "items": [["19", "meeting-notes", "会议纪要这件小事", "AI 记得全，人要抓得准", true, "会议纪要"], ["20", "start-page", "浏览器的起始页", "我的浏览器我做主", true, "浏览器起始页"], ["21", "online-portfolio", "打工人卷得飞起的作品集", "在线作品集，只是把图放到线上吗？", false, "在线作品集"], ["22", "ledger", "打工人的这笔账", "打工这么多年，赚了多少、花在哪、存下多少，大多数人答不上来", false, "打工人的这笔账"], ["23", "car-service", "4S 店售后的一笔账", "手写登记、口头交接、月底对不上账，一张表能解决大半", false, "4S 店售后的账"]]}, {"k": "六", "t": "后记", "d": "写在最后：一篇低谷，一篇高光。", "items": [["24", "awkward-moments", "那些脚趾扣地的时刻", "回头看，最尴尬的时候，往往是长得最快的时候", false, "脚趾扣地的时刻"], ["25", "those-years", "那些闪闪发光的日子", "一群人没日没夜，傻傻地发着光", true, "闪闪发光的日子"]]}, {"k": "附", "t": "附录", "d": "查资料用，和一份拿走就能用的工作包。", "items": [["26", "resources", "资料库", "对做设计系统有启发的书、设计系统和网站", true, "资料库"], ["27", "open-system", "拿走就能用：一个人带 AI 维护设计系统的工作包", "要不要开源一整套组件库，以及我打算开源什么", true, "工作包"]]}]};
window.NOTES_EN={"parts": [{"k": "序", "t": "Preface", "d": "Before we begin, two things first.", "items": [["01", "prologue", "Before we begin", "Someone who has worked on design systems for ten years, looking for a rock to stand on in the AI tide", true, "Before we begin"], ["02", "still-needed", "AI is here. Who’s still needed?", "In this tide, you and I are just a spray of foam", true, "Who’s still needed?"]]}, {"k": "二", "t": "Design system fundamentals", "d": "Starting from one book, then type, colour, icons, components, guidelines and maintenance one by one. Each in two halves: what it was, and how to do it now that AI is here.", "items": [["03", "perceptual-functional", "Where it all started: perceptual and functional patterns", "An old book about the first principles of design systems", true, "Where it started"], ["04", "tokens", "Tokens: design and code speak the same language", "Colour, type, radius, spacing and shadow: five kinds of variables, same names on both sides", true, "Tokens"], ["05", "typography", "Type", "Choosing a typeface is like choosing a flatmate: you’ll live together a long time, so don’t judge on first sight", true, "Type"], ["06", "color", "Colour: from values to intent", "Give a colour a purpose name, and AI knows what it’s for", true, "Colour"], ["07", "icons", "Icons", "The worst thing for an icon library is everyone drawing new ones into it", true, "Icons"], ["08", "components", "Components and variants", "Too many variants and they explode; too few and they don’t cover enough. The line in between is thin", true, "Components"], ["09", "ai-readable", "Guidelines: written for people, and for AI", "People understand “leave some breathing room”. AI doesn’t", true, "Guidelines"], ["10", "governance", "Audits and maintenance: how a design system survives", "The most common way a design system dies: it gets finished, and nobody looks after it", true, "Audits & maintenance"], ["11", "tools", "Tools: make following the system easier than not", "A small team with no product manager built a set of internal tools", true, "Tools"]]}, {"k": "三", "t": "AI design system workflow", "d": "Lead AI like a new colleague: divide the work, hand over the handbook, dispatch and track, then deliver to code.", "items": [["12", "what-changed", "Divide the work first: what goes to AI, what stays with you", "The principles held; the division of labour changed", true, "Divide the work"], ["13", "skills", "Give AI an employee handbook", "Skills: writing the system’s rules as instructions AI can work from", true, "Handbook"], ["14", "agent-team", "One person, one team", "Dispatch, follow-up, acceptance: it’s project management", true, "One person, one team"], ["15", "design-to-code", "From design to code", "Design and code from one source; designers can build the component library", true, "Design to code"]]}, {"k": "四", "t": "Habits of thought from these years", "d": "Structured, table and visual thinking. Not just for design systems; I’ve leaned on them for everything.", "items": [["16", "structured-thinking", "Structured thinking: a habit that won’t go out of date", "When your head is a mess, don’t rush into details; find the structure first", true, "Structured thinking"], ["17", "table-thinking", "Table thinking: one sheet solves most of it", "From what to pack for a trip, to a complex project, to letting AI build the table", true, "Table thinking"], ["18", "visual-thinking", "Visual thinking: understood at a glance", "A picture beats ten sentences, if it’s the right picture", true, "Visual thinking"]]}, {"k": "五", "t": "Extras: small everyday things", "d": "A detour. Each covers why, the idea, how I did it, and a template or small tool to take away.", "items": [["19", "meeting-notes", "The small matter of meeting notes", "AI remembers everything; people have to catch what matters", true, "Meeting notes"], ["20", "start-page", "A start page for my browser", "My browser, my rules", true, "Browser start page"], ["21", "online-portfolio", "The portfolio every worker grinds on", "Is an online portfolio just pictures put online?", false, "Online portfolio"], ["22", "ledger", "The worker’s ledger", "After years of work, how much came in, where it went, what’s left: most people can’t say", false, "The worker’s ledger"], ["23", "car-service", "A dealership’s after-sales books", "Handwritten logs, verbal handovers, books that never balance. One sheet fixes most of it", false, "Dealership books"]]}, {"k": "六", "t": "Afterword", "d": "At the very end: one low, one high.", "items": [["24", "awkward-moments", "Moments I wanted to vanish", "Looking back, the most awkward moments were often when I grew fastest", false, "Moments to vanish"], ["25", "those-years", "Those shining days", "A group of people working day and night, glowing a little foolishly", true, "Those shining days"]]}, {"k": "附", "t": "Appendix", "d": "For reference, plus a kit to take away.", "items": [["26", "resources", "Library", "Books, design systems and sites that inspired my design-system work", true, "Library"], ["27", "open-system", "Take it and go: a kit for one person and AI to maintain a design system", "A sample design system built from scratch, plus the whole way of maintaining it (to do)", true, "Work kit"]]}]};
(function(){
 const EN=/\/notes\/en\//.test(location.pathname);
 const N=EN?window.NOTES_EN:window.NOTES, here=document.body.dataset.page||'';
 const L=EN?{name:'Tia’s Notes',toc:'Contents',prev:'← Previous',next:'Next →',start:'← Back to start',sw:'中文',swT:'切换到中文'}:{name:'Tia 的笔记',toc:'目录',prev:'← 上一篇',next:'下一篇 →',start:'← 回到开头',sw:'EN',swT:'Switch to English'};
 const other=(EN?'../':'en/')+(here?here+'.html':'');
 const C={'序':['#B7C0CC','#8E99A8'],'一':['#5C95FF','#0A55D0'],'二':['#8DBBFF','#3D7BEB'],'三':['#A8DE7E','#5DAE3A'],'四':['#FFD86B','#E9AE1C'],'五':['#9FD3FF','#4FA3E6'],'六':['#C9B8F5','#8C6FE0'],'附':['#B7C0CC','#8E99A8']};
 const IC={prologue:'feather','still-needed':'help-circle','perceptual-functional':'eye',color:'palette',typography:'typography',icons:'icons','what-changed':'compass',components:'components','ai-readable':'file-description',governance:'tool',skills:'wand',tokens:'puzzle',tools:'rocket','agent-team':'users','design-to-code':'code','open-system':'brand-open-source','car-service':'car',ledger:'coin','online-portfolio':'briefcase','start-page':'layout-dashboard',resources:'books','structured-thinking':'hierarchy','table-thinking':'table','visual-thinking':'presentation-analytics','meeting-notes':'notes','awkward-moments':'mood-confuzed','those-years':'sun'};
 if(!document.getElementById('ti-css')){const l=document.createElement('link');l.id='ti-css';l.rel='stylesheet';l.href='https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.19.0/dist/tabler-icons.min.css';document.head.appendChild(l)}
 const flat=[];N.parts.forEach(p=>p.items.forEach(i=>flat.push([...i,p])));
 const cur=flat.find(i=>i[1]===here);
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 // 正式站只公开这几页，其余显示「还在写」；测试版和本地预览照常显示草稿
 const PUB=['','prologue','still-needed','structured-thinking','resources'];
 const DRAFT=/\/staging\//.test(location.pathname)||/^(localhost|127\.0\.0\.1|)$/.test(location.hostname);
 const isPub=s=>PUB.includes(s);
 // 统计：百度统计（BD 填站点代码，hm.js? 后面那串），只在正式站计数
 const BD='10054f580907fb6ebd8fbbef86bea088';
 window._hmt=window._hmt||[];
 const count=(cat,label)=>{try{window._hmt.push(['_trackEvent',cat,label,here||'home'])}catch(e){}};
 if(BD&&!DRAFT){const g=document.createElement('script');g.async=true;g.src='https://hm.baidu.com/hm.js?'+BD;document.head.appendChild(g)}
 const hero=document.querySelector('.hero');if(hero&&!hero.querySelector('.mesh')){const m=document.createElement('div');m.className='mesh';m.setAttribute('aria-hidden','true');m.innerHTML=[1,2,3,4,5,6,7].map(n=>`<div class="blob b${n}"></div>`).join('');hero.prepend(m)}
 const sw=`<a class="lang" href="${other}" title="${L.swT}" lang="${EN?'zh':'en'}">${L.sw}</a>`;
 const side=document.createElement('nav');side.className='side';
 let h=`<div class="top"><a class="home" href="./"><b class="mk" aria-hidden="true"></b>${L.name}</a>${sw}</div>`;
 N.parts.forEach(p=>{const c=C[p.k]||C['序'];const solo=p.items.length===1&&(p.items[0][2]===p.t||p.items[0][5]===p.t);
  h+=`<div class="grp">${solo?'':`<div class="gl">${p.t}</div>`}`;
  let shown=0,hid=0;
  p.items.forEach(i=>{const keep=DRAFT||isPub(i[1])||i[1]===here||shown<3;if(keep)shown++;else hid++;
   h+=`<a class="it${i[1]===here?' on':''}${(DRAFT?i[4]:isPub(i[1]))?' ok':''}${!DRAFT&&!isPub(i[1])?' wip':''}${keep?'':' hid'}" href="${i[1]}.html"><i class="ti ti-${IC[i[1]]||'file'}" aria-hidden="true"></i><span>${i[5]||i[2]}</span></a>`});
  if(hid)h+=`<button type="button" class="more" title="${EN?'Show all':'展开全部'}">···</button>`;
  h+='</div>'});
 side.innerHTML=h;document.body.prepend(side);
 side.querySelectorAll('.more').forEach(b=>b.onclick=()=>{b.parentElement.querySelectorAll('.hid').forEach(a=>a.classList.remove('hid'));b.remove()});
 // 点侧栏跳页后，侧栏停在原来的位置，不跳回顶部
 try{const y=sessionStorage.getItem('notes-side-y');if(y!==null)side.scrollTop=+y;
  const on=side.querySelector('a.it.on');if(on){const r=on.getBoundingClientRect(),sr=side.getBoundingClientRect();if(r.top<sr.top||r.bottom>sr.bottom)on.scrollIntoView({block:'center'})}}catch(e){}
 side.addEventListener('click',e=>{if(e.target.closest('a'))try{sessionStorage.setItem('notes-side-y',side.scrollTop)}catch(e){}});
 const mb=document.createElement('div');mb.className='mbar';mb.innerHTML=`<button type="button" class="burger" aria-label="${L.toc}"><i class="ti ti-menu-2" aria-hidden="true"></i></button><a class="home" href="./">${L.name}</a><span class="r">${sw}</span>`;
 document.querySelector('main').before(mb);
 const scrim=document.createElement('div');scrim.className='scrim';document.body.appendChild(scrim);
 mb.querySelector('.burger').onclick=()=>document.body.classList.toggle('open');
 scrim.onclick=()=>document.body.classList.remove('open');
 side.addEventListener('click',e=>{if(e.target.closest('a'))document.body.classList.remove('open')});
 const idx=flat.findIndex(i=>i[1]===here), pg=document.querySelector('.pager');
 if(pg&&idx>-1){const pv=flat[idx-1],nx=flat[idx+1];
  pg.innerHTML=(pv?`<a href="${pv[1]}.html">${L.prev}<b>${pv[2]}</b></a>`:`<a href="./">${L.start}<b>Hello</b></a>`)+(nx?`<a href="${nx[1]}.html" style="text-align:right">${L.next}<b>${nx[2]}</b></a>`:'<span></span>')}
 const wrap=document.querySelector('main .wrap');
 if(wrap&&here&&!isPub(here)){
  if(!DRAFT){
   // 先从草稿里取出小标题，作为「这篇会讲」的预告
   const heads=[...wrap.querySelectorAll('article h2')].filter(h=>!h.classList.contains('tbd')&&!/^(待补|演示设想|TBD|Demo idea)/.test(h.textContent.trim())).map(h=>h.textContent.trim()).slice(0,5);
   [...wrap.children].forEach(el=>{if(!el.classList.contains('hero')&&!el.classList.contains('pager'))el.style.display='none'});
   document.body.classList.add('wip');
   const key='notes-cg-'+here; let done=false;try{done=!!localStorage.getItem(key)}catch(e){}
   const T=EN?{l:'What this piece will cover',s:'In the works',b:'Nudge',ok:'Nudged'}:{l:'这篇会讲',s:'正在筹备中',b:'催更',ok:'已催更'};
   const em=document.createElement('div');em.className='soon';
   em.innerHTML=(heads.length?`<p class="lbl">${T.l}</p><ol>${heads.map(h=>`<li>${esc(h)}</li>`).join('')}</ol>`:'')+`<div class="empty"><span>${T.s}</span><span class="dot">·</span><button type="button"${done?' disabled':''}>${done?T.ok:T.b}</button></div>`;
   wrap.querySelector('.hero').after(em);
   em.querySelector('button').onclick=function(){count(EN?'nudge':'催更',cur?cur[2]:here);try{localStorage.setItem(key,'1')}catch(e){}this.textContent=T.ok;this.disabled=true};
  }
 }
 // 读到页尾记一次「读完」
 if(BD&&!DRAFT&&pg&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){count(EN?'read-to-end':'读完',cur?cur[2]:'首页');io.disconnect()}});io.observe(pg)}
 const hn=document.querySelector('.hero .no');if(hn&&cur&&!hn.dataset.keep)hn.textContent=cur.at(-1).t;

 // 首页：背景光 + 鼠标挤压 + 打字
 const poem=document.querySelector('.poem');
 if(poem){
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const d=document.createElement('div');d.className='dream';d.setAttribute('aria-hidden','true');
  d.innerHTML='<div class="o b1"><i></i></div><div class="o g1"><i></i></div><div class="o g2"><i></i></div><div class="o b2"><i></i></div>';
  // 背景：点阵 + 右上角流光
  const bgx=document.createElement('div');bgx.className='bgx';bgx.setAttribute('aria-hidden','true');bgx.innerHTML='<i class="glow"></i><i class="fd"><b></b></i><i class="cur"></i>';document.body.prepend(bgx);
  // 鼠标不动时，亮点自己慢慢游走；一动鼠标就跟着鼠标
  let last=-1e9,ax=0,ay=0;const setXY=(x,y)=>{bgx.style.setProperty('--mx',x.toFixed(0)+'px');bgx.style.setProperty('--my',y.toFixed(0)+'px')};
  addEventListener('pointermove',e=>{const r=bgx.getBoundingClientRect();ax=e.clientX-r.left;ay=e.clientY-r.top;setXY(ax,ay);last=performance.now()},{passive:true});
  if(!RM){const t0=performance.now();const wander=t=>{if(t-last>2500){const r=bgx.getBoundingClientRect(),k=(t-t0)/1000;const tx=r.width*(.62+.26*Math.sin(k*.13)),ty=r.height*(.32+.22*Math.sin(k*.17+1.3));ax+=(tx-ax)*.02;ay+=(ty-ay)*.02;setXY(ax,ay)}requestAnimationFrame(wander)};requestAnimationFrame(wander)}
  if(false){const os=[...d.querySelectorAll('.o')].map((el,n)=>({el,x:0,y:0,s:0,a:0,f:[.03,.02,.025,.02][n]}));
   let mx=innerWidth/2,my=innerHeight/2,px=mx,py=my,v=0,va=0,on=false;
   addEventListener('pointermove',e=>{const dx=e.clientX-px,dy=e.clientY-py;v=Math.min(1,v+Math.hypot(dx,dy)/400);va=Math.atan2(dy,dx);px=mx=e.clientX;py=my=e.clientY;on=true},{passive:true});
   const tick=()=>{v*=.94;os.forEach(o=>{const r=o.el.getBoundingClientRect(),cx=r.left+r.width/2-o.x,cy=r.top+r.height/2-o.y;
     let tx=0,ty=0;if(on){const dx=mx-cx,dy=my-cy,dist=Math.hypot(dx,dy)||1,R=r.width*.6,push=Math.max(0,1-dist/R);tx=dx*o.f-dx/dist*push*40;ty=dy*o.f-dy/dist*push*40;o.s+=(push*.12+v*.1-o.s)*.08}else o.s*=.95;
     o.x+=(tx-o.x)*.05;o.y+=(ty-o.y)*.05;o.a+=(va-o.a)*.1;const s=o.s,deg=o.a*180/Math.PI;
     o.el.style.transform=`translate(${o.x.toFixed(1)}px,${o.y.toFixed(1)}px) rotate(${deg.toFixed(1)}deg) scale(${(1+s).toFixed(3)},${(1-s*.8).toFixed(3)}) rotate(${(-deg).toFixed(1)}deg)`});requestAnimationFrame(tick)};tick()}
  // 打字：一个字一个字出来
  const ps=[...poem.children].filter(el=>!el.classList.contains('ttl'));
  const nodes=[];ps.forEach(el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.nodeValue.trim())nodes.push({n,t:n.nodeValue,el})}});
  let seen=false;try{seen=!!localStorage.getItem('notes-typed')}catch(e){}
  const cta=document.createElement('div');cta.className='start-row';cta.innerHTML=`<a class="start" href="prologue.html">${EN?'Start reading':'开始阅读'} <i class="ti ti-arrow-right" aria-hidden="true"></i></a><button type="button" class="replay"><i class="ti ti-reload" aria-hidden="true"></i> ${EN?'Replay':'再打一遍'}</button>`;poem.appendChild(cta);
  let timer=null,running=false;
  const type=()=>{if(running||RM)return;running=true;clearTimeout(timer);poem.style.minHeight=poem.offsetHeight+'px';cta.classList.add('wait');
   nodes.forEach(o=>o.n.nodeValue='');ps.forEach(el=>el.classList.add('tw-hide'));
   const caret=document.createElement('span');caret.className='caret';
   const skip=document.createElement('button');skip.className='skip';skip.textContent=EN?'Show all':'直接看全文';poem.appendChild(skip);
   let i=0,c=0,done=false;
   const finish=()=>{if(done)return;done=true;running=false;clearTimeout(timer);nodes.forEach(o=>o.n.nodeValue=o.t);ps.forEach(el=>el.classList.remove('tw-hide'));caret.remove();skip.remove();poem.style.minHeight='';cta.classList.remove('wait');try{localStorage.setItem('notes-typed','1')}catch(e){}};
   skip.onclick=finish;
   const step=()=>{if(i>=nodes.length){finish();return}const o=nodes[i];
    let el=o.el;while(el&&el.parentElement!==poem)el=el.parentElement;
    ps.forEach(p=>{if(p===el||p.compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING)p.classList.remove('tw-hide')});
    c++;o.n.nodeValue=o.t.slice(0,c);o.n.parentNode.insertBefore(caret,o.n.nextSibling);
    let wait=22+Math.random()*18;const ch=o.t[c-1];if('，。：；？！'.includes(ch))wait+=110;
    if(c>=o.t.length){i++;c=0;const nx=nodes[i];wait+=nx&&nx.el.previousElementSibling&&nx.el.previousElementSibling.classList.contains('sp')?260:120}
    timer=setTimeout(step,wait)};
   timer=setTimeout(step,400)};
  cta.querySelector('.replay').onclick=()=>{scrollTo({top:0,behavior:'smooth'});type()};
  const h1=poem.querySelector('.ttl h1');if(h1){h1.style.cursor='pointer';h1.title=EN?'Replay':'再打一遍';h1.onclick=type}
  if(!seen)type();
 }
 // 开始之前：目录篇数、写作进度
 const toc=document.querySelector('.toc');
 if(toc){const all=N.parts.flatMap(p=>p.items);
  toc.querySelectorAll('[data-part]').forEach(el=>{const slug=el.dataset.part.replace('.html','');const p=N.parts.find(p=>p.items.some(i=>i[1]===slug));if(p)el.textContent=p.items.length+(EN?'':' 篇')});
  const pr=document.querySelector('[data-prog]');if(pr){const done=all.filter(i=>isPub(i[1])).length;pr.textContent=Math.round(done/all.length*100)+'%'}}
})();
