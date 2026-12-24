const ledgerDataSettings=(()=>{
  const storageKey="teaching-ledger-data-settings-v1";
  const terms=["2026-2027学年第一学期","2026-2027学年第二学期","2025-2026学年第一学期","2025-2026学年第二学期"];
  const defaults={time:{mode:"semester",term:terms[0],from:"2026-09-01",to:"2026-12-29"},aiScales:[],supervisionScales:[],studentTasks:[],teacherTasks:[]};
  const sourceDefs=[
    {key:"aiScales",label:"AI 教评量表",placeholder:"请选择AI教评量表",options:[1,2,3,4,5].map(n=>({id:`ai-${n}`,name:`课堂评价表 V${n}（2026 试行版）`,meta:`2026-09-15 生效  ｜  时段内 234 次`}))},
    {key:"supervisionScales",label:"督导评价量表",placeholder:"请选择督导评价量表",options:[1,2,3,4,5].map(n=>({id:`supervision-${n}`,name:`课堂评价表 V${n}（2026 试行版）`,meta:`${n===1?"已发布":"未发布"}  ｜  2023-10-10创建  ｜  时段内 234 次`}))},
    {key:"studentTasks",label:"学生评教任务",placeholder:"请选择学生评教任务",options:[1,2,3,4,5].map(n=>({id:`student-${n}`,name:`课堂评价表 V${n}（2026 试行版）`,meta:`${n===1?"进行中":n===3?"已结束":"待开始"}  ｜  2025-2026学年第一学期  ｜  时段内 234 次`}))},
    {key:"teacherTasks",label:"教师自评任务",placeholder:"请选择教师自评任务",options:[1,2,3,4,5].map(n=>({id:`teacher-${n}`,name:`课堂评价表 V${n}（2026 试行版）`,meta:`${n===1?"进行中":n===3?"已结束":"待开始"}  ｜  2025-2026学年第一学期  ｜  时段内 234 次`}))}
  ];
  const $=id=>document.getElementById(id);
  const copy=value=>JSON.parse(JSON.stringify(value));
  const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const validDate=value=>/^\d{4}-\d{2}-\d{2}$/.test(value);
  function normalize(raw){
    const value=copy(defaults);
    if(!raw||typeof raw!=="object")return value;
    if(raw.time?.mode==="range"&&validDate(raw.time.from)&&validDate(raw.time.to))value.time={mode:"range",term:terms[0],from:raw.time.from,to:raw.time.to};
    else if(terms.includes(raw.time?.term))value.time.term=raw.time.term;
    for(const source of sourceDefs){
      if(Array.isArray(raw[source.key]))value[source.key]=[...new Set(raw[source.key])].filter(id=>source.options.some(option=>option.id===id));
    }
    return value;
  }
  function load(){try{return normalize(JSON.parse(localStorage.getItem(storageKey)))}catch{return copy(defaults)}}
  let applied=load(),draft=copy(applied),popover=null,anchor=null,context,calendarMonth=null,pendingStart=null;
  const publicState={supervisionScales:[]};
  function syncPublicState(){
    const source=sourceDefs.find(item=>item.key==="supervisionScales");
    publicState.supervisionScales=source.options.filter(option=>applied.supervisionScales.includes(option.id)).map(option=>option.name);
    publicState.time=copy(applied.time);
  }
  function timeLabel(time){return time.mode==="range"?`${time.from}  →  ${time.to}`:time.term}
  const isoDate=date=>`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
  const dateFromIso=value=>new Date(`${value}T12:00:00`);
  function calendarMarkup(month){
    const year=month.getFullYear(),number=month.getMonth();
    const first=new Date(year,number,1);
    const offset=(first.getDay()+6)%7;
    const days=Array.from({length:42},(_,index)=>{
      const date=new Date(year,number,index-offset+1);
      const value=isoDate(date);
      const start=value===draft.time.from,end=value===draft.time.to;
      const inRange=draft.time.mode==="range"&&value>=draft.time.from&&value<=draft.time.to;
      return `<button type="button" class="data-settings-calendar-day ${date.getMonth()===number?"":"is-outside"} ${inRange?"is-in-range":""} ${start||end?"is-endpoint":""}" data-calendar-date="${value}" aria-label="${value}" ${start||end?'aria-pressed="true"':''}>${date.getDate()}</button>`;
    }).join("");
    return `<div class="data-settings-calendar"><div class="data-settings-calendar-head"><strong>${year}年 ${number+1}月</strong></div><div class="data-settings-calendar-body"><div class="data-settings-calendar-week">${["一","二","三","四","五","六","日"].map(day=>`<span>${day}</span>`).join("")}</div><div class="data-settings-calendar-grid">${days}</div></div></div>`;
  }
  function rangeCalendarMarkup(){
    const first=calendarMonth||new Date();
    const second=new Date(first.getFullYear(),first.getMonth()+1,1);
    return `<div class="data-settings-calendar-range"><button class="data-settings-calendar-nav is-prev" type="button" data-calendar-shift="-1" aria-label="上个月">‹</button>${calendarMarkup(first)}${calendarMarkup(second)}<button class="data-settings-calendar-nav is-next" type="button" data-calendar-shift="1" aria-label="下个月">›</button></div>`;
  }
  function sourceValueMarkup(names,placeholder,key){
    if(!names.length)return escapeHtml(placeholder);
    const first=names[0];
    return `<span class="data-settings-tag"><span>${escapeHtml(first)}</span><span class="data-settings-tag-remove" role="button" tabindex="0" data-remove-source="${key}" data-remove-name="${escapeHtml(first)}" aria-label="移除${escapeHtml(first)}">×</span></span>${names.length>1?`<span class="data-settings-tag data-settings-tag-count">+ ${names.length-1} ...</span>`:""}`;
  }
  function updateHeader(){
    const time=applied.time;
    $("statistics-range").textContent=time.mode==="range"?`统计范围：${time.from}～${time.to}`:`统计范围：${time.term.replace("-","—")}${time.term===terms[0]?"，截止12月29日":""}`;
  }
  function renderFields(){
    $("settings-time-value").textContent=timeLabel(draft.time);
    $("settings-time").classList.toggle("is-range",draft.time.mode==="range");
    $("settings-time-icon").src=draft.time.mode==="range"?"assets/ledger/settings-calendar.svg":"assets/ledger/settings-time-down.svg";
    $("data-settings-sources").innerHTML=sourceDefs.map(source=>{
      const names=source.options.filter(option=>draft[source.key].includes(option.id)).map(option=>option.name);
      const label=names.length?names.join("、"):source.placeholder;
      return `<div class="data-settings-row"><span id="settings-label-${source.key}">${source.label}</span><div class="data-settings-control data-settings-source ${names.length?"":"is-placeholder"}" role="combobox" tabindex="0" data-settings-source="${source.key}" aria-labelledby="settings-label-${source.key} settings-value-${source.key}" aria-haspopup="listbox" aria-expanded="false" title="${escapeHtml(label)}"><span class="data-settings-value" id="settings-value-${source.key}">${sourceValueMarkup(names,source.placeholder,source.key)}</span><input class="data-settings-source-search" type="search" aria-label="搜索${source.label}" placeholder="${escapeHtml(source.placeholder)}" autocomplete="off"><img src="assets/ledger/settings-select-down.svg" alt=""></div></div>`;
    }).join("");
  }
  function updateSourceButton(key){
    const source=sourceDefs.find(item=>item.key===key);
    const names=source.options.filter(option=>draft[key].includes(option.id)).map(option=>option.name);
    const label=names.length?names.join("、"):source.placeholder;
    const button=$("data-settings-sources").querySelector(`[data-settings-source="${key}"]`);
    button.querySelector(`#settings-value-${key}`).innerHTML=sourceValueMarkup(names,source.placeholder,key);
    button.title=label;
    button.classList.toggle("is-placeholder",!names.length);
  }
  function closePopover(){
    if(!popover)return;
    popover.remove();
    anchor?.setAttribute("aria-expanded","false");
    if(anchor?.dataset.settingsSource)anchor.querySelector(".data-settings-source-search").value="";
    if(anchor?.dataset.settingsSource)anchor.querySelector("img").src="assets/ledger/settings-select-down.svg";
    popover=null;anchor=null;pendingStart=null;
  }
  function positionPopover(){
    if(!popover||!anchor)return;
    const rect=anchor.getBoundingClientRect();
    const isTime=popover.classList.contains("data-settings-popover--time");
    const width=isTime?(popover.classList.contains("is-calendar")?720:440):rect.width;
    const height=Math.min(isTime?320:280,popover.scrollHeight);
    const spaceBelow=window.innerHeight-rect.bottom-8;
    const top=spaceBelow>=height||spaceBelow>=rect.top?rect.bottom+4:Math.max(8,rect.top-height-4);
    popover.style.left=`${Math.max(8,Math.min(rect.left,window.innerWidth-width-8))}px`;
    popover.style.top=`${top}px`;
    popover.style.width=`${width}px`;
  }
  function openPopover(button,kind){
    if(anchor===button){closePopover();return}
    closePopover();
    anchor=button;
    if(kind==="time"){
      calendarMonth=dateFromIso(validDate(draft.time.from)?draft.time.from:isoDate(new Date()));
      calendarMonth.setDate(1);
    }
    popover=document.createElement("div");
    popover.className=`data-settings-popover${kind==="time"?" data-settings-popover--time":""}`;
    popover.setAttribute("role",kind==="time"?"dialog":"listbox");
    popover.setAttribute("aria-label",kind==="time"?"选择统计时间":sourceDefs.find(item=>item.key===kind).label);
    if(kind!=="time")popover.setAttribute("aria-multiselectable","true");
    $("data-settings-dialog").append(popover);
    button.setAttribute("aria-expanded","true");
    if(kind!=="time")button.querySelector("img").src="assets/ledger/settings-select-up.svg";
    renderPopover(kind);
    if(kind!=="time")button.querySelector(".data-settings-source-search").focus();
  }
  function renderPopover(kind){
    if(!popover)return;
    if(kind==="time"){
      popover.classList.toggle("is-calendar",draft.time.mode==="range");
      popover.innerHTML=`<div class="data-settings-time-modes"><button type="button" data-time-preset="today">今天</button><button type="button" data-time-preset="week">本周</button><button type="button" data-time-preset="month">本月</button><button type="button" data-time-mode="semester" class="${draft.time.mode==="semester"?"active":""}">学年学期</button><button type="button" data-time-mode="range" class="${draft.time.mode==="range"?"active":""}">自定义</button></div><div class="data-settings-time-content">${draft.time.mode==="semester"?terms.map(term=>`<button class="data-settings-semester ${draft.time.term===term?"active":""}" type="button" data-term="${escapeHtml(term)}">${escapeHtml(term)}</button>`).join(""):`${rangeCalendarMarkup()}<div class="data-settings-date-fields"><label>开始日期<input type="date" data-date="from" aria-label="开始日期" value="${draft.time.from}"></label><label>结束日期<input type="date" data-date="to" aria-label="结束日期" value="${draft.time.to}"></label></div>`}</div>`;
    }else{
      const source=sourceDefs.find(item=>item.key===kind);
      const query=anchor.querySelector(".data-settings-source-search").value.trim().toLocaleLowerCase();
      const options=source.options.filter(option=>!query||option.name.toLocaleLowerCase().includes(query)||option.meta.toLocaleLowerCase().includes(query));
      popover.innerHTML=options.length?options.map(option=>`<label class="data-settings-option"><input type="checkbox" data-source="${source.key}" value="${option.id}" ${draft[source.key].includes(option.id)?"checked":""}><span class="data-settings-option-copy"><span class="data-settings-option-name">${escapeHtml(option.name)}</span><span class="data-settings-option-meta">${escapeHtml(option.meta)}</span></span></label>`).join(""):'<div class="data-settings-empty">暂无数据</div>';
    }
    positionPopover();
  }
  function close(){closePopover();$("data-settings-dialog").close();$("data-settings").setAttribute("aria-expanded","false")}
  function open(){
    context.advancedFilter.close();
    draft=copy(applied);
    renderFields();
    $("data-settings-dialog").showModal();
    $("data-settings").setAttribute("aria-expanded","true");
  }
  function apply(){
    if(draft.time.mode==="range"&&(!validDate(draft.time.from)||!validDate(draft.time.to)||draft.time.from>draft.time.to)){
      context.toast("请选择有效的统计时间范围");return;
    }
    applied=copy(draft);
    try{localStorage.setItem(storageKey,JSON.stringify(applied))}catch{}
    syncPublicState();
    updateHeader();
    context.render();
    close();
  }
  function init(options){
    context=options;
    syncPublicState();
    updateHeader();
    $("data-settings").addEventListener("click",open);
    $("data-settings-close").addEventListener("click",close);
    $("data-settings-cancel").addEventListener("click",close);
    $("data-settings-apply").addEventListener("click",apply);
    $("data-settings-restore").addEventListener("click",()=>{draft=copy(defaults);closePopover();renderFields();document.dispatchEvent(new Event("lubo:settings-time-updated"))});
    $("data-settings-dialog").addEventListener("cancel",event=>{event.preventDefault();close()});
    $("data-settings-dialog").addEventListener("click",event=>{if(event.target===$("data-settings-dialog"))close()});
    $("settings-time").addEventListener("click",event=>openPopover(event.currentTarget,"time"));
    $("data-settings-sources").addEventListener("click",event=>{
      if(event.target.matches(".data-settings-source-search"))return;
      const remove=event.target.closest("[data-remove-source]");
      if(remove){
        event.stopPropagation();
        const source=sourceDefs.find(item=>item.key===remove.dataset.removeSource);
        const option=source.options.find(item=>item.name===remove.dataset.removeName);
        if(option){draft[source.key]=draft[source.key].filter(id=>id!==option.id);updateSourceButton(source.key);if(anchor?.dataset.settingsSource===source.key)renderPopover(source.key)}
        return;
      }
      const button=event.target.closest("[data-settings-source]");
      if(button)openPopover(button,button.dataset.settingsSource);
    });
    $("data-settings-sources").addEventListener("keydown",event=>{
      if((event.key==="Enter"||event.key===" ")&&event.target.matches("[data-remove-source]")){
        event.preventDefault();event.target.click();
      }
      if(event.target.matches("[data-settings-source]")&&["Enter"," ","ArrowDown"].includes(event.key)){
        event.preventDefault();openPopover(event.target,event.target.dataset.settingsSource);
      }
    });
    $("data-settings-sources").addEventListener("input",event=>{
      if(event.target.matches(".data-settings-source-search")&&anchor===event.target.closest("[data-settings-source]"))renderPopover(anchor.dataset.settingsSource);
    });
    $("data-settings-dialog").addEventListener("click",event=>{
      const preset=event.target.closest("[data-time-preset]");
      if(preset){
        const now=new Date(),day=now.getDay();
        let from=new Date(now.getFullYear(),now.getMonth(),now.getDate());
        let to=new Date(from);
        if(preset.dataset.timePreset==="week"){
          from.setDate(from.getDate()-(day+6)%7);
          to=new Date(from);to.setDate(to.getDate()+6);
        }else if(preset.dataset.timePreset==="month"){
          from=new Date(now.getFullYear(),now.getMonth(),1);
          to=new Date(now.getFullYear(),now.getMonth()+1,0);
        }
        draft.time.mode="range";draft.time.from=isoDate(from);draft.time.to=isoDate(to);
        renderFields();closePopover();return;
      }
      const mode=event.target.closest("[data-time-mode]");
      if(mode){draft.time.mode=mode.dataset.timeMode;pendingStart=null;renderFields();renderPopover("time");return}
      const term=event.target.closest("[data-term]");
      if(term){draft.time.term=term.dataset.term;renderFields();closePopover();return}
      const shift=event.target.closest("[data-calendar-shift]");
      if(shift){calendarMonth=new Date(calendarMonth.getFullYear(),calendarMonth.getMonth()+Number(shift.dataset.calendarShift),1);renderPopover("time");return}
      const date=event.target.closest("[data-calendar-date]");
      if(date){
        const value=date.dataset.calendarDate;
        if(pendingStart===null){pendingStart=value;draft.time.from=value;draft.time.to=value;renderFields();renderPopover("time")}
        else{draft.time.from=pendingStart<value?pendingStart:value;draft.time.to=pendingStart<value?value:pendingStart;renderFields();closePopover()}
      }
    });
    $("data-settings-dialog").addEventListener("change",event=>{
      const input=event.target;
      if(input.matches("[data-date]")){draft.time[input.dataset.date]=input.value;draft.time.mode="range";renderFields();renderPopover("time");return}
      if(input.matches("[data-source]")){
        const values=draft[input.dataset.source];
        draft[input.dataset.source]=input.checked?[...values,input.value]:values.filter(value=>value!==input.value);
        updateSourceButton(input.dataset.source);
        anchor?.querySelector(".data-settings-source-search")?.focus();
      }
    });
    document.addEventListener("pointerdown",event=>{
      if(popover&&!popover.contains(event.target)&&!anchor?.contains(event.target))closePopover();
    },true);
    $("data-settings-dialog").addEventListener("keydown",event=>{
      if(event.key==="Escape"&&popover){event.preventDefault();event.stopPropagation();closePopover()}
    },true);
    window.addEventListener("resize",positionPopover);
  }
  function setTimeDraft(value){
    if(value?.type==="term"&&terms.includes(value.key))draft.time={...draft.time,mode:"semester",term:value.key};
    else if(value?.range){
      const [from,to]=value.range;
      draft.time={...draft.time,mode:"range",from:isoDate(new Date(from)),to:isoDate(new Date(to))};
    }
    renderFields();
    document.dispatchEvent(new Event("lubo:settings-time-updated"));
  }
  function setSourceDraft(key,values){
    const source=sourceDefs.find(item=>item.key===key);
    if(!source)return;
    draft[key]=values.filter(id=>source.options.some(option=>option.id===id));
    updateSourceButton(key);
  }
  return {init,get supervisionScales(){return publicState.supervisionScales},get time(){return publicState.time},get draftTime(){return copy(draft.time)},get termOptions(){return terms.map(term=>({value:term,label:term,range:null}))},get sourceDefs(){return sourceDefs},draftSource:key=>[...draft[key]],setTimeDraft,setSourceDraft};
})();
window.ledgerDataSettings=ledgerDataSettings;
