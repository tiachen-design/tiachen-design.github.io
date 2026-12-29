// 章节目录：新增章节只改这里（页面框架由 /tmp/outline.py 生成）。字段：[编号, 文件名, 标题, 一句话, 是否写完]
window.NOTES={"parts": [{"k": "序", "t": "写在前面", "d": "先交代一下来龙去脉。", "items": [["00", "prologue", "前情提要", "一个做了十年设计系统的人，在 AI 的浪里找块石头站一站", true, "前情提要"]]}, {"k": "一", "t": "还需要设计系统吗", "d": "AI 能直接画界面了，设计系统还站在哪儿。", "items": [["01", "still-needed", "AI 时代还需要设计系统吗", "AI 一秒能画十个按钮，问题是十个都不一样", true, "还需要设计系统吗"], ["02", "figma", "还需要 Figma 吗", "画板还没退休，但它大概知道自己不是终点", false, "还需要 Figma 吗"]]}, {"k": "二", "t": "基础概念的扩展", "d": "框架没变，老概念各自长出了新东西。每篇都按「原来是什么，到了 AI 这儿变成什么」来写。", "items": [["03", "perceptual-functional", "感知模式与功能模式", "一本旧书，讲的道理在 AI 面前一点没旧", false, "感知与功能"], ["04", "tokens", "Token：从色值到意图", "给颜色起个用途名，AI 就知道它是干什么的", true, "Token"], ["05", "color", "字体、色阶与明暗：怎么选适合自己的", "选字体像选室友，要长期相处，别只看第一眼", false, "字体与色彩"], ["06", "components", "组件与变体", "变体做多了会爆炸，做少了不够用，中间那条线很窄", false, "组件"], ["07", "ai-readable", "规范文档：从给人看到给 AI 读", "人看得懂「适当留白」，AI 看不懂", false, "写给 AI 的规范"], ["08", "governance", "走查、治理与维护：设计系统怎么活下去", "设计系统最常见的死法：做完了，没人管", false, "维护"]]}, {"k": "三", "t": "设计系统怎么发展", "d": "协作和交付在变，顺便聊聊以后。", "items": [["09", "agent-team", "一个人和多条 AI 对话搭组件库", "一个人，几条对话，一张表，像在带一个不会喊累的团队", false, "一个人和多条对话"], ["10", "design-to-code", "从设计稿到可交付代码", "设计稿、Demo、代码，中间那堵墙在变薄", false, "设计到代码"], ["11", "future", "设计系统会变成什么", "框架还在，形态在变，设计师的位置也在挪", false, "会变成什么"], ["12", "open-system", "做一套开源、可被 AI 维护的设计系统", "从零开始，用通用示例，边做边写", false, "开源设计系统"]]}, {"k": "四", "t": "那些闪闪发光的日子", "d": "一篇回忆。", "items": [["13", "those-years", "那些闪闪发光的日子", "一群人没日没夜，傻傻地发着光", true, "闪闪发光的日子"]]}, {"k": "五", "t": "番外", "d": "设计系统之外的一点碎碎念。", "items": [["14", "life", "设计系统之外：用表格和 AI 收拾生活", "4S 店的账、爸妈的养老金、自己的钱，都是小事", false, "生活里的表格"], ["15", "resources", "书单与资料", "几本书，几个网站，都是真看过的", false, "书单"]]}]};
(function(){
 const N=window.NOTES, here=document.body.dataset.page||'';
 const C={'序':'#A3AEBB','一':'#0A55D0','二':'#5C95FF','三':'#7CC452','四':'#F2C94C','五':'#6FB8FF','六':'#8C99A8'};
 const flat=[];N.parts.forEach(p=>p.items.forEach(i=>flat.push([...i,p])));
 const cur=flat.find(i=>i[1]===here);
 const hero=document.querySelector('.hero');if(hero&&!hero.querySelector('.mesh')){const m=document.createElement('div');m.className='mesh';m.setAttribute('aria-hidden','true');m.innerHTML=[1,2,3,4,5,6,7].map(n=>`<div class="blob b${n}"></div>`).join('');hero.prepend(m)}
 const side=document.createElement('nav');side.className='side';
 let h='<a class="home" href="./"><s></s>Tia 的笔记</a>';
 N.parts.forEach((p,pi)=>{if(pi)h+='<div class="gap"></div>';p.items.forEach(i=>{h+=`<a class="it${i[1]===here?' on':''}${i[4]?' ok':''}" href="${i[1]}.html"><i style="background:${C[p.k]}"></i>${i[5]||i[2]}</a>`})});
 side.innerHTML=h;document.body.prepend(side);
 const mb=document.createElement('div');mb.className='mbar';mb.innerHTML='<span>Tia 的笔记</span><button type="button">目录</button>';
 document.querySelector('main').before(mb);
 mb.querySelector('button').onclick=()=>document.body.classList.toggle('open');
 side.addEventListener('click',e=>{if(e.target.closest('a'))document.body.classList.remove('open')});
 const idx=flat.findIndex(i=>i[1]===here), pg=document.querySelector('.pager');
 if(pg&&idx>-1){const pv=flat[idx-1],nx=flat[idx+1];
  pg.innerHTML=(pv?`<a href="${pv[1]}.html">← 上一篇<b>${pv[2]}</b></a>`:'<a href="./">← 回到开头<b>Hello</b></a>')+(nx?`<a href="${nx[1]}.html" style="text-align:right">下一篇 →<b>${nx[2]}</b></a>`:'<span></span>')}
 const hn=document.querySelector('.hero .no');if(hn&&cur)hn.textContent=cur.at(-1).t;
})();
