// 仅展示命中定义阈值的课堂标签（来自数字电子技术基础-132830 真实报告；阈值按课程报告规则 §15：语速偏快≥260字/分钟、就坐时长比例≥30%、学生区域巡堂充足≥5分钟、4MAT类型数≥4类、跨学科联系＞1分钟、表达能力＞2分钟、教学方法种类≥3种、学科思维＞12分钟、审辩思维＞4分钟、合作能力＞1分钟）。
// 语气词（本课 ASR 纯语气词最长匹配口径 105 次）与口头禅（平台排行过滤后 212 次）均未达 500 次，不生成标签；学生区域巡堂 0分23秒，「低于要求」阈值未定义（§15.2 充足=5分钟为正向标签），按 §15.4 保持待核验；课堂板书平台 0 段但 ASR 识别到板画演示行为，数据冲突按 §15.4 保持待核验；课后任务、高阶性/创新性/挑战度、课程思政无时长字段，按 §15.4 保持待核验，不生成标签。
const metrics = [
  {label:'语速偏快',value:'280',unit:'字/分钟',result:'280字/分钟',kind:'anomaly',color:'#ff7626'},
  {label:'就坐时长比例高',value:'37',unit:'%',result:'37%',kind:'anomaly',color:'#ff7626'},
  {label:'4MAT类型多',value:'4',unit:'类',result:'累计4类',kind:'example',color:'#1d70f2'},
  {label:'教学方法',value:'5',unit:'种',result:'累计5种',kind:'example',color:'#1d70f2'},
  {label:'学科思维',value:'12',unit:'分钟',result:'累计12分钟',kind:'example',color:'#1d70f2'},
  {label:'跨学科联系',value:'1',unit:'分钟',result:'累计1分钟',kind:'example',color:'#1d70f2'},
  {label:'审辩思维',value:'5',unit:'分钟',result:'累计5分钟',kind:'example',color:'#1d70f2'},
  {label:'合作能力',value:'2',unit:'分钟',result:'累计2分钟',kind:'example',color:'#1d70f2'}
];
export const recordingSignal={id:'labels',label:'课堂标签',metrics};