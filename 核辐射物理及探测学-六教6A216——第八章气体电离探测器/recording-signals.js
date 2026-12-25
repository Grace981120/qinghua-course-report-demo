// 仅展示命中定义阈值的课堂标签（来自第八章真实报告与 ASR）。
// 语气词标签已移除：用户裁决定案改用过滤后口径 197 次（<500，不命中 §15.1 阈值；原平台口径 954 次曾命中）。
const metrics = [
  {label:'语速偏快',value:'290',unit:'字/分钟',result:'290字/分钟',kind:'anomaly',color:'#ff7626'},
  {label:'理论联系实际',value:'5',unit:'次',result:'累计5次',kind:'example',color:'#1d70f2'}
];
export const recordingSignal={id:'labels',label:'课堂标签',metrics};
