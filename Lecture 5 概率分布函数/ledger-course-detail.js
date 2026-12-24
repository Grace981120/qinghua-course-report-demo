const ledgerCourseDetail=(()=>{
  const columns=[
    {id:"date",label:"上课日期",locked:true},
    {id:"period",label:"节次",locked:true},
    {id:"room",label:"上课地点"},
    {id:"status",label:"AI教评状态"},
    {id:"scale",label:"AI教评量表"},
    {id:"score",label:"AI教评评分"},
    {id:"attendance",label:"学生出勤率"},
    {id:"headup",label:"学生抬头率"},
    {id:"engagement",label:"学生参与度"},
    {id:"teacherStatus",label:"教师到课状态"},
    {id:"exceptions",label:"异常项"}
  ];
  const sample=[
    ["博学楼A201","已完成","92.6","96.4%","88.7%","88.7%","正常","无"],
    ["明德楼B305","已完成","—","—","—","—","正常","无"],
    ["致远楼C102","分析中","—","97.1%","90.5%","90.5%","早退","无"],
    ["知行楼A408","已完成","87.8","93.6%","84.9%","84.9%","迟到、早退","教师迟到"],
    ["博学楼B206","待分析","—","95.2%","89.3%","89.3%","正常","无"],
    ["经管楼C301","已完成","91.3","92.7%","87.6%","87.6%","正常","无"],
    ["艺教楼A105","已完成","93.1","98.0%","91.8%","91.8%","正常","无"],
    ["文科楼B402","分析中","—","96.5%","88.4%","88.4%","正常","无"],
    ["格物楼C204","已完成","94.5","97.8%","92.1%","92.1%","正常","无"],
    ["明理楼A303","已完成","90.7","95.9%","89.6%","89.6%","正常","无"]
  ];
  const allRows=Array.from({length:120},(_,index)=>{
    const date=new Date(Date.UTC(2026,8,1));
    let days=0;
    while(days<index){
      date.setUTCDate(date.getUTCDate()+1);
      if(date.getUTCDay()!==0&&date.getUTCDay()!==6)days++;
    }
    const values=sample[index%sample.length];
    return {date:date.toISOString().slice(0,10),period:"3–4节 10:00–11:40",room:values[0],status:values[1],scale:"课堂教学量表",score:values[2],attendance:values[3],headup:values[4],engagement:values[5],teacherStatus:values[6],exceptions:values[7]};
  });
  const $=id=>document.getElementById(id);
  const escapeHtml=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const storageKey="teaching-ledger-course-detail-columns-v1";
  const defaults=columns.map(column=>column.id);
  function normalize(ids){
    if(!Array.isArray(ids))return [...defaults];
    return ["date","period",...new Set(ids.filter(id=>id!=="date"&&id!=="period"&&columns.some(column=>column.id===id)))];
  }
  function load(){try{return normalize(JSON.parse(localStorage.getItem(storageKey)))}catch{return [...defaults]}}
  let selected=load(),draft=[...selected],course=null,page=1,size=10,context,dragging="";
  const shown=()=>selected.map(id=>columns.find(column=>column.id===id)).filter(Boolean);
  function filtered(){return allRows}
  function render(){
    if(!course)return;
    const data=filtered(),currentColumns=shown(),pages=Math.max(1,Math.ceil(data.length/size));
    page=Math.min(page,pages);
    $("course-detail-colgroup").innerHTML=currentColumns.map(()=>'<col>').join("");
    $("course-detail-table").style.minWidth=`${Math.max(1672,currentColumns.length*152)}px`;
    $("course-detail-head").innerHTML=currentColumns.map(column=>`<th scope="col" class="${column.id==="date"||column.id==="period"?"fixed-left":""}">${escapeHtml(column.label)}</th>`).join("");
    const current=data.slice((page-1)*size,page*size);
    $("course-detail-body").innerHTML=current.length?current.map(row=>`<tr>${currentColumns.map(column=>`<td class="${column.id==="date"||column.id==="period"?"fixed-left":""}" title="${escapeHtml(row[column.id])}">${escapeHtml(row[column.id])}</td>`).join("")}</tr>`).join(""):`<tr><td class="course-detail-empty" colspan="${currentColumns.length}">暂无数据</td></tr>`;
    const first=Math.max(1,Math.min(page-2,pages-4));
    const numbers=Array.from({length:Math.min(5,pages)},(_,index)=>first+index);
    $("course-detail-pagination").innerHTML=`<span>共 ${data.length} 条</span><button type="button" data-course-detail-page="${page-1}" ${page===1?"disabled":""} aria-label="上一页">❮</button>${numbers.map(n=>`<button type="button" data-course-detail-page="${n}" class="${n===page?"current":""}" ${n===page?'aria-current="page"':""}>${n}</button>`).join("")}<button type="button" data-course-detail-page="${page+1}" ${page===pages?"disabled":""} aria-label="下一页">❯</button><select id="course-detail-page-size" aria-label="每页显示条数"><option value="10" ${size===10?"selected":""}>10条/页</option><option value="20" ${size===20?"selected":""}>20条/页</option><option value="50" ${size===50?"selected":""}>50条/页</option></select>`;
  }
  function show(row){
    course=row;page=1;
    $("course-detail-title").textContent=`${row.course} · ${row.teacher} · ${row.classroom} · 课堂列表`;
    $("course-detail-range").textContent=$("statistics-range").textContent;
    render();
  }
  function exportCsv(){
    if(!course)return;
    const currentColumns=shown();
    const lines=[currentColumns.map(column=>column.label),...filtered().map(row=>currentColumns.map(column=>row[column.id]))];
    const csv="\uFEFF"+lines.map(line=>line.map(value=>`"${String(value??"").replace(/"/g,'""')}"`).join(",")).join("\r\n");
    const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
    const link=document.createElement("a");link.href=url;link.download=`${course.course}-课堂列表.csv`;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    context.toast("数据已导出");
  }
  function configRow(column,visible){
    return `<div class="column-item ${visible?"is-visible":""} ${column.locked?"is-locked":""}" data-column-id="${column.id}" ${visible&&!column.locked?'draggable="true"':""}>${visible?'<span class="column-grip" aria-hidden="true"></span>':""}<label><input class="column-check" type="checkbox" value="${column.id}" ${visible?"checked":""} ${column.locked?"disabled":""}><span>${escapeHtml(column.label)}</span></label></div>`;
  }
  function renderConfig(){
    const body=$("course-detail-columns-body"),scroll=body.scrollTop;
    body.innerHTML=`<section class="column-group"><h3>已显示字段</h3><div class="column-items">${draft.map(id=>configRow(columns.find(column=>column.id===id),true)).join("")}</div></section>${draft.length<columns.length?`<section class="column-group"><h3>未显示字段</h3><div class="column-items">${columns.filter(column=>!draft.includes(column.id)).map(column=>configRow(column,false)).join("")}</div></section>`:""}`;
    body.scrollTop=scroll;
  }
  function closeConfig(){$("course-detail-columns-dialog").close();$("course-detail-columns").setAttribute("aria-expanded","false")}
  function openConfig(){draft=[...selected];renderConfig();$("course-detail-columns-dialog").showModal();$("course-detail-columns").setAttribute("aria-expanded","true")}
  function init(options){
    context=options;
    $("course-detail-back").addEventListener("click",options.onBack);
    $("course-detail-export").addEventListener("click",exportCsv);
    $("course-detail-pagination").addEventListener("click",event=>{const button=event.target.closest("[data-course-detail-page]");if(button&&!button.disabled){page=Number(button.dataset.courseDetailPage);render()}});
    $("course-detail-pagination").addEventListener("change",event=>{if(event.target.id==="course-detail-page-size"){size=Number(event.target.value);page=1;render()}});
    $("course-detail-columns").addEventListener("click",openConfig);
    $("course-detail-columns-close").addEventListener("click",closeConfig);
    $("course-detail-columns-cancel").addEventListener("click",closeConfig);
    $("course-detail-columns-apply").addEventListener("click",()=>{selected=normalize(draft);try{localStorage.setItem(storageKey,JSON.stringify(selected))}catch{}render();closeConfig();context.toast("列表配置已保存")});
    $("course-detail-columns-restore").addEventListener("click",()=>{draft=[...defaults];renderConfig();$("course-detail-columns-body").scrollTop=0});
    $("course-detail-columns-dialog").addEventListener("cancel",event=>{event.preventDefault();closeConfig()});
    $("course-detail-columns-body").addEventListener("change",event=>{const input=event.target.closest(".column-check");if(!input)return;draft=input.checked?[...draft,input.value]:draft.filter(id=>id!==input.value);renderConfig()});
    $("course-detail-columns-body").addEventListener("dragstart",event=>{const item=event.target.closest(".column-item.is-visible:not(.is-locked)");if(!item)return;dragging=item.dataset.columnId;event.dataTransfer.effectAllowed="move";event.dataTransfer.setData("text/plain",dragging)});
    $("course-detail-columns-body").addEventListener("dragover",event=>{const item=event.target.closest(".column-item.is-visible:not(.is-locked)");if(!item)return;event.preventDefault();event.dataTransfer.dropEffect="move";item.classList.add("drop-target")});
    $("course-detail-columns-body").addEventListener("dragleave",event=>event.target.closest(".column-item")?.classList.remove("drop-target"));
    $("course-detail-columns-body").addEventListener("dragend",()=>{dragging="";$("course-detail-columns-body").querySelectorAll(".drop-target").forEach(item=>item.classList.remove("drop-target"))});
    $("course-detail-columns-body").addEventListener("drop",event=>{
      event.preventDefault();$("course-detail-columns-body").querySelectorAll(".drop-target").forEach(item=>item.classList.remove("drop-target"));
      const target=event.target.closest(".column-item.is-visible:not(.is-locked)"),source=event.dataTransfer.getData("text/plain")||dragging;dragging="";
      if(!target||!draft.includes(source)||source===target.dataset.columnId||source==="date"||source==="period")return;
      const after=event.clientY>target.getBoundingClientRect().top+target.getBoundingClientRect().height/2;
      draft=draft.filter(id=>id!==source);draft.splice(draft.indexOf(target.dataset.columnId)+(after?1:0),0,source);renderConfig();
    });
  }
  return {init,show};
})();
