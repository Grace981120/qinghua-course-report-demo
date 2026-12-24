// §10 证据要素共享帮助：连续原话缺失时的固定回退文案
// §19（722 行版规则）：双视频合并后，面向用户的页面与弹窗不展示部分归属标签，
// 分段信息只保留在内部数据登记（recording-data.js lessons）与审核记录中。
// 找不到连续原话时使用固定回退文案，不伪造句子（§20：不使用内部机制表述）。
export const EVIDENCE_ASR_FALLBACK='本课堂识别到该事件，但未找到对应的连续原话';

export const evidenceTimeToSeconds=value=>typeof value==='number'?value:String(value).split(':').map(Number).reduce((total,part)=>total*60+part,0);

export function evidenceQuoteText(example){
  const text=example&&(example.asr??example.text);
  return text&&String(text).trim()?String(text):EVIDENCE_ASR_FALLBACK;
}