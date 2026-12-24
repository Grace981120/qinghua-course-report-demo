// 仅展示命中定义阈值的课堂标签（来自 133000数字电子技术基础 真实报告；阈值按课程报告规则 §15：语速偏快≥260字/分钟、语气词≥500次、学生区域巡堂充足≥5分钟、4MAT类型数≥4类、跨学科联系＞1分钟、表达能力＞2分钟、课后任务≥2分钟）。
// 学生区域巡堂 0 分钟、表达能力 1分20秒、课后任务时长 49 秒均未达阈值；课堂板书 0 段无"少"标签先例，保留空时间轴；语气词取平台排行总量 878 次（ASR 逐词 247 次与口头禅过滤后 242 次见语言表达模块）。
const metrics = [
  {label:'语速偏快',value:'279',unit:'字/分钟',result:'279字/分钟',kind:'anomaly',color:'#ff7626'},
  {label:'语气词',value:'878',unit:'次',result:'累计878次',kind:'anomaly',color:'#ff7626'},
  {label:'4MAT类型多',value:'4',unit:'类',result:'累计4类',kind:'example',color:'#1d70f2'},
  {label:'跨学科联系',value:'4',unit:'分钟',result:'累计4分钟',kind:'example',color:'#1d70f2'}
];
export const recordingSignal={id:'labels',label:'课堂标签',metrics};
