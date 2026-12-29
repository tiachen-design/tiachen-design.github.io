// 章节目录：新增章节只改这里
window.NOTES={
 parts:[
  {k:'一',t:'地基',d:'设计系统由哪些东西组成，怎么搭得稳。',items:[
   ['01','tokens','Token 三层结构','基础色、语义、组件：为什么要多一层',true],
   ['02','color','色阶与明暗主题','一套色阶怎么同时撑住亮色和暗色',false],
   ['03','components','组件与变体','尺寸、状态、类型，变体怎么组合而不爆炸',false]]},
  {k:'二',t:'赋能',d:'设计系统怎么让一个团队做得更快、更稳。',items:[
   ['04','adoption','设计系统怎么推下去','接入率、走查和工具，让规范真的被用起来',false],
   ['05','experience-score','体验怎么打分','把「好不好用」变成可以比较的分数',false],
   ['06','workflow','一张表管住团队排期','需求收集、评估、排期和验收',false]]},
  {k:'三',t:'AI 下的新形态',d:'当设计系统的使用者从人变成 AI。',items:[
   ['07','ai-readable','给 AI 读的设计规范','规范怎么写，AI 才用得对',false],
   ['08','agent-team','一个人和多条 AI 对话搭组件库','像带团队一样分工、派单、验收',false],
   ['09','design-to-code','从设计稿到可交付代码','Demo、React 组件与开发的新分工',false],
   ['10','future','设计系统会变成什么','从组件库到人和 AI 共用的设计语言',false]]}
 ]};
(function(){
 const N=window.NOTES, here=document.body.dataset.page||'';
 const flat=[];N.parts.forEach(p=>p.items.forEach(i=>flat.push(i)));
 const side=document.createElement('nav');side.className='side';
 let h='<a class="home" href="./">AI × 设计系统笔记<small>Tia Chen</small></a>';
 N.parts.forEach(p=>{h+=`<div class="grp">${p.k} · ${p.t}</div>`;p.items.forEach(i=>{h+=`<a class="it${i[1]===here?' on':''}${i[4]?'':' todo'}" href="${i[1]}.html"><i>${i[0]}</i>${i[2]}</a>`})});
 h+='<div class="foot"><a href="https://tiachen-design.github.io/">作品集</a> · 持续更新中</div>';
 side.innerHTML=h;document.body.prepend(side);
 const mb=document.createElement('div');mb.className='mbar';mb.innerHTML='<span>AI × 设计系统笔记</span><button type="button">目录</button>';
 document.querySelector('main').before(mb);
 mb.querySelector('button').onclick=()=>document.body.classList.toggle('open');
 side.addEventListener('click',e=>{if(e.target.closest('a'))document.body.classList.remove('open')});
 const idx=flat.findIndex(i=>i[1]===here), pg=document.querySelector('.pager');
 if(pg&&idx>-1){const pv=flat[idx-1],nx=flat[idx+1];
  pg.innerHTML=(pv?`<a href="${pv[1]}.html">← 上一篇<b>${pv[2]}</b></a>`:'<a href="./">← 返回目录<b>全部笔记</b></a>')+(nx?`<a href="${nx[1]}.html" style="text-align:right">下一篇 →<b>${nx[2]}</b></a>`:'<span></span>')}
 const toc=document.querySelector('.toc');
 if(toc){let t='';N.parts.forEach(p=>{t+=`<div class="part"><b>第${p.k}部分</b><h3>${p.t}</h3><p>${p.d}</p></div>`;p.items.forEach(i=>{t+=`<a class="row${i[4]?' ok':''}" href="${i[1]}.html"><i>${i[0]}</i><span><b>${i[2]}</b><small>${i[3]}</small></span><em>${i[4]?'可阅读':'写作中'}</em></a>`})});toc.innerHTML=t}
})();
