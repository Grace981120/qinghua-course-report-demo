// §10 证据要素共享帮助：部分归属标签与 ASR 缺失回退文案
// 部分分界取自 recording-data.js lessons（第二部分 time=523s，合并时间轴）；
// 找不到连续 ASR 原话时使用固定回退文案，不伪造句子。
import {recordingData} from './recording-data.js?lecture12-rebuild=3';

export const EVIDENCE_ASR_FALLBACK='原始报告识别到该事件，但当前 ASR 未返回对应连续原话';

export const evidenceTimeToSeconds=value=>typeof value==='number'?value:String(value).split(':').map(Number).reduce((total,part)=>total*60+part,0);

export function evidencePartLabel(time){
  const lessons=recordingData.lessons||[];
  let label=lessons[0]?.label||'';
  for(const lesson of lessons){if(evidenceTimeToSeconds(time)>=lesson.time)label=lesson.label;}
  return label;
}

export function evidencePartTag(time){
  const label=evidencePartLabel(time);
  return label?`<span class="evidence-part-tag">${label}</span>`:'';
}

export function evidenceQuoteText(example){
  const text=example&&(example.asr??example.text);
  return text&&String(text).trim()?String(text):EVIDENCE_ASR_FALLBACK;
}