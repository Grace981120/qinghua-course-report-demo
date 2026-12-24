// 仅展示命中定义阈值的课堂标签（来自 4.21 写作与沟通：工业革命 真实报告与 ASR 统计）。
// 语速 280 字/分钟 > 150 命中“偏快”；语气词 ASR 统计 155 次（哈 72 次）> 40 命中 D 档；
// 理论联系实际平台识别 5 次（B 档，平台评价“生动恰当”）。音量 64 dB 属适中，不展示标签。
const metrics = [
  {label:'语速偏快',value:'280',unit:'字/分钟',result:'280字/分钟',kind:'anomaly',color:'#ff7626'},
  {label:'语气词',value:'155',unit:'次',result:'累计155次',kind:'anomaly',color:'#ff7626'},
  {label:'理论联系实际',value:'5',unit:'次',result:'累计5次',kind:'example',color:'#1d70f2'}
];
export const recordingSignal={id:'labels',label:'课堂标签',metrics};
