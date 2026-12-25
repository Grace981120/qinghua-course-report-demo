// 数字电子技术基础-132830 课程真实数据（课堂效果，单视频口径；学习参与度/学情监测/学习金字塔/学生行为按规则不作报告指标展示）
export const effectData = {
  "score": null,
  "duration": 6000,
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
import {courseData} from './course-data.js?v=dz132830-20261225-r10';
import {methodTime,methodDuration,rowDuration} from './method-data.js?v=dz132830-20261225-r10';
export {methodTime as effectTime,methodDuration as effectDuration,rowDuration};
export const effectColors=['#1D70F2','#00CC7E','#E545D2','#FF7626','#FFB743','#19ABEA','#8066F5'];
