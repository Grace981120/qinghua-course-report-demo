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
    if(question.includes('实际')||question.includes('工作场景')) return `结合${page}，可以用“随机变量求和—母函数—特征函数—大数定律”串联知识点。建议结合样本量估算例题，让学生说明独立同分布条件与极限结论的适用边界。`;
    if(question.includes('思政')) return `可围绕大数定律条件、抽样误差与统计推断的可靠性设计讨论。让学生比较“只看极限结论”和“同时核验样本量与适用条件”两种做法，并说明数理统计结论在实践应用中应承担的责任。`;
    if(question.includes('产教')) return `建议引入抽样方案设计任务：给定误差上限与置信要求，用大数定律与方差上界反解所需样本量，并说明独立同分布假设与误差风险。`;
    if(question.includes('学生')||question.includes('学习情况')) return `从报告看，课堂以教师讲授与推导为主，未检出学生独立发言或小组协作记录；审辩思维累计 7分18秒。建议在收敛概念辨析处安排学生复述依据并比较两种收敛标准。`;
    return `我已结合${page}和《Lecture 12 特征函数；大数定律》课程报告整理这个问题。建议先明确母函数与大数定律的学习目标，再结合推导与样本量估算核验学生对收敛条件的理解。`;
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
