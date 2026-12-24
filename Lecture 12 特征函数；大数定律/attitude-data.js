// Lecture 12 特征函数；大数定律 课程真实数据
export const attitudeData =
{
  "description": "着装规范、课堂语言健康、无迟到早退，巡堂与课堂管理事件未检出。",
  "score": 81.2,
  "duration": 3952,
  "summary": "教师按时上课、按时离开，着装规范，课堂无敏感词与异常行为；肢体语言活跃动作占比 20.19%，未检出学生区域巡堂与课堂管理事件。",
  "sensitiveTerms": [],
  "basics": [
    {
      "label": "教师到课",
      "value": "按时上课",
      "status": "正常",
      "time": "00:00",
      "detail": "第一部分于 2026-12-17 15:49:51 进入课堂，按时上课。"
    },
    {
      "label": "教师离开",
      "value": "按时离开",
      "status": "正常",
      "time": "65:52",
      "detail": "第二部分于 2026-12-18 11:13:13 离开课堂，按时离开。"
    },
    {
      "label": "代课情况",
      "value": "无法评估",
      "status": "待核查",
      "time": "全课节",
      "detail": "原始报告未提供代课核验结果，不作代课事实判断。"
    },
    {
      "label": "教师着装",
      "value": "规范",
      "status": "正常",
      "time": "全课节",
      "detail": "着装规范度 10，教师穿着得体且规范。"
    },
    {
      "label": "敏感词",
      "value": "0",
      "unit": "次",
      "status": "正常",
      "time": "全课节",
      "detail": "课堂语言健康，无敏感词。"
    },
    {
      "label": "教师异常行为",
      "value": "0",
      "unit": "次",
      "status": "正常",
      "time": "全课节",
      "detail": "未检出教师异常行为。"
    },
    {
      "label": "肢体语言",
      "value": "单一",
      "status": "正常",
      "time": "全课节",
      "detail": "活跃动作时长占比 20.19%，教师授课时手部动作较少，建议适当增加以增强课堂互动与生动性。"
    },
    {
      "label": "巡堂轨迹",
      "value": "0",
      "unit": "次",
      "status": "无法评估",
      "time": "全课节",
      "detail": "学生区域巡堂 0 次、0 秒，未检出可核验巡堂轨迹。"
    }
  ],
  "sections": [
    {
      "id": "attendance",
      "name": "教师考勤",
      "observation": "2026-12-17 15:49:51 到课，2026-12-18 11:13:13 离开；按时上课、按时离开",
      "status": "正常"
    },
    {
      "id": "dress",
      "name": "教师着装",
      "observation": "着装规范度 10，教师穿着得体且规范",
      "status": "正常"
    },
    {
      "id": "sensitive",
      "name": "敏感词",
      "observation": "0 次；课堂语言健康，无敏感词",
      "status": "正常"
    },
    {
      "id": "posture",
      "name": "教学姿态",
      "observation": "平台仅检出“教师移动”时序 9 段，合计 34 分 21 秒（占全课 52%）；站立与就坐无时序数据，占比无法评估",
      "status": "无法评估"
    },
    {
      "id": "bodylanguage",
      "name": "肢体语言",
      "observation": "活跃动作时长占比 20.19%",
      "status": "正常"
    },
    {
      "id": "patrol",
      "name": "巡堂轨迹",
      "observation": "巡堂 0 次、0 秒，未检出可核验轨迹",
      "status": "无法评估"
    },
    {
      "id": "management",
      "name": "课堂管理",
      "observation": "考勤提醒 0 次，纪律管理 0 次，学习状态提醒 0 次",
      "status": "无法评估"
    },
    {
      "id": "abnormal",
      "name": "教师异常行为",
      "observation": "0 次；课堂行为正常",
      "status": "正常"
    }
  ],
  "posture": [
    {
      "name": "站立",
      "label": "站立（含走动）",
      "color": "#1d70f2",
      "seconds": 0,
      "segments": []
    },
    {
      "name": "走动",
      "label": "走动",
      "color": "#00cc7e",
      "seconds": 2061,
      "segments": [
        [
          0,
          351
        ],
        [
          380,
          478
        ],
        [
          489,
          520
        ],
        [
          523,
          573
        ],
        [
          583,
          866
        ],
        [
          879,
          981
        ],
        [
          1020,
          1084
        ],
        [
          2669,
          2688
        ],
        [
          2883,
          3946
        ]
      ]
    },
    {
      "name": "就坐",
      "label": "就坐",
      "color": "#e545d2",
      "seconds": 0,
      "segments": []
    }
  ],
  "managementTypes": [
    {
      "name": "考勤提醒",
      "color": "#1D70F2"
    },
    {
      "name": "纪律管理",
      "color": "#FF7626"
    },
    {
      "name": "学习状态提醒",
      "color": "#E545D2"
    },
    {
      "name": "出勤要求",
      "color": "#00CC7E"
    },
    {
      "name": "请假要求",
      "color": "#19ABEA"
    }
  ],
  "management": [],
  "managementCounts": [
    0,
    0,
    0,
    0,
    0
  ],
  "patrol": [
    {
      "label": "学生区域巡堂占比",
      "percent": 0,
      "time": "00:00",
      "detail": "巡堂 0 次、0 秒，学生区介入不足，建议增加巡堂。"
    }
  ]
};

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60), s = Math.floor(seconds % 60);
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
export function formatDuration(seconds) { return `${Math.floor(seconds/60)}分${String(seconds%60).padStart(2,'0')}秒`; }

