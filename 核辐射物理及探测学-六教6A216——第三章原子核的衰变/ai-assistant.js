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
    if(question.includes('实际')||question.includes('工作场景')) return `结合${page}，可以用“衰变能—库仑势垒穿透—衰变常数”串联知识点。建议结合铅盒屏蔽、铀238半衰期与散裂中子源等生产案例，让学生说明衰变能条件与势垒穿透规律的适用边界。`;
    if(question.includes('思政')) return `可围绕基态判定必须验证、衰变能量级自查等科学规范，以及我国中子散射装置的家国情怀素材设计讨论。让学生比较“只记衰变结论”和“同时核验数据与适用条件”两种做法，并说明核物理研究服务国家战略应承担的责任。`;
    if(question.includes('产教')) return `建议引入核技术情境任务：给定衰变能与半衰期数据，让学生推算激发态能级并分析势垒穿透情形，再联系辐射探测与核素应用说明其产业价值。`;
    if(question.includes('学生')||question.includes('学习情况')) return `从报告看，课堂以教师讲授与推导为主，未检出学生独立发言或小组协作记录；审辩思维累计 4分10秒。建议在基态判据与势垒穿透推导处安排学生复述依据并比较两种解释。`;
    return `我已结合${page}和《核辐射物理及探测学·第三章原子核的衰变》课程报告整理这个问题。建议先明确衰变能与势垒穿透的学习目标，再结合推导与生产案例核验学生对衰变规律的理解。`;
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
