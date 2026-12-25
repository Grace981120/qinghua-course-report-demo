// §10 证据要素共享帮助：连续原话缺失时的固定回退文案
// §19（722 行版规则）：双视频合并后，面向用户的页面与弹窗不展示部分归属标签，
// 分段信息只保留在内部数据登记（recording-data.js lessons）与审核记录中。
// 找不到连续原话时使用固定回退文案，不伪造句子（§20：不使用内部机制表述）。
export const EVIDENCE_ASR_FALLBACK='本课堂识别到该事件，但未找到对应的连续原话';

export const evidenceTimeToSeconds=value=>typeof value==='number'?value:String(value).split(':').map(Number).reduce((total,part)=>total*60+part,0);

// 2026-12-25 用户裁定：证据时间戳统一 hh:mm 格式（不显示秒）；两段/三段时间字符串或秒数转 hh:mm，非时间值原样返回
export function evidenceTimeHM(value){
  const str=String(value);
  if(!/^\d{1,3}(:\d{1,2}){0,2}$/.test(str))return str;
  const s=evidenceTimeToSeconds(str);
  return `${String(Math.floor(s/3600)).padStart(2,'0')}:${String(Math.floor(s%3600/60)).padStart(2,'0')}`;
}

export function evidenceQuoteText(example){
  const text=example&&(example.asr??example.text);
  return text&&String(text).trim()?String(text):EVIDENCE_ASR_FALLBACK;
}