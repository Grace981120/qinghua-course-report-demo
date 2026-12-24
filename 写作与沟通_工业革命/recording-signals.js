// 仅展示命中定义阈值的课堂标签（来自写作与沟通：工业革命真实报告与 ASR）。
const metrics = [
  {label:'语速偏快',value:'276',unit:'字/分钟',result:'276字/分钟',kind:'anomaly',color:'#ff7626'},
  {label:'语气词',value:'670',unit:'次',result:'累计670次',kind:'anomaly',color:'#ff7626'},
  {label:'理论联系实际',value:'5',unit:'次',result:'累计5次',kind:'example',color:'#1d70f2'}
];
export const recordingSignal={id:'labels',label:'课堂标签',metrics};