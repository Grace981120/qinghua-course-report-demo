// 仅展示命中定义阈值的课堂标签（来自数字电子技术基础 3.18 真实报告；阈值来自飞书《课堂监测默认值》：语速偏快≥260字/分钟、语气词≥500次、学生区域巡堂充足≥5分钟、4MAT类型≥4类、跨学科联系＞1分钟、表达能力＞2分钟、课后任务≥2分钟）。
const metrics = [
  {label:'语速偏快',value:'281',unit:'字/分钟',result:'281字/分钟',kind:'anomaly',color:'#ff7626'},
  {label:'语气词',value:'911',unit:'次',result:'累计911次',kind:'anomaly',color:'#ff7626'},
  {label:'学生区域巡堂充足',value:'52',unit:'分钟',result:'累计52分钟',kind:'example',color:'#1d70f2'},
  {label:'4MAT类型多',value:'4',unit:'类',result:'累计4类',kind:'example',color:'#1d70f2'},
  {label:'跨学科联系',value:'1',unit:'分钟',result:'累计1分钟',kind:'example',color:'#1d70f2'},
  {label:'表达能力',value:'3',unit:'分钟',result:'累计3分钟',kind:'example',color:'#1d70f2'},
  {label:'课后任务',value:'2',unit:'分钟',result:'累计2分钟',kind:'example',color:'#1d70f2'}
];
export const recordingSignal={id:'labels',label:'课堂标签',metrics};