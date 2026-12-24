// 博弈论基础（英）-五教5103——5.11周一第二大节 课程真实数据
export const effectData = {
  "score": null,
  "duration": 9243,
  "description": "",
  "summary": "",
  "sections": [],
  "gauges": [],
  "learning": [],
  "anomalies": [],
  "actions": [],
  "expressions": [],
  "charts": {},
  "attendance": {}
};
// 课堂效果维度按课程报告规则 §24 不在明细页展示（app.js 不调用 initEffect）；
// 以下辅助导出仅为保持 effect.js / effect-*-evidence.js 的 import 链可用（对齐 3.18 合规范式）。
import {methodTime,methodDuration,rowDuration} from './method-data.js?v=gt511r3-source-hide-20261224';
export {methodTime as effectTime,methodDuration as effectDuration,rowDuration};
export const effectColors=['#1D70F2','#00CC7E','#E545D2','#FF7626','#FFB743','#19ABEA','#8066F5'];
