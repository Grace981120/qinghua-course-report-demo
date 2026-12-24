// 仅展示命中定义阈值的课堂标签（来自 数字电子技术基础-五教5102——4.29周三第三大节 真实报告与 ASR）。
const metrics = [
    {label:'语速偏快',value:'280',unit:'字/分钟',result:'280字/分钟',kind:'anomaly',color:'#ff7626'},
  {label:'语气词',value:'860',unit:'次',result:'累计860次',kind:'anomaly',color:'#ff7626'},
  {label:'理论联系实际',value:'3',unit:'次',result:'累计3次',kind:'example',color:'#1d70f2'}
];
export const recordingSignal={id:'labels',label:'课堂标签',metrics};
