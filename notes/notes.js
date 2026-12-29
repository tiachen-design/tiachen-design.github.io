// 章节目录：新增章节只改这里。字段：[编号, 文件名, 标题, 一句话, 是否写完, 这一篇会写的要点]
window.NOTES={
 parts:[
  {k:'一',t:'还需要设计系统吗',d:'AI 可以直接生成界面了，设计系统的价值还在不在、变成了什么。',items:[
   ['01','still-needed','AI 时代还需要设计系统吗','能一键生成界面之后，一致性、品牌和可维护性靠什么',false,['AI 生成的界面为什么「每次都不一样」','设计系统从「给人用的规范」变成「给 AI 的约束」','哪些团队会更需要它，哪些可以不要']],
   ['02','new-users','设计系统的使用者变了','从设计师和前端，到设计师、前端和 AI',false,['过去：设计系统服务谁、解决什么','现在：AI 也在「读」和「用」设计系统','同一套系统，怎么同时服务人和 AI']]]},
  {k:'二',t:'基础概念的扩展',d:'Token、组件、规范这些老概念，在 AI 下各自长出了什么。每篇都按「原来是什么 → AI 下变成什么」来写。',items:[
   ['03','tokens','Token：从色值到意图','基础色、语义、组件三层，以及为什么语义名就是写给 AI 的说明',true,[]],
   ['04','color','色彩与主题：从色板到规则','一套色阶怎么同时撑住亮色和暗色，以及让 AI 按规则生成配色',false,['色阶怎么定：灰阶和彩色阶','明暗主题靠语义层切换','把配色写成规则，AI 才能举一反三']],
   ['05','components','组件：从可复用 UI 到 AI 能调用的积木','变体、属性和用法说明，决定 AI 能不能用对一个组件',false,['变体怎么组合而不爆炸','组件属性就是一份 API','设计稿组件和代码组件一一对应']],
   ['06','ai-readable','规范文档：从给人看到给 AI 读','规范怎么写，AI 才用得对',false,['给人看的规范和给 AI 读的规范差在哪','把规范写成 AI 技能（skill）','用同一个需求对比：有规范和没规范']],
   ['07','patterns','模式与页面框架：从示例到模板','常用页面和流程沉淀成框架，让 AI 从框架起步而不是从零开始',false,['页面框架、业务模式、示例三层','AI 拼页面：先选框架再填组件','哪些要固定，哪些留给 AI 发挥']],
   ['08','governance','走查与治理：从人工评审到自动检查','规范被用对了没有，交给工具和 AI 来查',false,['组件调用走查：查出没用组件、用错组件','颜色和字体写死的自动扫描','AI 自查：生成完先按规范检查一遍']]]},
  {k:'三',t:'设计系统怎么发展',d:'协作、交付和团队的变化，以及设计系统最终会变成什么。',items:[
   ['09','agent-team','一个人和多条 AI 对话搭组件库','像带团队一样分工、派单、验收',false,['为什么一条对话搞不定一套组件库','按角色拆对话：录单、开发、走查、文档','用一张表管住需求、派单和交付']],
   ['10','design-to-code','从设计稿到可交付代码','HTML Demo、React 组件与开发的新分工',false,['设计稿、Demo、代码三者的关系','设计直接交付组件代码会改变什么','这条链路上设计系统起什么作用']],
   ['11','enable','设计系统怎么赋能团队','推广、度量和机制：让规范真的被用起来',false,['接入率怎么推上去','体验怎么打分：把好不好用变成分数','一张需求表管住团队排期']],
   ['12','future','设计系统会变成什么','从组件库，到人和 AI 共用的设计语言',false,['几种可能的形态','设计师在里面的角色','我自己的判断']]]}
 ]};
(function(){
 const N=window.NOTES, here=document.body.dataset.page||'';
 const flat=[];N.parts.forEach(p=>p.items.forEach(i=>flat.push(i)));
 const side=document.createElement('nav');side.className='side';
 let h='<a class="home" href="./">AI × 设计系统笔记<small>Tia Chen</small></a>';
 N.parts.forEach(p=>{h+=`<div class="grp">${p.k} · ${p.t}</div>`;p.items.forEach(i=>{h+=`<a class="it${i[1]===here?' on':''}${i[4]?'':' todo'}" href="${i[1]}.html"><i>${i[0]}</i>${i[2]}</a>`})});
 h+='<div class="foot">持续更新中</div>';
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
