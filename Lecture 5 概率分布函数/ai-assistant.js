const pageNames={recording:'课程实录',overview:'报告总览',attitude:'教学态度',content:'教学内容',method:'教学方法',literacy:'教学素养'};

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
    if(question.includes('实际')||question.includes('工作场景')) return `结合${page}，可以用“随机变量—分布函数—联合分布—边缘分布”串联知识点。课堂已出现抽奖、打靶、抽球与排队论等实例，建议让学生再举一个生活或专业中的随机现象，说明用哪个分布刻画、为什么，并写出分布函数的求解路径。`;
    if(question.includes('思政')) return `可围绕概率论的发展与应用设计讨论：从博弈中的古典概型到可靠性工程、数据科学中的不确定性量化，让学生体会分布函数如何把“随机”变成可计算的语言；结合本节 CDF 的严谨推导，培养依据定义逐步论证、结论回代检验的科学习惯。`;
    if(question.includes('产教')) return `建议引入概率模型的综合应用任务：例如围绕服务窗口排队、产品寿命或保险理赔等真实场景，完成分布假设、参数估计与求解验证的完整分析，把课堂的分布函数与联合分布知识接到真实数据上，并比较不同建模路径的简洁性。`;
    if(question.includes('学生')||question.includes('学习情况')) return `从报告看，课堂以讲授为主（师生互动识别为讲授型，Rt 0.71–0.81），识别提问 26 次，但可核验的学生回答片段较少（约 40 秒），学生表达与讨论机会有限。建议在推导后安排学生复述、解法比较与板演，增加面向全体的即时检测，进一步观察知识迁移与表达质量。`;
    return `我已结合${page}和《Lecture 5 概率分布函数》课程报告整理这个问题。建议先明确教学目标，再用提问证据、板书结构与课堂互动数据验证学习效果；讲授为主的课堂可重点关注学生表达机会与即时反馈的设计。`;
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
