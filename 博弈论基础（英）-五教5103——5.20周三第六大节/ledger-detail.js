const ledgerTeacherDetail=(()=>{
  const columns=[
    {id:"course",label:"课程名称",locked:true},{id:"classroom",label:"教学班"},{id:"date",label:"上课日期"},
    {id:"period",label:"节次"},{id:"room",label:"上课地点"},{id:"status",label:"AI教评状态"},
    {id:"scale",label:"AI教评量表"},{id:"score",label:"AI教评评分"},{id:"attendance",label:"学生出勤率"},{id:"headup",label:"学生抬头率"}
  ];
  const seed=[
    ["数据结构与算法","计科2401班","2026-09-01","3-4节 10:00-11:40","博学楼A201","已完成","课堂教学量表","92.6","96.4%","88.7%"],
    ["大学英语（二）","英语2402班","2026-09-02","3-4节 10:00-11:40","明德楼B305","已完成","语言教学量表","89.4","94.8%","86.2%"],
    ["高等数学（二）","数学2401班","2026-09-03","3-4节 10:00-11:40","致远楼C102","分析中","理论课程量表","—","97.1%","90.5%"],
    ["教育心理学","教育2403班","2026-09-04","3-4节 10:00-11:40","知行楼A408","已完成","课堂教学量表","87.8","93.6%","84.9%"],
    ["计算机网络","网工2401班","2026-09-07","3-4节 10:00-11:40","博学楼B206","待分析","实践教学量表","—","95.2%","89.3%"],
    ["微观经济学","经管2402班","2026-09-08","3-4节 10:00-11:40","经管楼C301","已完成","理论课程量表","91.3","92.7%","87.6%"],
    ["艺术概论","艺术2401班","2026-09-09","3-4节 10:00-11:40","艺教楼A105","已完成","课堂教学量表","93.1","98.0%","91.8%"],
    ["中国现当代文学","汉语2401班","2026-09-10","3-4节 10:00-11:40","文科楼B402","分析中","人文课程量表","—","96.5%","88.4%"],
    ["大学物理（二）","物理2402班","2026-09-11","3-4节 10:00-11:40","格物楼C204","已完成","实验教学量表","94.5","97.8%","92.1%"],
    ["思想道德与法治","思政2401班","2026-09-14","3-4节 10:00-11:40","明理楼A303","已完成","思政课程量表","90.7","95.9%","89.6%"]
  ];
  const allRows=Array.from({length:120},(_,index)=>{
    const values=[...seed[index%seed.length]];
    if(index>=seed.length){
      const date=new Date(`${values[2]}T00:00:00Z`);
      date.setUTCDate(date.getUTCDate()+Math.floor(index/seed.length)*14);
      values[2]=date.toISOString().slice(0,10);
    }
    return Object.fromEntries(columns.map((column,position)=>[column.id,values[position]]));
  });
  const $=id=>document.getElementById(id);
  const escapeHtml=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const storageKey="teaching-ledger-course-columns-v1";
  const defaultIds=columns.map(column=>column.id);
  function normalize(ids){
    if(!Array.isArray(ids))return [...defaultIds];
    const valid=[...new Set(ids.filter(id=>columns.some(column=>column.id===id)))];
    return ["course",...valid.filter(id=>id!=="course")];
  }
  function load(){try{return normalize(JSON.parse(localStorage.getItem(storageKey)))}catch{return [...defaultIds]}}
  let selected=load(),draft=[...selected],teacher=null,page=1,size=10,context,dragging="";
  const visibleColumns=()=>selected.map(id=>columns.find(column=>column.id===id)).filter(Boolean);
  const filtered=()=>{
    const query=$("teacher-course-search").value.trim().toLowerCase();
    return query?allRows.filter(row=>row.course.toLowerCase().includes(query)):allRows;
  };
  function render(){
    if(!teacher)return;
    const data=filtered(),pages=Math.max(1,Math.ceil(data.length/size)),shown=visibleColumns();
    page=Math.min(page,pages);
    $("teacher-detail-colgroup").innerHTML=shown.map(()=>'<col>').join("");
    $("teacher-detail-table").style.minWidth=`${Math.max(1000,Math.round(shown.length*167.2))}px`;
    $("teacher-detail-head").innerHTML=shown.map(column=>`<th scope="col" class="${column.id==="course"?"fixed-left":""}">${escapeHtml(column.label)}</th>`).join("");
    const current=data.slice((page-1)*size,page*size);
    $("teacher-detail-body").innerHTML=current.length?current.map(row=>`<tr>${shown.map(column=>`<td class="${column.id==="course"?"fixed-left":""}" title="${escapeHtml(row[column.id])}">${escapeHtml(row[column.id])}</td>`).join("")}</tr>`).join(""):`<tr><td colspan="${shown.length}" class="teacher-detail-empty">暂无数据</td></tr>`;
    const first=Math.max(1,Math.min(page-2,pages-4));
    const numbers=Array.from({length:Math.min(5,pages)},(_,index)=>first+index);
    $("teacher-detail-pagination").innerHTML=`<span>共 ${data.length} 条</span><button type="button" data-detail-page="${page-1}" ${page===1?"disabled":""} aria-label="上一页">❮</button>${numbers.map(n=>`<button type="button" data-detail-page="${n}" class="${n===page?"current":""}" ${n===page?'aria-current="page"':""}>${n}</button>`).join("")}<button type="button" data-detail-page="${page+1}" ${page===pages?"disabled":""} aria-label="下一页">❯</button><select id="teacher-detail-page-size" aria-label="每页显示条数"><option value="10" ${size===10?"selected":""}>10条/页</option><option value="20" ${size===20?"selected":""}>20条/页</option><option value="50" ${size===50?"selected":""}>50条/页</option></select>`;
  }
  function syncRange(){$("teacher-detail-range").textContent=$("statistics-range").textContent}
  function show(row){
    teacher=row;
    page=1;
    $("teacher-course-search").value="";
    $("teacher-detail-title").textContent=`${row[0]} · 课堂列表`;
    syncRange();
    render();
  }
  function exportCsv(){
    const shown=visibleColumns();
    const lines=[shown.map(column=>column.label),...filtered().map(row=>shown.map(column=>row[column.id]))];
    const csv="\uFEFF"+lines.map(line=>line.map(value=>`"${String(value??"").replace(/"/g,'""')}"`).join(",")).join("\r\n");
    const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
    const link=document.createElement("a");link.href=url;link.download=`${teacher[0]}-课堂列表.csv`;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    context.toast("数据已导出");
  }
  function renderConfig(){
    const body=$("teacher-detail-columns-body"),scroll=body.scrollTop;
    body.innerHTML=`<section class="column-group"><h3>已显示字段</h3><div class="column-items">${draft.map(id=>{
      const column=columns.find(item=>item.id===id);
      return `<div class="column-item is-visible ${column.locked?"is-locked":""}" data-column-id="${id}" ${column.locked?"":'draggable="true"'}><span class="column-grip" aria-hidden="true"></span><label><input class="column-check" type="checkbox" value="${id}" checked ${column.locked?"disabled":""}><span>${escapeHtml(column.label)}</span></label></div>`;
    }).join("")}</div></section>${draft.length<columns.length?`<section class="column-group"><h3>未显示字段</h3><div class="column-items">${columns.filter(column=>!draft.includes(column.id)).map(column=>`<div class="column-item" data-column-id="${column.id}"><label><input class="column-check" type="checkbox" value="${column.id}"><span>${escapeHtml(column.label)}</span></label></div>`).join("")}</div></section>`:""}`;
    body.scrollTop=scroll;
  }
  function closeConfig(){$("teacher-detail-columns-dialog").close();$("teacher-detail-columns").setAttribute("aria-expanded","false")}
  function openConfig(){draft=[...selected];renderConfig();$("teacher-detail-columns-dialog").showModal();$("teacher-detail-columns").setAttribute("aria-expanded","true")}
  function applyConfig(){selected=normalize(draft);try{localStorage.setItem(storageKey,JSON.stringify(selected))}catch{}render();closeConfig();context.toast("列表配置已保存")}
  function init(options){
    context=options;
    $("teacher-detail-back").addEventListener("click",options.onBack);
    $("teacher-course-search").addEventListener("input",()=>{page=1;render()});
    $("teacher-detail-export").addEventListener("click",exportCsv);
    $("teacher-detail-pagination").addEventListener("click",event=>{const button=event.target.closest("[data-detail-page]");if(button&&!button.disabled){page=Number(button.dataset.detailPage);render()}});
    $("teacher-detail-pagination").addEventListener("change",event=>{if(event.target.id==="teacher-detail-page-size"){size=Number(event.target.value);page=1;render()}});
    $("teacher-detail-columns").addEventListener("click",openConfig);
    $("teacher-detail-columns-close").addEventListener("click",closeConfig);
    $("teacher-detail-columns-cancel").addEventListener("click",closeConfig);
    $("teacher-detail-columns-apply").addEventListener("click",applyConfig);
    $("teacher-detail-columns-restore").addEventListener("click",()=>{draft=[...defaultIds];renderConfig();$("teacher-detail-columns-body").scrollTop=0});
    $("teacher-detail-columns-dialog").addEventListener("cancel",event=>{event.preventDefault();closeConfig()});
    $("teacher-detail-columns-body").addEventListener("change",event=>{
      const input=event.target.closest(".column-check");if(!input)return;
      draft=input.checked?[...draft,input.value]:draft.filter(id=>id!==input.value);
      renderConfig();
    });
    $("teacher-detail-columns-body").addEventListener("dragstart",event=>{
      const item=event.target.closest(".column-item.is-visible:not(.is-locked)");if(!item)return;
      dragging=item.dataset.columnId;event.dataTransfer.effectAllowed="move";event.dataTransfer.setData("text/plain",dragging);
    });
    $("teacher-detail-columns-body").addEventListener("dragover",event=>{
      const item=event.target.closest(".column-item.is-visible:not(.is-locked)");if(!item)return;
      event.preventDefault();event.dataTransfer.dropEffect="move";item.classList.add("drop-target");
    });
    $("teacher-detail-columns-body").addEventListener("dragleave",event=>event.target.closest(".column-item")?.classList.remove("drop-target"));
    $("teacher-detail-columns-body").addEventListener("dragend",()=>{dragging="";$("teacher-detail-columns-body").querySelectorAll(".drop-target").forEach(item=>item.classList.remove("drop-target"))});
    $("teacher-detail-columns-body").addEventListener("drop",event=>{
      event.preventDefault();$("teacher-detail-columns-body").querySelectorAll(".drop-target").forEach(item=>item.classList.remove("drop-target"));
      const target=event.target.closest(".column-item.is-visible:not(.is-locked)");
      const source=event.dataTransfer.getData("text/plain")||dragging;dragging="";
      if(!target||!draft.includes(source)||source===target.dataset.columnId||source==="course")return;
      const after=event.clientY>target.getBoundingClientRect().top+target.getBoundingClientRect().height/2;
      draft=draft.filter(id=>id!==source);draft.splice(draft.indexOf(target.dataset.columnId)+(after?1:0),0,source);renderConfig();
    });
  }
  return {init,show,syncRange};
})();
