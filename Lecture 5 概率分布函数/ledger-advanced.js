const advancedFilter=(()=>{
  const applied={teachers:[],courses:[]};
  const hasApplied={teachers:false,courses:false};
  let draft=[],serial=0,context;
  const $=id=>document.getElementById(id);
  const escapeHtml=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const newCondition=(field="",operator="",value="")=>({id:++serial,field,operator,value});
  const activeFields=()=>fieldsForSummary(context.state.tab);
  const fieldByName=name=>activeFields().find(field=>field.name===name);
  const needsValue=operator=>operator!=="有数据"&&operator!=="暂无数据";
  const optionsFor=field=>{
    if(field.optionsSource==="colleges")return context.colleges;
    if(field.optionsSource==="supervisionScales")return window.ledgerDataSettings?.supervisionScales||[];
    return [];
  };
  function notifyApplied(){
    for(const [tab,id] of [["teachers","advanced-filter"],["courses","course-advanced-filter"]]){
      const button=$(id);
      const count=applied[tab].length;
      button.innerHTML=`高级筛选${count?` (${count})`:""} <span class="filter-icon"></span>`;
      button.classList.toggle("is-filtered",count>0);
      button.setAttribute("aria-label",count?`高级筛选，已应用${count}个条件`:"高级筛选");
    }
    document.dispatchEvent(new CustomEvent("ledger:filters-changed"));
  }
  function close(){
    $("advanced-panel").hidden=true;
    for(const id of ["advanced-filter","course-advanced-filter"]){
      $(id).classList.remove("active");
      $(id).setAttribute("aria-expanded","false");
    }
  }
  function open(){
    const saved=applied[context.state.tab];
    draft=hasApplied[context.state.tab]?(saved.length?saved.map(item=>newCondition(item.field,item.operator,item.value)):[newCondition()]):[
      newCondition("AI教评评分","大于等于","85"),
      newCondition()
    ];
    renderConditions();
    $("advanced-panel").hidden=false;
    const button=$(context.state.tab==="courses"?"course-advanced-filter":"advanced-filter");
    button.classList.add("active");
    button.setAttribute("aria-expanded","true");
  }
  function selectOptions(items,value,placeholder){
    return `<option value="" ${value?"":"selected"}>${escapeHtml(placeholder)}</option>${items.map(item=>`<option value="${escapeHtml(item)}" ${item===value?"selected":""}>${escapeHtml(item)}</option>`).join("")}`;
  }
  function valueControl(condition,field){
    if(field&&!needsValue(condition.operator))return '<span class="condition-empty" aria-hidden="true"></span>';
    if(field?.kind==="select"){
      const options=optionsFor(field);
      const placeholder=options.length?"参数":"暂无可用选项";
      return `<select class="condition-select condition-value-select ${condition.value?"":"placeholder"}" aria-label="筛选值" ${options.length?"":"disabled"}>${selectOptions(options,condition.value,placeholder)}</select>`;
    }
    const numeric=field&&["integer","score","percent"].includes(field.kind);
    const isPercent=field?.kind==="percent";
    const attrs=numeric?`type="number" min="0" ${field.kind==="score"||isPercent?'max="100"':""} step="${field.kind==="integer"?"1":"0.1"}"`:'type="text"';
    const input=`<input class="condition-input" ${attrs} aria-label="筛选值" placeholder="参数" value="${escapeHtml(condition.value)}" ${field?"":"disabled"}>`;
    return isPercent?`<span class="condition-value">${input}<span class="condition-unit">%</span></span>`:input;
  }
  function renderConditions(){
    const fields=activeFields();
    $("condition-list").innerHTML=draft.map(condition=>{
      const field=fieldByName(condition.field);
      const operators=field?.operators||[];
      return `<div class="condition-row" data-condition-id="${condition.id}">
        <select class="condition-select condition-field ${field?"":"placeholder"}" aria-label="类型">${selectOptions(fields.map(item=>item.name),condition.field,"类型")}</select>
        <select class="condition-select condition-operator ${condition.operator?"":"placeholder"}" aria-label="筛选条件" ${field?"":"disabled"}>${field?selectOptions(operators,condition.operator,"条件"):'<option value="">条件</option>'}</select>
        ${valueControl(condition,field)}
        <button class="remove-condition" type="button" aria-label="删除筛选条件"><img src="assets/ledger/filter-remove.svg" alt=""></button>
      </div>`;
    }).join("");
  }
  function onConditionChange(event){
    const row=event.target.closest("[data-condition-id]");
    if(!row)return;
    const condition=draft.find(item=>item.id===Number(row.dataset.conditionId));
    if(!condition)return;
    if(event.target.classList.contains("condition-field")){
      condition.field=event.target.value;
      condition.operator="";
      condition.value="";
      renderConditions();
    }else if(event.target.classList.contains("condition-operator")){
      condition.operator=event.target.value;
      condition.value="";
      renderConditions();
    }else if(event.target.classList.contains("condition-input")||event.target.classList.contains("condition-value-select")){
      condition.value=event.target.value;
    }
  }
  function validate(condition){
    const field=fieldByName(condition.field);
    if(!field||!field.operators.includes(condition.operator))return false;
    if(!needsValue(condition.operator))return true;
    if(String(condition.value).trim()==="")return false;
    if(["integer","score","percent"].includes(field.kind)){
      const number=Number(condition.value);
      if(!Number.isFinite(number)||number<0)return false;
      if(field.kind==="integer"&&!Number.isInteger(number))return false;
      if(["score","percent"].includes(field.kind)&&number>100)return false;
    }
    return true;
  }
  function apply(){
    const chosen=draft.filter(item=>item.field);
    if(chosen.some(item=>!validate(item))){context.toast("请完善筛选条件");return}
    applied[context.state.tab]=chosen.map(({field,operator,value})=>({field,operator,value:String(value).trim()}));
    hasApplied[context.state.tab]=true;
    notifyApplied();
    context.state.page=1;
    context.render();
    close();
  }
  function removeApplied(tab,index){
    if(!Object.hasOwn(applied,tab)||index<0||index>=applied[tab].length)return;
    applied[tab].splice(index,1);
    hasApplied[tab]=true;
    notifyApplied();
    if(context.state.tab===tab){context.state.page=1;context.render()}
  }
  const knownIndex={
    "教师姓名":0,"工号":1,"所属学院（教师）":2,"授课课程数":3,
    "已结束节次":4,"督导评价次数":5,"督导评价分数":6,
    "AI教评次数":7,"AI教评评分":8
  };
  function fieldValue(row,index,field){
    const isCourse=context.state.tab==="courses";
    const configured=isCourse?context.courseValue(row,index,field.name):ledgerColumnValue(row,index,field.name);
    if(configured!==undefined)return configured;
    if(Object.hasOwn(knownIndex,field.name))return row[knownIndex[field.name]];
    // 其余字段没有设计稿记录，使用稳定的演示值以验证筛选交互。
    if(index%17===0)return null;
    const hash=[...field.name].reduce((value,char)=>value+char.charCodeAt(0),0);
    if(field.kind==="percent")return Number((65+(index*7+hash)%35).toFixed(1));
    if(field.kind==="score")return Number((80+(index*3+hash)%20).toFixed(1));
    if(field.kind==="integer")return (index*3+hash)%12;
    if(field.optionsSource==="colleges")return isCourse?row.college:row[2];
    return null;
  }
  function matches(row,index){
    for(const condition of applied[context?.state.tab||"teachers"]){
      const field=fieldByName(condition.field);
      if(!field)continue;
      const value=fieldValue(row,index,field);
      const empty=value===null||value===undefined||value==="";
      if(condition.operator==="有数据"){if(empty)return false;continue}
      if(condition.operator==="暂无数据"){if(!empty)return false;continue}
      if(empty)return false;
      if(field.kind==="text"){
        if(!String(value).toLowerCase().includes(condition.value.toLowerCase()))return false;
      }else if(field.kind==="select"){
        const source=String(value),target=condition.value;
        if(condition.operator==="包含"?!source.includes(target):source!==target)return false;
      }else{
        const left=Number(value),right=Number(condition.value);
        const pass={"等于":left===right,"大于":left>right,"大于等于":left>=right,"小于":left<right,"小于等于":left<=right}[condition.operator];
        if(!pass)return false;
      }
    }
    return true;
  }
  function init(options){
    context=options;
    document.querySelector(".main").appendChild($("advanced-panel"));
    for(const id of ["advanced-filter","course-advanced-filter"]){
      $(id).setAttribute("aria-expanded","false");
      $(id).setAttribute("aria-controls","advanced-panel");
      $(id).addEventListener("click",event=>{
        event.stopPropagation();
        $("advanced-panel").hidden?open():close();
      });
    }
    $("advanced-panel").addEventListener("click",event=>event.stopPropagation());
    $("condition-list").addEventListener("change",onConditionChange);
    $("condition-list").addEventListener("input",event=>{
      if(event.target.classList.contains("condition-input"))onConditionChange(event);
    });
    $("condition-list").addEventListener("click",event=>{
      const button=event.target.closest(".remove-condition");
      if(!button)return;
      const id=Number(button.closest("[data-condition-id]").dataset.conditionId);
      draft=draft.filter(item=>item.id!==id);
      renderConditions();
    });
    $("add-condition").addEventListener("click",()=>{
      draft.push(newCondition());
      renderConditions();
      $("advanced-body")?.scrollTo?.({top:$("advanced-body").scrollHeight});
    });
    $("apply-filter").addEventListener("click",apply);
    let selectingFromDropdown=false;
    document.addEventListener("pointerdown",event=>{
      selectingFromDropdown=!!event.target.closest(".lubo-advanced-dropdown");
    },true);
    document.addEventListener("click",event=>{
      const fromDropdown=selectingFromDropdown||event.composedPath().some(node=>node instanceof Element&&node.classList.contains("lubo-advanced-dropdown"));
      selectingFromDropdown=false;
      if(!$("advanced-panel").hidden&&!fromDropdown&&!event.target.closest("#advanced-filter,#advanced-panel"))close();
    });
    document.addEventListener("keydown",event=>{if(event.key==="Escape")close()});
    notifyApplied();
  }
  return {init,matches,close,getApplied:tab=>(applied[tab]||[]).map(item=>{
    const field=filterFieldRules.find(rule=>rule.name===item.field&&rule.views.includes(tab));
    const value=needsValue(item.operator)?`${item.value}${field?.kind==="percent"?"%":""}`:"";
    return {...item,label:`${item.field}${item.operator}${value}`};
  }),removeApplied};
})();
window.advancedFilter=advancedFilter;
