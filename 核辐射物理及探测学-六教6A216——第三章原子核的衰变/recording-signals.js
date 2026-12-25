// 仅展示命中定义阈值的课堂标签（来自核辐射物理及探测学第三章真实报告与 ASR）。
const metrics = [
  {label:'语速偏快',value:'290',unit:'字/分钟',result:'290字/分钟',kind:'anomaly',color:'#ff7626'},
  {label:'语气词',value:'198',unit:'次',result:'累计198次（不计分）',kind:'neutral',color:'#8b95a5'},
  {label:'理论联系实际',value:'4',unit:'次',result:'累计4次',kind:'example',color:'#1d70f2'}
];
export const recordingSignal={id:'labels',label:'课堂标签',metrics};
