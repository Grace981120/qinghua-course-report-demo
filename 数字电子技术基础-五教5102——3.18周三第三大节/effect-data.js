// 数字电子技术基础（3.18）：课堂效果子指标（学习参与度/学情监测/学习金字塔/学生行为）按课程报告规则 §24 不作为报告指标展示，
// 顶部导航无入口且 app.js 不调用 initEffect，本文件仅保留骨架；平台课堂效果得分 51.7 已在报告总览建议中引用。
export const effectData = {
  "score": null,
  "duration": 3952,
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
import {courseData} from './course-data.js?v=rules-1535-20261224';
import {methodTime,methodDuration,rowDuration} from './method-data.js?v=rules-1535-20261224';
export {methodTime as effectTime,methodDuration as effectDuration,rowDuration};
export const effectColors=['#1D70F2','#00CC7E','#E545D2','#FF7626','#FFB743','#19ABEA','#8066F5'];
