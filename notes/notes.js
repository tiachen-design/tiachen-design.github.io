// 章节目录：新增章节只改这里（页面框架由 /tmp/outline.py 生成）。字段：[编号, 文件名, 标题, 一句话, 是否写完]
window.NOTES={"parts": [{"k": "序", "t": "写在前面", "d": "先交代一下来龙去脉。", "items": [["00", "prologue", "前情提要", "一个做了十年设计系统的人，在 AI 的浪里找块石头站一站", true]]}, {"k": "一", "t": "还需要设计系统吗", "d": "AI 能直接画界面了，设计系统还站在哪儿。", "items": [["01", "still-needed", "AI 时代还需要设计系统吗", "AI 一秒能画十个按钮，问题是十个都不一样", false], ["02", "new-users", "设计系统的使用者变了", "以前读规范的是人，现在多了一个读得更认真、也更死板的家伙", false], ["03", "figma", "还需要 Figma 吗", "画板还没退休，但它大概知道自己不是终点", false]]}, {"k": "二", "t": "基础概念的扩展", "d": "框架没变，老概念各自长出了新东西。每篇都按「原来是什么，到了 AI 这儿变成什么」来写。", "items": [["04", "perceptual-functional", "感知模式与功能模式", "一本旧书，讲的道理在 AI 面前一点没旧", false], ["05", "tokens", "Token：从色值到意图", "给颜色起个用途名，AI 就知道它是干什么的", true], ["06", "color", "字体、色阶与明暗：怎么选适合自己的", "选字体像选室友，要长期相处，别只看第一眼", false], ["07", "components", "组件与变体", "变体做多了会爆炸，做少了不够用，中间那条线很窄", false], ["08", "ai-readable", "规范文档：从给人看到给 AI 读", "人看得懂「适当留白」，AI 看不懂", false], ["09", "patterns", "模式与页面框架：从示例到模板", "别让 AI 每次都从一张白纸开始", false], ["10", "governance", "走查、治理与维护：设计系统怎么活下去", "设计系统最常见的死法：做完了，没人管", false]]}, {"k": "三", "t": "设计系统怎么发展", "d": "工具换了几茬，协作和交付也在变，顺便聊聊以后。", "items": [["11", "tools-then-now", "AI 之前，我们做过的那些设计工具", "工具换了好几茬，想解决的还是同一个问题", false], ["12", "agent-team", "一个人和多条 AI 对话搭组件库", "一个人，几条对话，一张表，像在带一个不会喊累的团队", false], ["13", "design-to-code", "从设计稿到可交付代码", "设计稿、Demo、代码，中间那堵墙在变薄", false], ["14", "enable", "设计系统怎么赋能团队", "规范写得再好，没人用也只是一份 PDF", false], ["15", "future", "设计系统会改变什么", "框架还在，形态在变，设计师的位置也在挪", false]]}, {"k": "四", "t": "体验与 AI 实践", "d": "从做过的项目里翻出来的几件事。", "items": [["16", "experience-score", "体验怎么打分", "「感觉不太好用」没法排期，分数可以", false], ["17", "ai-image", "AI 生图：给不会设计的人一个出图后台", "运营要图很急，设计排不过来，于是做了个出图的后台", false], ["18", "accessibility", "适老化与无障碍", "让看不清、点不准、慢一点的人，也能把事办完", false]]}, {"k": "五", "t": "生活里的 AI", "d": "碎碎念。工作之外，用 AI 和表格收拾身边的小事。", "items": [["19", "small-shop", "用表格和 AI 给一家 4S 店做售后管理", "一家小店不需要系统，需要今天就能用起来的表", false], ["20", "money", "用 AI 理清自己的账", "钱散在好几个地方的时候，人也是散的", false], ["21", "pension", "帮爸妈算养老金", "政策条文看三遍没懂，表格和 AI 看懂了", false], ["22", "less-anxious", "AI 能不能让人少焦虑一点", "不讲大道理，只记几件让自己踏实一点的小事", false]]}, {"k": "六", "t": "开源与资源", "d": "能拿走的东西，和看过的书。", "items": [["23", "open-system", "一套能被 AI 维护的设计系统", "一套从零整理、AI 能读也能维护的设计系统", false], ["24", "resources", "书单与资料", "几本书，几个网站，都是真看过的", false]]}]};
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
 if(toc){let t='';N.parts.forEach(p=>{t+=`<div class="part"><b>${p.k==='序'?'序':'第'+p.k+'部分'}</b><h3>${p.t}</h3><p>${p.d}</p></div>`;p.items.forEach(i=>{t+=`<a class="row${i[4]?' ok':''}" href="${i[1]}.html"><i>${i[0]}</i><span><b>${i[2]}</b><small>${i[3]}</small></span><em>${i[4]?'可阅读':'写作中'}</em></a>`})});toc.innerHTML=t}
})();
