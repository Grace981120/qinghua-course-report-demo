// 教师汇总完整字段，顺序与 Figma「教师汇总 · 完整字段设置」一致。
const ledgerColumns = [
  {id:"teacher",label:"教师姓名",group:"基础信息",index:0,locked:true},
  {id:"staffId",label:"工号",group:"基础信息",index:1},
  {id:"college",label:"所属院系",group:"基础信息",index:2},
  {id:"courses",label:"授课课程数",group:"基础信息",index:3},
  {id:"ended",label:"已结束节次",group:"基础信息",index:4},
  {id:"supervisionCount",label:"督导评价次数",group:"督导教评",index:5},
  {id:"supervisionScore",label:"督导评价分数",group:"督导教评",index:6},
  {id:"aiCount",label:"AI教评次数",group:"AI 教评",index:7},
  {id:"aiScore",label:"AI教评评分",group:"AI 教评",index:8},
  {id:"studentReviewCount",label:"学生评教人数",group:"学生评教",kind:"integer"},
  {id:"studentReviewScore",label:"学生评教平均分",group:"学生评教",kind:"score"},
  {id:"selfReviewCount",label:"教师自评份数",group:"教师自评",kind:"integer"},
  {id:"selfReviewScore",label:"教师自评平均分",group:"教师自评",kind:"score"},
  {id:"supervisorCount",label:"督导人数",group:"督导教评",kind:"integer"},
  {id:"reviewerCount",label:"评价人数",group:"督导教评",kind:"integer"},
  {id:"absenceCount",label:"缺课次数",group:"AI课堂监测",kind:"integer"},
  {id:"frontSeatRate",label:"前排就坐率",group:"AI课堂监测",kind:"percent"},
  {id:"studentAttendanceRate",label:"学生出勤率",group:"AI课堂监测",kind:"percent"},
  {id:"studentLateRate",label:"学生迟到率",group:"AI课堂监测",kind:"percent"},
  {id:"studentEarlyRate",label:"学生早退率",group:"AI课堂监测",kind:"percent"},
  {id:"studentHeadUpRate",label:"学生抬头率",group:"AI课堂监测",kind:"percent"},
  {id:"studentEngagement",label:"学生参与度",group:"AI课堂监测",kind:"percent"},
  {id:"teacherAttendanceRate",label:"教师出勤率",group:"AI课堂监测",kind:"percent"},
  {id:"teacherEarlyCount",label:"教师早退次数",group:"AI课堂监测",kind:"integer"},
  {id:"teacherLateCount",label:"教师迟到次数",group:"AI课堂监测",kind:"integer"},
  {id:"attendanceRate",label:"出勤率",group:"AI课堂监测",kind:"percent"},
  {id:"onTimeStartRate",label:"准时上课率",group:"AI课堂监测",kind:"percent"},
  {id:"onTimeEndRate",label:"准时下课率",group:"AI课堂监测",kind:"percent"},
  {id:"sensitiveWordCount",label:"敏感词次数",group:"AI课堂监测",kind:"integer"},
  {id:"classroomCoverage",label:"课堂管理覆盖率",group:"AI课堂监测",kind:"percent"},
  {id:"teacherAbnormalCount",label:"教师异常行为",group:"AI课堂监测",kind:"integer"}
];
const ledgerDefaultColumnIds = ledgerColumns.slice(0,13).map(column=>column.id);
const ledgerPinnedColumnIds=["teacher"];
const ledgerColumnAliases={
  "所属学院（教师）":"college","所属学院":"college", "学生评教人次":"studentReviewCount",
  "督导评价人数":"reviewerCount","教师异常行为次数":"teacherAbnormalCount"
};
const ledgerColumnById=new Map(ledgerColumns.map(column=>[column.id,column]));
const ledgerColumnByLabel=new Map(ledgerColumns.map(column=>[column.label,column]));
function ledgerColumnValue(row,index,nameOrId){
  const column=ledgerColumnById.get(nameOrId)||ledgerColumnByLabel.get(nameOrId)||ledgerColumnById.get(ledgerColumnAliases[nameOrId]);
  if(!column)return undefined;
  if(column.index!==undefined)return row[column.index];
  const salt=[...column.id].reduce((sum,char)=>sum+char.charCodeAt(0),0);
  if(column.kind==="percent")return (column.id.includes("Late")||column.id.includes("Early"))?(index*3+salt)%11:65+(index*7+salt)%35;
  if(column.kind==="score")return Number((82+(index*3+salt)%17+(index%3)*.1).toFixed(1));
  if(column.id==="studentReviewCount")return 28+(index*5+salt)%34;
  if(column.id==="selfReviewCount")return 1+(index+salt)%5;
  if(column.id==="supervisorCount")return 1+(index+salt)%6;
  if(column.id==="reviewerCount")return 3+(index*2+salt)%9;
  return (index*3+salt)%5;
}
function ledgerColumnDisplay(row,index,column){
  const value=ledgerColumnValue(row,index,column.id);
  if(value===null||value===undefined||value==="")return "—";
  return column.kind==="percent"?`${value}%`:String(value);
}
