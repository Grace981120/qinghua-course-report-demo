// 计算力学基础（4.27 课堂）课程数据（课堂效果指标按报告口径不展示，保持空壳）
export const effectData = {
  "score": null,
  "duration": 6001,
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
import {courseData} from './course-data.js?v=427-rebuild';
import {methodTime,methodDuration,rowDuration} from './method-data.js?v=asr-summary-20261225';
export {methodTime as effectTime,methodDuration as effectDuration,rowDuration};
export const effectColors=['#1D70F2','#00CC7E','#E545D2','#FF7626','#FFB743','#19ABEA','#8066F5'];