// 仅展示命中定义阈值的课堂标签（来自数字电子技术基础 3.18 真实报告；阈值按课程报告规则 §15：语速偏快≥260字/分钟、学生区域巡堂充足≥5分钟、4MAT类型数≥4类、跨学科联系＞1分钟、表达能力＞2分钟、教学方法种类≥3种）。
// 语气词（本课 ASR 156 次）与口头禅（平台排行过滤后 208 次）均未达 500 次，不生成标签；课后任务时长无法判定，按 §15.4 保持待核验，不生成标签；课堂板书 1 段 5 秒，"低于要求"阈值未定义，按 §15.4 保持待核验。
const metrics = [
  {label:'语速偏快',value:'281',unit:'字/分钟',result:'281字/分钟',kind:'anomaly',color:'#ff7626'},
  {label:'学生区域巡堂充足',value:'52',unit:'分钟',result:'累计52分钟',kind:'example',color:'#1d70f2'},
  {label:'4MAT类型多',value:'4',unit:'类',result:'累计4类',kind:'example',color:'#1d70f2'},
  {label:'跨学科联系',value:'1',unit:'分钟',result:'累计1分钟',kind:'example',color:'#1d70f2'},
  {label:'表达能力',value:'3',unit:'分钟',result:'累计3分钟',kind:'example',color:'#1d70f2'},
  {label:'教学方法',value:'4',unit:'种',result:'累计4种',kind:'example',color:'#1d70f2'}
];
export const recordingSignal={id:'labels',label:'课堂标签',metrics};