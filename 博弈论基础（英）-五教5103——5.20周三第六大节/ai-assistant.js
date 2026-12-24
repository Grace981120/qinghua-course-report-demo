const pageNames={recording:'课程实录',overview:'报告总览',attitude:'教学态度',content:'教学内容',method:'教学方法',literacy:'教学素养',effect:'教学效果'};

export function initAiAssistant({toast}){
  const trigger=document.getElementById('ai-assistant-trigger');
  const drawer=document.getElementById('ai-assistant-drawer');
  const form=document.getElementById('ai-composer');
  const input=document.getElementById('ai-question');
  const count=document.getElementById('ai-question-count');
  const welcome=document.getElementById('ai-welcome');
  const messages=document.getElementById('ai-chat-messages');
  let lastFocus=null;

  function activePage(){return (location.hash.slice(1).split('-')[0]||'overview');}
  function open(){
    lastFocus=document.activeElement;
    window.dispatchEvent(new Event('report:open-ai'));
    document.body.classList.add('ai-drawer-open');
    window.dispatchEvent(new Event('recording:collapse-for-ai'));
    trigger.setAttribute('aria-expanded','true');
    drawer.removeAttribute('inert');
    drawer.setAttribute('aria-hidden','false');
    window.setTimeout(()=>input.focus(),260);
  }
  function close(){
    document.body.classList.remove('ai-drawer-open');
    trigger.setAttribute('aria-expanded','false');
    drawer.setAttribute('aria-hidden','true');
    drawer.setAttribute('inert','');
    if(drawer.contains(document.activeElement)) (lastFocus instanceof HTMLElement?lastFocus:trigger).focus();
  }
  function answerFor(question){
    const page=pageNames[activePage()]||'当前页面';
    if(question.includes('实际')||question.includes('工作场景')||question.includes('生活')) return `结合${page}，可以用“纳什均衡—逆向归纳—子博弈精炼纳什均衡—动态博弈”串联知识点。建议借助海盗分钻石、企业价格战与空城计沙盘等情境，让学生说明各均衡概念的适用边界与现实策略选择。`;
    if(question.includes('思政')) return `可围绕空城计中的博弈智慧、重复博弈中的信任与职业信誉设计讨论。让学生比较一次性博弈与重复博弈的策略差异，并说明理性策略选择在现实合作与学术诚信中应承担的责任。`;
    if(question.includes('产教')||question.includes('产业')) return `建议引入产业案例任务：用电商虚假库存标注、平台价格战与劳动合同设计等场景，让学生构造收益矩阵并求解子博弈精炼纳什均衡，说明博弈工具如何支撑商业决策。`;
    if(question.includes('学生')||question.includes('学习情况')) return `从报告看，课堂以教师讲授与案例推理为主，学生发言 6 次、教师评价 7 次，审辩思维累计 5分22秒。建议在均衡求解练习处安排学生陈述推理依据并验证策略组合。`;
    return `我已结合${page}和《博弈论基础（英）-五教5103——5.20周三第六大节》课程报告整理这个问题。建议先明确逆向归纳与纳什均衡的学习目标，再结合案例推理与沙盘演练核验学生对均衡概念的理解。`;
  }
  function appendMessage(role,text,pending=false){
    const item=document.createElement('article');
    item.className=`ai-message ai-message-${role}${pending?' is-pending':''}`;
    item.innerHTML=role==='assistant'?`<span class="ai-message-avatar"><img src="assets/figma/ai-assistant/ai-avatar.png" alt=""></span><div><strong>AI 教评助手</strong><p></p></div>`:`<div><strong>我的问题</strong><p></p></div>`;
    item.querySelector('p').textContent=text;
    messages.append(item);
    messages.scrollTop=messages.scrollHeight;
    return item;
  }
  function ask(question){
    const text=question.trim();
    if(!text){toast('请输入问题后再发送');input.focus();return;}
    welcome.hidden=true;messages.hidden=false;
    appendMessage('user',text);
    const pending=appendMessage('assistant','正在结合当前报告分析…',true);
    input.value='';count.textContent='0/300';
    window.setTimeout(()=>{pending.classList.remove('is-pending');pending.querySelector('p').textContent=answerFor(text);messages.scrollTop=messages.scrollHeight;},420);
  }

  trigger.addEventListener('click',()=>document.body.classList.contains('ai-drawer-open')?close():open());
  document.querySelectorAll('[data-ai-close]').forEach(button=>button.addEventListener('click',close));
  drawer.querySelectorAll('[data-ai-prompt]').forEach(button=>button.addEventListener('click',()=>ask(button.dataset.aiPrompt||'')));
  input.addEventListener('input',()=>{count.textContent=`${input.value.length}/300`;});
  input.addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();ask(input.value);}});
  form.addEventListener('submit',event=>{event.preventDefault();ask(input.value);});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&document.body.classList.contains('ai-drawer-open')) close();});
}
