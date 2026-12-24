// 仅展示命中定义阈值的课堂标签（来自 Lecture 12 真实报告与 ASR）。
const metrics = [
  {label:'语速偏快',value:'295.5',unit:'字/分钟',result:'295.5字/分钟',kind:'anomaly',color:'#ff7626'},
  {label:'语气词',value:'1248',unit:'次',result:'累计1248次',kind:'anomaly',color:'#ff7626'},
  {label:'理论联系实际',value:'14',unit:'次',result:'累计14次',kind:'example',color:'#1d70f2'}
];
export const recordingSignal={id:'labels',label:'课堂标签',metrics};
