// 根据飞书「教学质量台账｜字段规则维护」中的字段名称、可选筛选规则和补充规则整理。
const NUMERIC_RULES=["等于","大于","大于等于","小于","小于等于"];
const DATA_RULES=[...NUMERIC_RULES,"有数据","暂无数据"];
const filterFieldRules=[];
function addFilterField(name,views,operators,kind,note="",optionsSource=""){
  filterFieldRules.push({name,views,operators,kind,note,optionsSource});
}
addFilterField("教师姓名",["teachers","courses"],["等于"],"text","输入关键字，模糊匹配");
addFilterField("工号",["teachers"],["等于"],"text","输入关键字，模糊匹配");
addFilterField("所属学院（教师）",["teachers"],["包含","等于"],"select","下拉选择","colleges");
addFilterField("授课课程数",["teachers"],NUMERIC_RULES,"integer","非负整数；0与暂无数据不同。");
addFilterField("开课学院（课程）",["courses"],["包含","等于"],"select","下拉选择","colleges");
addFilterField("课程名称",["courses"],["等于"],"text","输入关键字，模糊匹配");
addFilterField("课程编号",["courses"],["等于"],"text","输入关键字，模糊匹配");
addFilterField("授课班级",["courses"],["等于"],"text","输入关键字，模糊匹配");
addFilterField("已结束节次",["teachers","courses"],NUMERIC_RULES,"integer","按已结束的小课节计数，不代表教师实际到课。");
addFilterField("学生人数",["courses"],NUMERIC_RULES,"integer","非负整数；0与暂无数据不同。");
addFilterField("上课日期",["classrooms"],[],"date","不做筛选");
addFilterField("节次时间",["classrooms"],[],"text","不做筛选");
addFilterField("AI教评次数",["teachers","courses"],DATA_RULES,"integer","非负整数；仅统计关联课程且符合汇总条件的AI教评报告。");
addFilterField("AI教评评分",["teachers","courses"],DATA_RULES,"score","按所选AI教评量表统计。");
addFilterField("缺课次数",["teachers","courses"],DATA_RULES,"integer","仅“教师缺课”异常可单独计入。");
for(const name of ["学生出勤率","学生迟到率","学生早退率","前排就坐率","学生抬头率","学生参与度"])
  addFilterField(name,["teachers","courses"],DATA_RULES,"percent","百分比数值，按0%–100%填写。");
addFilterField("教师出勤率",["teachers","courses"],DATA_RULES,"percent","百分比数值，按0%–100%填写。");
for(const name of ["教师早退次数","教师迟到次数"])
  addFilterField(name,["teachers","courses"],DATA_RULES,"integer","非负整数；0与暂无数据不同。");
for(const name of ["准时上课率","准时下课率","课堂管理覆盖率"])
  addFilterField(name,["teachers","courses"],DATA_RULES,"percent","百分比数值，按0%–100%填写。");
for(const name of ["敏感词次数","教师异常行为次数","关注学习状态次数"])
  addFilterField(name,["teachers","courses"],DATA_RULES,"integer","非负整数；0与暂无数据不同。");
addFilterField("督导评价次数",["teachers","courses"],DATA_RULES,"integer","非负整数；计算对应督导评价量表的评价次数。");
addFilterField("督导评价分数",["teachers","courses"],DATA_RULES,"score","0与暂无数据不同；计算对应督导评价量表的平均分。");
addFilterField("督导人数",["teachers","courses"],DATA_RULES,"integer","非负整数；督导的去重人数。");
addFilterField("督导评价量表",["teachers","courses"],["等于","包含"],"select","下拉选项；选项由数据设置中的评价来源决定。","supervisionScales");
addFilterField("督导评价人数",["teachers","courses"],DATA_RULES,"integer","非负整数；对应督导评价量表的去重评价人数。");
addFilterField("学生评教人次",["teachers","courses"],DATA_RULES,"integer","非负整数；0与暂无数据不同。");
addFilterField("学生评教平均分",["teachers","courses"],DATA_RULES,"score","整课评价；仅汇总被所选学生评教任务覆盖的课程。");
addFilterField("教师自评份数",["teachers","courses"],DATA_RULES,"integer","非负整数；0与暂无数据不同。");
addFilterField("教师自评平均分",["teachers","courses"],DATA_RULES,"score","整课评价；仅汇总被所选教师自评任务覆盖的课程。");
function fieldsForSummary(summary){
  return filterFieldRules.filter(field=>field.views.includes(summary)&&field.note!=="不做筛选"&&field.operators.length);
}
