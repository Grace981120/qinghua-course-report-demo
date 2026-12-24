const seed = [
  ["张伟","T000000127","计算机学院",5,64,4,92.6,61,91.8],
  ["李娜","T000000238","外国语学院",4,48,3,88.9,46,90.2],
  ["王磊","T000000315","数学学院",6,72,5,94.1,69,93.5],
  ["陈静","T000000426","教育学院",3,36,2,86.7,35,88.4],
  ["刘洋","T000000509","信息工程学院",7,84,6,91.3,80,92.1],
  ["赵敏","T000000634","经济管理学院",5,58,4,89.5,56,90.7],
  ["周杰","T000000718","艺术学院",4,45,3,93.2,43,94.0],
  ["孙悦","T000000842","文学院",6,68,5,87.8,65,89.6],
  ["吴昊","T000000956","物理学院",3,32,2,95.0,31,94.3],
  ["郑欣","T000001073","马克思主义学院",5,60,4,90.6,57,91.4]
];
const rows = Array.from({length:120},(_,i)=>{
  if(i<seed.length)return seed[i];
  const base=seed[i%seed.length];
  return [base[0],`T${String(1200+i*17).padStart(9,"0")}`,base[2],base[3],base[4],base[5],base[6],i%13===0?null:base[7],i%13===0?null:base[8]];
});
const $=id=>document.getElementById(id);
const state={page:1,size:10,section:"教学质量台账",tab:"teachers",detailTeacherIndex:null,detailCourseCode:null};
const colleges=[...new Set(seed.map(row=>row[2]))];
for(const name of colleges){const option=document.createElement("option");option.value=name;option.textContent=name;$("college").append(option)}
function filtered(){
  const q=$("search").value.trim().toLowerCase();
  const college=$("college").value;
  return rows.filter((row,index)=>(!q||row[0].toLowerCase().includes(q)||row[1].toLowerCase().includes(q))&&(!college||row[2]===college)&&advancedFilter.matches(row,index));
}
const escapeCell=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
let renderedColumnIds="";
function syncStickyColumns(){
  const headers=[...$("table-head").children];
  const fixed=headers.filter(header=>header.classList.contains("fixed-left"));
  let left=0;
  fixed.forEach((header,index)=>{
    header.style.setProperty("--sticky-left",`${left}px`);
    $("table-body").querySelectorAll(`tr td:nth-child(${index+1})`).forEach(cell=>cell.style.setProperty("--sticky-left",`${left}px`));
    left+=header.getBoundingClientRect().width;
  });
  const frame=document.querySelector(".table-frame");
  frame.style.setProperty("--pinned-left-width",`${left}px`);
  frame.style.setProperty("--pinned-right-width",`${headers.at(-1)?.getBoundingClientRect().width??0}px`);
}
function updateScrollShadows(){
  const wrap=document.querySelector(".table-wrap");
  const frame=document.querySelector(".table-frame");
  frame.classList.toggle("is-scrolled-left",wrap.scrollLeft>1);
  frame.classList.toggle("is-scrolled-right",wrap.scrollLeft+wrap.clientWidth<wrap.scrollWidth-1);
}
function render(){
  if(state.tab==="courses"){ledgerCourse.render();return}
  const data=filtered(),pages=Math.max(1,Math.ceil(data.length/state.size));
  state.page=Math.min(state.page,pages);
  const visible=data.slice((state.page-1)*state.size,state.page*state.size);
  const columns=ledgerColumnConfig.getSelected();
  const pinnedCount=columns.filter(column=>ledgerPinnedColumnIds.includes(column.id)).length;
  const signature=columns.map(column=>column.id).join("|");
  if(signature!==renderedColumnIds){
    $("table-columns").innerHTML=columns.map(()=>'<col style="width:160px">').join("")+'<col class="operation-col" style="width:80px">';
    $("table-head").innerHTML=columns.map((column,index)=>`<th scope="col" class="${index<pinnedCount?"fixed-left":""}">${escapeCell(column.label)}</th>`).join("")+'<th scope="col" class="fixed-right">操作</th>';
    $("ledger-table").style.minWidth=`${Math.max(1200,columns.length*160+80)}px`;
    renderedColumnIds=signature;
  }
  $("table-body").innerHTML=visible.map((row,index)=>{
    const detailIndex=(state.page-1)*state.size+index;
    const sourceIndex=rows.indexOf(row);
    const cells=columns.map((column,columnIndex)=>{
      const display=escapeCell(ledgerColumnDisplay(row,sourceIndex,column));
      const fixed=columnIndex<pinnedCount?"fixed-left":"";
      return `<td class="${fixed}">${column.id==="teacher"?`<button type="button" class="link-btn" data-detail="${detailIndex}">${display}</button>`:display}</td>`;
    }).join("");
    return `<tr>${cells}<td class="fixed-right"><button type="button" class="link-btn" data-detail="${detailIndex}">详情</button></td></tr>`;
  }).join("");
  syncStickyColumns();
  updateScrollShadows();
  const currentStart=Math.max(1,Math.min(state.page-2,pages-4));
  const nums=Array.from({length:Math.min(5,pages)},(_,i)=>currentStart+i);
  $("pagination").innerHTML=`<span>共 ${data.length} 条</span><button type="button" data-page="${state.page-1}" ${state.page===1?"disabled":""} aria-label="上一页">❮</button>${nums.map(n=>`<button type="button" data-page="${n}" class="${n===state.page?"current":""}" ${n===state.page?'aria-current="page"':""}>${n}</button>`).join("")}<button type="button" data-page="${state.page+1}" ${state.page===pages?"disabled":""} aria-label="下一页">❯</button><select id="page-size" aria-label="每页显示条数"><option value="10" ${state.size===10?"selected":""}>10条/页</option><option value="20" ${state.size===20?"selected":""}>20条/页</option><option value="50" ${state.size===50?"selected":""}>50条/页</option></select>`;
}
function toast(message){const el=$("toast");el.textContent=message;el.classList.toggle("warning",/^请/.test(message));el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2300)}
function updateSection(){
  advancedFilter.close();
  const ledgerShown=state.section==="教学质量台账";
  const teachers=ledgerShown&&state.tab==="teachers";
  const courses=ledgerShown&&state.tab==="courses";
  const teacherDetail=teachers&&state.detailTeacherIndex!==null;
  const courseDetail=courses&&state.detailCourseCode!==null;
  $("ledger-content").hidden=!teachers||teacherDetail;
  $("course-content").hidden=!courses||courseDetail;
  $("teacher-detail-content").hidden=!teacherDetail;
  $("course-detail-content").hidden=!courseDetail;
  $("empty-content").hidden=ledgerShown;
  document.querySelector(".tabs-line").hidden=teacherDetail||courseDetail;
  if(teachers&&!teacherDetail)requestAnimationFrame(()=>{syncStickyColumns();updateScrollShadows()});
  if(courses&&!courseDetail)requestAnimationFrame(ledgerCourse.updateShadows);
  document.querySelectorAll("[data-section]").forEach(button=>{const active=button.dataset.section===state.section;button.classList.toggle("active",active);active?button.setAttribute("aria-current","page"):button.removeAttribute("aria-current")});
  document.querySelectorAll("[data-tab]").forEach(button=>{const active=button.dataset.tab===state.tab;button.classList.toggle("active",active);button.setAttribute("aria-selected",String(active))});
}
function openTeacherDetail(row,pushHistory=true){
  state.detailTeacherIndex=rows.indexOf(row);
  state.detailCourseCode=null;
  state.section="教学质量台账";
  state.tab="teachers";
  ledgerTeacherDetail.show(row);
  updateSection();
  if(pushHistory)history.pushState({ledgerDetail:true},"",`#teacher/${encodeURIComponent(row[1])}`);
  window.scrollTo(0,0);
}
function leaveTeacherDetail(){
  if(history.state?.ledgerDetail){history.back();return}
  history.replaceState(null,"",location.pathname+location.search);
  state.detailTeacherIndex=null;
  updateSection();
}
function openCourseDetail(row,pushHistory=true){
  const summaryRendered=state.tab==="courses";
  state.detailCourseCode=row.code;
  state.detailTeacherIndex=null;
  state.section="教学质量台账";
  state.tab="courses";
  if(!summaryRendered)ledgerCourse.render();
  ledgerCourseDetail.show(row);
  updateSection();
  if(pushHistory)history.pushState({ledgerCourseDetail:true},"",`#course/${encodeURIComponent(row.code)}`);
  window.scrollTo(0,0);
}
function leaveCourseDetail(){
  if(history.state?.ledgerCourseDetail){history.back();return}
  history.replaceState(null,"",location.pathname+location.search);
  state.detailCourseCode=null;
  updateSection();
}
function teacherIdFromHash(){
  if(!location.hash.startsWith("#teacher/"))return "";
  try{return decodeURIComponent(location.hash.slice(9))}catch{return ""}
}
function courseCodeFromHash(){
  if(!location.hash.startsWith("#course/"))return "";
  try{return decodeURIComponent(location.hash.slice(8))}catch{return ""}
}
window.addEventListener("popstate",()=>{
  const teacher=rows.find(item=>item[1]===teacherIdFromHash());
  const course=ledgerCourse.findByCode(courseCodeFromHash());
  if(teacher)openTeacherDetail(teacher,false);
  else if(course)openCourseDetail(course,false);
  else{state.detailTeacherIndex=null;state.detailCourseCode=null;updateSection()}
});
document.addEventListener("click",event=>{
  const section=event.target.closest("[data-section]");
  if(section){state.section=section.dataset.section;state.tab="teachers";state.detailTeacherIndex=null;state.detailCourseCode=null;if(location.hash.startsWith("#teacher/")||location.hash.startsWith("#course/"))history.replaceState(null,"",location.pathname+location.search);render();updateSection();return}
  const tab=event.target.closest("[data-tab]");
  if(tab){state.section="教学质量台账";state.tab=tab.dataset.tab;state.detailTeacherIndex=null;state.detailCourseCode=null;state.page=1;render();updateSection();return}
  const page=event.target.closest("[data-page]");
  if(page&&!page.disabled){state.page=Number(page.dataset.page);render();return}
  const detail=event.target.closest("[data-detail]");
  if(detail){const row=filtered()[Number(detail.dataset.detail)];if(row)openTeacherDetail(row)}
});
document.querySelector(".side-heading").addEventListener("click",event=>{const button=event.currentTarget,open=button.getAttribute("aria-expanded")==="true";button.setAttribute("aria-expanded",String(!open));document.querySelector(".side-submenu").hidden=open;button.querySelector(".chevron").classList.toggle("up",!open)});
document.querySelectorAll("#college").forEach(el=>el.addEventListener("change",()=>{state.page=1;render()}));
$("search").addEventListener("input",()=>{state.page=1;render()});
$("export").addEventListener("click",()=>{
  const columns=ledgerColumnConfig.getSelected();
  const csvRows=[columns.map(column=>column.label),...filtered().map(row=>columns.map(column=>ledgerColumnDisplay(row,rows.indexOf(row),column)))];
  const csv="\uFEFF"+csvRows.map(row=>row.map(value=>`"${String(value??"").replace(/"/g,'""')}"`).join(",")).join("\r\n");
  const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
  const link=document.createElement("a");link.href=url;link.download="教学质量台账-教师汇总.csv";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast("数据已导出");
});
$("pagination").addEventListener("change",event=>{if(event.target.id==="page-size"){state.size=Number(event.target.value);state.page=1;render()}});
document.querySelector(".table-wrap").addEventListener("scroll",updateScrollShadows,{passive:true});
window.addEventListener("resize",()=>{syncStickyColumns();updateScrollShadows()});
ledgerColumnConfig.init({render,toast});
advancedFilter.init({state,rows,colleges,render,toast,courseValue:(row,index,name)=>ledgerCourse.fieldValue(row,index,name)});
ledgerDataSettings.init({render,toast,advancedFilter});
ledgerTeacherDetail.init({toast,onBack:leaveTeacherDetail});
ledgerCourseDetail.init({toast,onBack:leaveCourseDetail});
ledgerCourse.init({state,toast,onDetail:openCourseDetail});
render();
const initialTeacher=rows.find(row=>row[1]===teacherIdFromHash());
if(initialTeacher)openTeacherDetail(initialTeacher,false);
const initialCourse=ledgerCourse.findByCode(courseCodeFromHash());
if(initialCourse)openCourseDetail(initialCourse,false);