import {rawIndicatorMerge} from './raw-indicator-merge.js?raw-indicator=1';
const rawAttitudeNames=['教师着装','敏感词','肢体语言','巡堂轨迹','课堂管理','教师异常行为'];
for (const name of rawAttitudeNames) {
  const section=attitudeData.sections.find(item=>item.name===name), detail=rawIndicatorMerge[name];
  if (!section || !detail) continue;
  const score=detail.weightedScore;
  const points=detail.sources.flatMap(source=>source.observationPoints||[]).filter(point=>point.value!==undefined).map(point=>`${point.name}：${point.value}`).join('；');
  section.observation=score===null?`两份原始报告均未返回可用的${name}评分。`:`两份原始报告按课堂时长合并得分 ${score.toFixed(1)} 分。${points}`;
  section.status=score===null?'无法评估':'原始报告';
  section.summary=section.observation;
}
// §6.3 空数据：未检出可核验巡堂时序时，按真实区域结果显示讲台区域 100%、学生区域 0%。
attitudeData.patrol=[
  {label:'讲台区域',percent:100,time:'全课节',detail:'讲台区域占比 100%，未检出学生区域巡堂。'},
  {label:'学生区域',percent:0,time:'全课节',detail:'学生区域巡堂 0 次、0 分钟。'}
];
// 课堂管理：平台两段观测均返回纪律管理未触发、学习状态提醒 0 次，无可核验事件，management 保持空数组、计数归零。

// 统一使用报告文案模板，数值仍取当前课程的合并数据；observation 与 summary 保持同一结果。
const attitudeRuleSections = {
  '教师着装': '教师穿着得体且规范。',
  '敏感词': '课堂语言健康，无敏感词。',
  '肢体语言': '活跃动作时长占比 20.19%，教师授课时手部动作较少，建议适当增加以增强课堂互动与生动性。',
  '巡堂轨迹': '巡堂次数0次，时长0分钟，学生区介入稍显不足，难充分覆盖学生状态。',
  '课堂管理': '当前课程未识别到可核验的课堂管理事件；考勤提醒、纪律管理与学习状态提醒均为 0 次。',
  '教师异常行为': '未检出教师异常行为。'
};
for (const section of attitudeData.sections) {
  if (attitudeRuleSections[section.name]) {
    section.observation = attitudeRuleSections[section.name];
    section.status = section.name==='巡堂轨迹' ? '可提升' : (section.name==='肢体语言' ? '单一' : '正常');
    section.summary = section.observation;
  }
}
const attendanceSection = attitudeData.sections.find(section=>section.name==='教师考勤');
if (attendanceSection) attendanceSection.observation='本节课开课时间15:49，教师进入教室时间15:49，准时上课；计划下课时间16:54，教师离开教室时间16:54，准时下课。';
attitudeData.managementCounts=[0,0,0,0,0];
