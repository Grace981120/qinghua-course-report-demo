const ledgerColumnConfig=(()=>{
  const storageKey="teaching-ledger-teacher-columns-v1";
  const groups=["基础信息","督导教评","AI 教评","学生评教","教师自评","AI课堂监测"];
  let selected=[...ledgerDefaultColumnIds],draft=[],context,draggingId="";
  const $=id=>document.getElementById(id);
  const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  function normalize(ids){
    if(!Array.isArray(ids))return [...ledgerDefaultColumnIds];
    const valid=[...new Set(ids.filter(id=>ledgerColumnById.has(id)))];
    if(!valid.includes("teacher"))valid.unshift("teacher");
    const pinned=valid.filter(id=>ledgerPinnedColumnIds.includes(id)&&id!=="teacher");
    return ["teacher",...pinned,...valid.filter(id=>!ledgerPinnedColumnIds.includes(id))];
  }
  function load(){
    try{const saved=JSON.parse(localStorage.getItem(storageKey));return saved?normalize(saved):[...ledgerDefaultColumnIds]}
    catch{return [...ledgerDefaultColumnIds]}
  }
  function save(){try{localStorage.setItem(storageKey,JSON.stringify(selected))}catch{}}
  function row(column,visible){
    return `<div class="column-item ${visible?"is-visible":""} ${column.locked?"is-locked":""}" data-column-id="${column.id}" ${visible&&!column.locked?'draggable="true"':""}>
      ${visible?`<span class="column-grip" aria-hidden="true"></span>`:""}
      <label><input class="column-check" type="checkbox" value="${column.id}" ${visible?"checked":""} ${column.locked?"disabled":""}><span>${escapeHtml(column.label)}</span></label>
    </div>`;
  }
  function renderBody(){
    const body=$("columns-body"),scroll=body.scrollTop;
    const shown=draft.map(id=>ledgerColumnById.get(id)).filter(Boolean);
    const sections=[`<section class="column-group"><h3>已显示字段</h3><div class="column-items">${shown.map(column=>row(column,true)).join("")}</div></section>`];
    for(const group of groups){
      const hidden=ledgerColumns.filter(column=>column.group===group&&!draft.includes(column.id));
      if(hidden.length)sections.push(`<section class="column-group"><h3>${escapeHtml(group)}</h3><div class="column-items">${hidden.map(column=>row(column,false)).join("")}</div></section>`);
    }
    body.innerHTML=sections.join("");
    body.scrollTop=scroll;
  }
  function close(){
    $("columns-dialog").close();
    $("column-settings").setAttribute("aria-expanded","false");
  }
  function open(){
    draft=[...selected];
    renderBody();
    $("columns-dialog").showModal();
    $("column-settings").setAttribute("aria-expanded","true");
  }
  function apply(){
    selected=normalize(draft);
    save();
    context.render();
    close();
    context.toast("列表配置已保存");
  }
  function init(options){
    context=options;
    selected=load();
    $("column-settings").addEventListener("click",open);
    $("columns-close").addEventListener("click",close);
    $("columns-cancel").addEventListener("click",close);
    $("columns-apply").addEventListener("click",apply);
    $("columns-restore").addEventListener("click",()=>{draft=[...ledgerDefaultColumnIds];renderBody();$("columns-body").scrollTop=0});
    $("columns-dialog").addEventListener("cancel",event=>{event.preventDefault();close()});
    $("columns-body").addEventListener("change",event=>{
      const input=event.target.closest(".column-check");
      if(!input)return;
      const id=input.value;
      if(input.checked){
        if(!draft.includes(id)){
          if(ledgerPinnedColumnIds.includes(id))draft.splice(draft.filter(item=>ledgerPinnedColumnIds.includes(item)).length,0,id);
          else draft.push(id);
        }
      }
      else draft=draft.filter(item=>item!==id);
      renderBody();
    });
    $("columns-body").addEventListener("dragstart",event=>{
      const item=event.target.closest(".column-item.is-visible:not(.is-locked)");
      if(!item)return;
      draggingId=item.dataset.columnId;
      event.dataTransfer.effectAllowed="move";
      event.dataTransfer.setData("text/plain",item.dataset.columnId);
    });
    $("columns-body").addEventListener("dragover",event=>{
      const item=event.target.closest(".column-item.is-visible:not(.is-locked)");
      if(item&&ledgerPinnedColumnIds.includes(draggingId)===ledgerPinnedColumnIds.includes(item.dataset.columnId)){
        event.preventDefault();event.dataTransfer.dropEffect="move";item.classList.add("drop-target");
      }
    });
    $("columns-body").addEventListener("dragleave",event=>event.target.closest(".column-item")?.classList.remove("drop-target"));
    $("columns-body").addEventListener("dragend",()=>{
      draggingId="";
      $("columns-body").querySelectorAll(".drop-target").forEach(item=>item.classList.remove("drop-target"));
    });
    $("columns-body").addEventListener("drop",event=>{
      event.preventDefault();
      $("columns-body").querySelectorAll(".drop-target").forEach(item=>item.classList.remove("drop-target"));
      const target=event.target.closest(".column-item.is-visible:not(.is-locked)");
      const source=event.dataTransfer.getData("text/plain");
      draggingId="";
      if(!target||!draft.includes(source)||source===target.dataset.columnId||source==="teacher")return;
      if(ledgerPinnedColumnIds.includes(source)!==ledgerPinnedColumnIds.includes(target.dataset.columnId))return;
      const bounds=target.getBoundingClientRect();
      const after=event.clientY>bounds.top+bounds.height/2;
      draft=draft.filter(id=>id!==source);
      draft.splice(draft.indexOf(target.dataset.columnId)+(after?1:0),0,source);
      renderBody();
    });
  }
  return {init,getSelected:()=>selected.map(id=>ledgerColumnById.get(id)).filter(Boolean)};
})();
