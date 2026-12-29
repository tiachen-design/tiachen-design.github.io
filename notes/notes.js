// 章节目录：新增章节只改这里（页面框架由 /tmp/outline.py 生成）。字段：[编号, 文件名, 标题, 一句话, 是否写完]
window.NOTES={"parts": [{"k": "一", "t": "还需要设计系统吗", "d": "AI 可以直接生成界面了，设计系统的位置在哪里。", "items": [["01", "still-needed", "AI 时代还需要设计系统吗", "本质没变，变的是谁在用、用得多快", false], ["02", "new-users", "设计系统的使用者变了", "从设计师和前端，到设计师、前端和 AI", false], ["03", "figma", "还需要 Figma 吗", "画板还有用，但静态界面不是终态", false]]}, {"k": "二", "t": "基础概念的扩展", "d": "框架本身没有变，Token、组件、规范这些老概念在 AI 下各自长出了什么。每篇按「原来是什么 → AI 下变成什么」来写。", "items": [["04", "perceptual-functional", "感知模式与功能模式", "从一本书说起：设计系统的基本框架为什么没变", false], ["05", "tokens", "Token：从色值到意图", "基础色、语义、组件三层，以及为什么语义名就是写给 AI 的说明", true], ["06", "color", "字体、色阶与明暗：怎么选适合自己的", "字体和颜色怎么定，一套色阶怎么同时撑住亮色和暗色", false], ["07", "components", "组件与变体", "变体怎么组合而不爆炸，属性怎么写 AI 才能用对", false], ["08", "ai-readable", "规范文档：从给人看到给 AI 读", "规范怎么写，AI 才用得对", false], ["09", "patterns", "模式与页面框架：从示例到模板", "让 AI 从框架起步，而不是从零开始", false], ["10", "governance", "走查、治理与维护：设计系统怎么活下去", "很多设计系统做完就死了，怎么让它持续被用、持续更新", false]]}, {"k": "三", "t": "设计系统怎么发展", "d": "协作、交付和团队的变化，以及设计系统会改变什么。", "items": [["11", "tools-then-now", "AI 之前，我们做过的那些设计工具", "D2C 转码、组件走查、组件库官网：回头看一遍，再放到今天重做一次", false], ["12", "agent-team", "一个人和多条 AI 对话搭组件库", "像带团队一样分工、派单、验收（我现在的经验）", false], ["13", "design-to-code", "从设计稿到可交付代码", "HTML Demo、React 组件与开发的新分工", false], ["14", "enable", "设计系统怎么赋能团队", "推广、度量和机制：让规范真的被用起来", false], ["15", "future", "设计系统会改变什么", "基本框架还在，形态会变", false]]}, {"k": "四", "t": "体验与 AI 实践", "d": "从做过的项目里挑出来的：体验怎么量化，AI 怎么让不会设计的人也能出图。", "items": [["16", "experience-score", "体验怎么打分", "把「好不好用」变成一个能比较、能追踪的数字", false], ["17", "ai-image", "AI 生图：给不会设计的人一个出图后台", "运营要图很急，设计排不过来，于是做了一个后台", false], ["18", "accessibility", "适老化与无障碍", "让大字、读屏和慢一点的人也能用", false]]}, {"k": "五", "t": "生活里的 AI", "d": "碎碎念：工作之外，用 AI 和表格解决身边的小问题，顺便少焦虑一点。", "items": [["19", "small-shop", "用表格和 AI 给一家 4S 店做售后管理", "一家小店的进店登记、台账和每日报表", false], ["20", "money", "用 AI 理清自己的账", "从一堆流水，到一张看得懂的收支存总账", false], ["21", "less-anxious", "AI 能不能让人少焦虑一点", "不讲大道理，记录一点自己的做法", false]]}, {"k": "六", "t": "开源与资源", "d": "能拿去用的东西，和我看过的书。", "items": [["22", "open-system", "一套能被 AI 维护的设计系统", "开源计划：从零整理一套通用的、AI 能读懂也能维护的设计系统", false], ["23", "resources", "书单与资料", "和设计系统有关、我觉得值得读的", false]]}]};
(function(){
 const N=window.NOTES, here=document.body.dataset.page||'';
 const flat=[];N.parts.forEach(p=>p.items.forEach(i=>flat.push(i)));
 const side=document.createElement('nav');side.className='side';
 let h='<a class="home" href="./">AI × 设计系统笔记<small>Tia</small></a>';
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
