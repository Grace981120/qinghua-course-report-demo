// 课程汇总首屏与 Figma 481:15941 一致；完整可选字段参考 296:56396。
const ledgerCourse=(()=>{
  const columns=[
    {id:"course",label:"课程名称",group:"基础信息",locked:true},{id:"code",label:"课程编号",group:"基础信息"},
    {id:"classroom",label:"教学班",group:"基础信息"},{id:"teacher",label:"授课教师",group:"基础信息"},
    {id:"college",label:"开课学院",configLabel:"开课院系",group:"基础信息"},{id:"term",label:"学年学期",group:"基础信息"},
    {id:"students",label:"学生人数",group:"基础信息",kind:"integer"},{id:"ended",label:"已结束节次",group:"基础信息",kind:"integer"},
    {id:"supervisionCount",label:"督导评价次数",group:"督导教评",kind:"integer"},{id:"supervisionScore",label:"督导评价分数",group:"督导教评",kind:"score"},
    {id:"aiCount",label:"AI教评次数",group:"AI教评",kind:"integer"},{id:"aiScore",label:"AI教评评分",group:"AI教评",kind:"score"},
    {id:"studentReviewCount",label:"学生评教人数",group:"学生评教",kind:"integer"},{id:"studentReviewScore",label:"学生评教平均分",group:"学生评教",kind:"score"},
    {id:"selfReviewCount",label:"教师自评份数",group:"教师自评",kind:"integer"},{id:"selfReviewScore",label:"教师自评平均分",group:"教师自评",kind:"score"},
    {id:"supervisorCount",label:"督导人数",group:"督导教评",kind:"integer"},{id:"reviewerCount",label:"督导评价人数",group:"督导教评",kind:"integer"},
    {id:"supervisionScale",label:"督导评价量表",group:"督导教评"},
    {id:"absenceCount",label:"缺课次数",group:"AI课堂监测",kind:"integer"},{id:"frontSeatRate",label:"前排就坐率",group:"AI课堂监测",kind:"percent"},
    {id:"studentAttendanceRate",label:"学生出勤率",group:"AI课堂监测",kind:"percent"},{id:"studentLateRate",label:"学生迟到率",group:"AI课堂监测",kind:"percent"},
    {id:"studentEarlyRate",label:"学生早退率",group:"AI课堂监测",kind:"percent"},{id:"studentHeadUpRate",label:"学生抬头率",group:"AI课堂监测",kind:"percent"},
    {id:"studentEngagement",label:"学生参与度",group:"AI课堂监测",kind:"percent"},{id:"teacherAttendanceRate",label:"教师出勤率",group:"AI课堂监测",kind:"percent"},
    {id:"teacherEarlyCount",label:"教师早退次数",group:"AI课堂监测",kind:"integer"},{id:"teacherLateCount",label:"教师迟到次数",group:"AI课堂监测",kind:"integer"},
    {id:"attendanceRate",label:"出勤率",group:"AI课堂监测",kind:"percent"},{id:"onTimeStartRate",label:"准时上课率",group:"AI课堂监测",kind:"percent"},
    {id:"onTimeEndRate",label:"准时下课率",group:"AI课堂监测",kind:"percent"},{id:"sensitiveWordCount",label:"敏感词次数",group:"AI课堂监测",kind:"integer"},
    {id:"classroomCoverage",label:"课堂管理覆盖率",group:"AI课堂监测",kind:"percent"},{id:"teacherAbnormalCount",label:"教师异常行为",group:"AI课堂监测",kind:"integer"},
    {id:"averageSpeechRate",label:"平均语速",group:"AI课堂监测",kind:"integer"}
  ];
  const byId=new Map(columns.map(column=>[column.id,column]));
  const defaults=["course","code","classroom","teacher","college","term","students","ended","aiScore"];
  const groups=["基础信息","督导教评","AI教评","学生评教","教师自评","AI课堂监测"];
  const term="2026-2027学年第一学期";
  const seed=[
    ["数据结构与算法","KC2026001","计科2401班","张伟","计算机学院",46,32,92.4],
    ["大学英语（二）","KC2026002","英语2402班","李娜","外国语学院",38,30,89.7],
    ["高等数学（二）","KC2026003","数学2401班","王磊","数学学院",52,34,94.1],
    ["教育心理学","KC2026004","教育2403班","陈静","教育学院",41,28,87.6],
    ["计算机网络","KC2026005","网工2401班","刘洋","信息工程学院",44,31,91.8],
    ["微观经济学","KC2026006","经管2402班","赵敏","经济管理学院",49,29,90.5],
    ["艺术概论","KC2026007","艺术2401班","周杰","艺术学院",35,26,93.2],
    ["中国现当代文学","KC2026008","汉语2401班","孙悦","文学院",43,33,88.9],
    ["大学物理（二）","KC2026009","物理2402班","吴昊","物理学院",47,32,95.0],
    ["思想道德与法治","KC2026010","思政2401班","郑欣","马克思主义学院",50,30,91.3]
  ];
  const rows=Array.from({length:120},(_,index)=>{
    const item=seed[index%seed.length];
    return {index,course:item[0],code:index<10?item[1]:`KC2026${String(index+1).padStart(3,"0")}`,classroom:item[2],teacher:item[3],college:item[4],term,students:item[5],ended:item[6],aiScore:item[7]};
  });
  const colleges=[...new Set(seed.map(item=>item[4]))];
  const $=id=>document.getElementById(id);
  const escapeHtml=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const storageKey="teaching-ledger-course-columns-v1";
  const aliases={"课程名称":"course","课程编号":"code","授课班级":"classroom","教学班":"classroom","教师姓名":"teacher","授课教师":"teacher","开课学院（课程）":"college","开课学院":"college","学生人数":"students","已结束节次":"ended","AI教评评分":"aiScore","AI教评次数":"aiCount","督导评价次数":"supervisionCount","督导评价分数":"supervisionScore","督导人数":"supervisorCount","督导评价人数":"reviewerCount","督导评价量表":"supervisionScale","学生评教人次":"studentReviewCount","学生评教人数":"studentReviewCount","学生评教平均分":"studentReviewScore","教师自评份数":"selfReviewCount","教师自评平均分":"selfReviewScore","教师异常行为次数":"teacherAbnormalCount"};
  for(const column of columns){aliases[column.label]??=column.id;if(column.configLabel)aliases[column.configLabel]??=column.id}
  function normalize(ids){
    if(!Array.isArray(ids))return [...defaults];
    const valid=[...new Set(ids.filter(id=>byId.has(id)&&id!=="course"))];
    return ["course",...valid];
  }
  function load(){try{const saved=JSON.parse(localStorage.getItem(storageKey));return saved?normalize(saved):[...defaults]}catch{return [...defaults]}}
  let selected=load(),draft=[...selected],context,dragging="",renderedSignature="";
  const visible=()=>selected.map(id=>byId.get(id)).filter(Boolean);
  function fieldValue(row,index,nameOrId){
    const id=byId.has(nameOrId)?nameOrId:aliases[nameOrId];
    if(!id)return undefined;
    if(Object.hasOwn(row,id))return row[id];
    if(id==="supervisionScale")return ledgerDataSettings.supervisionScales[0]||null;
    const column=byId.get(id);
    if(!column)return undefined;
    const salt=[...id].reduce((sum,char)=>sum+char.charCodeAt(0),0);
    if(column.kind==="percent")return id.includes("Late")||id.includes("Early")?(index*3+salt)%10:65+(index*7+salt)%35;
    if(column.kind==="score")return Number((82+(index*3+salt)%17+(index%3)*.1).toFixed(1));
    if(column.kind==="integer")return id==="averageSpeechRate"?180+(index*7)%80:(index*3+salt)%12;
    return null;
  }
  function display(row,column){
    const value=fieldValue(row,row.index,column.id);
    if(value===null||value===undefined||value==="")return "—";
    if(column.kind==="score")return Number(value).toFixed(1);
    return column.kind==="percent"?`${value}%`:String(value);
  }
  function filtered(){
    const query=$("course-search").value.trim().toLowerCase(),college=$("course-college").value;
    return rows.filter(row=>(!college||row.college===college)&&(!query||[row.course,row.code,row.classroom,row.teacher].some(value=>value.toLowerCase().includes(query)))&&advancedFilter.matches(row,row.index));
  }
  function updateShadows(){
    const frame=document.querySelector(".course-table-frame"),wrap=frame.querySelector(".table-wrap");
    frame.classList.toggle("is-scrolled-left",wrap.scrollLeft>1);
    frame.classList.toggle("is-scrolled-right",wrap.scrollLeft+wrap.clientWidth<wrap.scrollWidth-1);
  }
  function render(){
    const data=filtered(),size=context.state.size,pages=Math.max(1,Math.ceil(data.length/size));
    context.state.page=Math.min(context.state.page,pages);
    const shown=visible(),signature=shown.map(column=>column.id).join("|");
    if(signature!==renderedSignature){
      $("course-table-columns").innerHTML=shown.map(column=>`<col style="width:${column.id==="course"?200:column.id==="term"?220:167.4286}px">`).join("")+'<col style="width:80px">';
      $("course-table-head").innerHTML=shown.map((column,index)=>`<th scope="col" class="${index===0?"fixed-left":""}">${escapeHtml(column.label)}</th>`).join("")+'<th scope="col" class="fixed-right">操作</th>';
      const width=shown.reduce((sum,column)=>sum+(column.id==="course"?200:column.id==="term"?220:167.4286),80);
      $("course-table").style.minWidth=`${Math.max(1672,Math.round(width))}px`;
      renderedSignature=signature;
    }
    const current=data.slice((context.state.page-1)*size,context.state.page*size);
    $("course-table-body").innerHTML=current.length?current.map((row,index)=>{
      const resultIndex=(context.state.page-1)*size+index;
      const cells=shown.map((column,position)=>{
        const value=escapeHtml(display(row,column));
        return `<td class="${position===0?"fixed-left":""}" title="${value}">${position===0?`<button type="button" class="link-btn" data-course-detail="${resultIndex}">${value}</button>`:value}</td>`;
      }).join("");
      return `<tr>${cells}<td class="fixed-right"><button type="button" class="link-btn" data-course-detail="${resultIndex}">详情</button></td></tr>`;
    }).join(""):`<tr><td class="course-empty" colspan="${shown.length+1}">暂无数据</td></tr>`;
    const first=Math.max(1,Math.min(context.state.page-2,pages-4));
    const numbers=Array.from({length:Math.min(5,pages)},(_,index)=>first+index);
    $("course-pagination").innerHTML=`<span>共 ${data.length} 条</span><button type="button" data-course-page="${context.state.page-1}" ${context.state.page===1?"disabled":""} aria-label="上一页">❮</button>${numbers.map(n=>`<button type="button" data-course-page="${n}" class="${n===context.state.page?"current":""}" ${n===context.state.page?'aria-current="page"':""}>${n}</button>`).join("")}<button type="button" data-course-page="${context.state.page+1}" ${context.state.page===pages?"disabled":""} aria-label="下一页">❯</button><select id="course-page-size" aria-label="每页显示条数"><option value="10" ${size===10?"selected":""}>10条/页</option><option value="20" ${size===20?"selected":""}>20条/页</option><option value="50" ${size===50?"selected":""}>50条/页</option></select>`;
    updateShadows();
  }
  function exportCsv(){
    const shown=visible(),lines=[shown.map(column=>column.label),...filtered().map(row=>shown.map(column=>display(row,column)))];
    const csv="\uFEFF"+lines.map(line=>line.map(value=>`"${String(value??"").replace(/"/g,'""')}"`).join(",")).join("\r\n");
    const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
    const link=document.createElement("a");link.href=url;link.download="教学质量台账-课程汇总.csv";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    context.toast("数据已导出");
  }
  function configRow(column,isVisible){
    return `<div class="column-item ${isVisible?"is-visible":""} ${column.locked?"is-locked":""}" data-column-id="${column.id}" ${isVisible&&!column.locked?'draggable="true"':""}>${isVisible?'<span class="column-grip" aria-hidden="true"></span>':""}<label><input class="column-check" type="checkbox" value="${column.id}" ${isVisible?"checked":""} ${column.locked?"disabled":""}><span>${escapeHtml(column.configLabel||column.label)}</span></label></div>`;
  }
  function renderConfig(){
    const body=$("course-columns-body"),scroll=body.scrollTop;
    const sections=[`<section class="column-group"><h3>已显示字段</h3><div class="column-items">${draft.map(id=>configRow(byId.get(id),true)).join("")}</div></section>`];
    for(const group of groups){
      const hidden=columns.filter(column=>column.group===group&&!draft.includes(column.id));
      if(hidden.length)sections.push(`<section class="column-group"><h3>${group}</h3><div class="column-items">${hidden.map(column=>configRow(column,false)).join("")}</div></section>`);
    }
    body.innerHTML=sections.join("");body.scrollTop=scroll;
  }
  function closeConfig(){$("course-columns-dialog").close();$("course-column-settings").setAttribute("aria-expanded","false")}
  function openConfig(){draft=[...selected];renderConfig();$("course-columns-dialog").showModal();$("course-column-settings").setAttribute("aria-expanded","true")}
  function applyConfig(){selected=normalize(draft);try{localStorage.setItem(storageKey,JSON.stringify(selected))}catch{}render();closeConfig();context.toast("列表配置已保存")}
  function init(options){
    context=options;
    $("course-college").insertAdjacentHTML("beforeend",colleges.map(name=>`<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join(""));
    $("course-college").addEventListener("change",()=>{context.state.page=1;render()});
    $("course-search").addEventListener("input",()=>{context.state.page=1;render()});
    $("course-export").addEventListener("click",exportCsv);
    $("course-pagination").addEventListener("click",event=>{const button=event.target.closest("[data-course-page]");if(button&&!button.disabled){context.state.page=Number(button.dataset.coursePage);render()}});
    $("course-pagination").addEventListener("change",event=>{if(event.target.id==="course-page-size"){context.state.size=Number(event.target.value);context.state.page=1;render()}});
    $("course-table-body").addEventListener("click",event=>{const button=event.target.closest("[data-course-detail]");if(button){const row=filtered()[Number(button.dataset.courseDetail)];if(row)context.onDetail(row)}});
    document.querySelector(".course-table-frame .table-wrap").addEventListener("scroll",updateShadows,{passive:true});
    window.addEventListener("resize",updateShadows);
    $("course-column-settings").addEventListener("click",openConfig);
    $("course-columns-close").addEventListener("click",closeConfig);
    $("course-columns-cancel").addEventListener("click",closeConfig);
    $("course-columns-apply").addEventListener("click",applyConfig);
    $("course-columns-restore").addEventListener("click",()=>{draft=[...defaults];renderConfig();$("course-columns-body").scrollTop=0});
    $("course-columns-dialog").addEventListener("cancel",event=>{event.preventDefault();closeConfig()});
    $("course-columns-body").addEventListener("change",event=>{
      const input=event.target.closest(".column-check");if(!input)return;
      draft=input.checked?[...draft,input.value]:draft.filter(id=>id!==input.value);renderConfig();
    });
    $("course-columns-body").addEventListener("dragstart",event=>{
      const item=event.target.closest(".column-item.is-visible:not(.is-locked)");if(!item)return;
      dragging=item.dataset.columnId;event.dataTransfer.effectAllowed="move";event.dataTransfer.setData("text/plain",dragging);
    });
    $("course-columns-body").addEventListener("dragover",event=>{
      const item=event.target.closest(".column-item.is-visible:not(.is-locked)");if(!item)return;
      event.preventDefault();event.dataTransfer.dropEffect="move";item.classList.add("drop-target");
    });
    $("course-columns-body").addEventListener("dragleave",event=>event.target.closest(".column-item")?.classList.remove("drop-target"));
    $("course-columns-body").addEventListener("dragend",()=>{dragging="";$("course-columns-body").querySelectorAll(".drop-target").forEach(item=>item.classList.remove("drop-target"))});
    $("course-columns-body").addEventListener("drop",event=>{
      event.preventDefault();$("course-columns-body").querySelectorAll(".drop-target").forEach(item=>item.classList.remove("drop-target"));
      const target=event.target.closest(".column-item.is-visible:not(.is-locked)");const source=event.dataTransfer.getData("text/plain")||dragging;dragging="";
      if(!target||!draft.includes(source)||source===target.dataset.columnId||source==="course")return;
      const after=event.clientY>target.getBoundingClientRect().top+target.getBoundingClientRect().height/2;
      draft=draft.filter(id=>id!==source);draft.splice(draft.indexOf(target.dataset.columnId)+(after?1:0),0,source);renderConfig();
    });
  }
  return {init,render,fieldValue,updateShadows,findByCode:code=>rows.find(row=>row.code===code)};
})();
