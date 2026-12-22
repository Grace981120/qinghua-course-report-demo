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
    if(question.includes('实际')||question.includes('工作场景')) return `结合${page}，可以用“患者就诊—数据采集—模型分析—医生决策—随访反馈”串联知识点。建议加入一份脱敏病例，让学生标注数据来源、适用边界与人工复核节点。`;
    if(question.includes('思政')) return `可围绕数据使用边界、算法公平和医生最终责任设计讨论。让学生比较“模型准确率更高”和“决策更可解释”两种方案，并说明概率论与数理统计必须坚持以患者安全和知情同意为前提。`;
    if(question.includes('产教')) return `建议引入实际应用信息中心或医疗科技企业的真实任务：完成一份影像辅助诊断产品的需求分析，包含临床痛点、数据合规、评价指标和上线后的持续监测。`;
    if(question.includes('学生')||question.includes('学习情况')) return `从报告看，学生课堂参与较积极，平均抬头率为 82%，但出勤率为 66%。学习行为以听讲和阅读为主，建议增加病例判断、证据核验和小组汇报，进一步观察知识迁移与表达质量。`;
    return `我已结合${page}和《概率论与数理统计》课程报告整理这个问题。建议先明确教学目标，再用脱敏病例、可核验数据和课堂互动证据验证学习效果；同时把数据使用边界、模型局限与人工复核作为必要约束。`;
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
