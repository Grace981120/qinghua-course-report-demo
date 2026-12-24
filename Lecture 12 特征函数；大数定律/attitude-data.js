// Lecture 12 特征函数；大数定律 课程真实数据
export const attitudeData = {
  "description": "着装规范、课堂语言健康，教师按时到课与离开；本课堂检出 1 次教师异常行为，巡堂与课堂管理事件未检出。",
  "score": 80.0,
  "duration": 9431,
  "summary": "教师按时上课、按时离开，着装规范，课堂无敏感词；检出教师异常行为 1 次；肢体语言活跃动作占比 36.5%，未检出学生区域巡堂与课堂管理事件。",
  "sensitiveTerms": [],
  "basics": [
    {
      "label": "教师到课",
      "value": "按时上课",
      "status": "正常",
      "time": "00:00",
      "detail": "2026-12-17 16:03:33 进入课堂，按时上课。"
    },
    {
      "label": "教师离开",
      "value": "按时离开",
      "status": "正常",
      "time": "157:11",
      "detail": "2026-12-18 11:13:13 离开课堂，按时离开。"
    },
    {
      "label": "代课情况",
      "value": "未核验",
      "status": "待核查",
      "time": "全课节",
      "detail": "本课堂未识别到代课核验结果，不作代课事实判断。"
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
      "value": "1",
      "unit": "次",
      "status": "注意",
      "time": "全课节",
      "detail": "检出 1 次教师异常行为（使用手机），发生于 48:21–48:35。"
    },
    {
      "label": "肢体语言",
      "value": "单一",
      "status": "正常",
      "time": "全课节",
      "detail": "活跃动作时长占比 36.5%，教师授课时肢体动作较丰富。"
    },
    {
      "label": "巡堂轨迹",
      "value": "0",
      "unit": "次",
      "status": "未识别",
      "time": "全课节",
      "detail": "学生区域巡堂 0 次、0 秒，未检出可核验巡堂轨迹。"
    }
  ],
  "sections": [
    {
      "id": "attendance",
      "name": "教师考勤",
      "observation": "2026-12-17 16:03:33 到课，2026-12-18 11:13:13 离开；按时上课、按时离开",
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
      "observation": "本课堂检出“教师移动”时序 70 段，合计 120 分 12 秒（占全课 76%）；未识别到站立与就坐的时序数据，占比无判档依据",
      "status": "未识别"
    },
    {
      "id": "bodylanguage",
      "name": "肢体语言",
      "observation": "活跃动作时长占比 36.50%",
      "status": "正常"
    },
    {
      "id": "patrol",
      "name": "巡堂轨迹",
      "observation": "巡堂 0 次、0 秒，未检出可核验轨迹",
      "status": "未识别"
    },
    {
      "id": "management",
      "name": "课堂管理",
      "observation": "考勤提醒 0 次，纪律管理 0 次，学习状态提醒 0 次",
      "status": "未识别"
    },
    {
      "id": "abnormal",
      "name": "教师异常行为",
      "observation": "1 次；检出教师使用手机行为（48:21–48:35）",
      "status": "注意"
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
      "seconds": 7212,
      "segments": [
        [
          0,
          351
        ],
        [
          380,
          443
        ],
        [
          443,
          478
        ],
        [
          489,
          532
        ],
        [
          534,
          606
        ],
        [
          607,
          619
        ],
        [
          619,
          1121
        ],
        [
          1121,
          1192
        ],
        [
          1192,
          1294
        ],
        [
          1300,
          1414
        ],
        [
          1414,
          1441
        ],
        [
          1445,
          1548
        ],
        [
          1548,
          1668
        ],
        [
          1681,
          1844
        ],
        [
          1844,
          1910
        ],
        [
          1911,
          1944
        ],
        [
          1944,
          1967
        ],
        [
          1967,
          1989
        ],
        [
          1990,
          2016
        ],
        [
          2016,
          2138
        ],
        [
          2138,
          2159
        ],
        [
          2159,
          2183
        ],
        [
          2184,
          2250
        ],
        [
          2250,
          2406
        ],
        [
          2418,
          2567
        ],
        [
          2568,
          2587
        ],
        [
          2602,
          2727
        ],
        [
          2730,
          2755
        ],
        [
          2768,
          2926
        ],
        [
          2978,
          3050
        ],
        [
          3051,
          3110
        ],
        [
          3110,
          3134
        ],
        [
          3138,
          3217
        ],
        [
          3217,
          3281
        ],
        [
          3281,
          3331
        ],
        [
          3331,
          3414
        ],
        [
          3433,
          3451
        ],
        [
          3454,
          3484
        ],
        [
          3484,
          3664
        ],
        [
          3667,
          3678
        ],
        [
          3679,
          3899
        ],
        [
          3899,
          3962
        ],
        [
          3962,
          3986
        ],
        [
          4024,
          4123
        ],
        [
          4123,
          4331
        ],
        [
          4332,
          4363
        ],
        [
          4364,
          4576
        ],
        [
          4576,
          4656
        ],
        [
          4656,
          4684
        ],
        [
          4772,
          4831
        ],
        [
          4831,
          4862
        ],
        [
          4863,
          4882
        ],
        [
          4940,
          5026
        ],
        [
          5026,
          5039
        ],
        [
          5054,
          5160
        ],
        [
          5218,
          5533
        ],
        [
          5626,
          5763
        ],
        [
          5774,
          5959
        ],
        [
          5959,
          6000
        ],
        [
          6002,
          6052
        ],
        [
          6062,
          6205
        ],
        [
          6206,
          6345
        ],
        [
          6358,
          6460
        ],
        [
          6499,
          6563
        ],
        [
          8148,
          8167
        ],
        [
          8169,
          8215
        ],
        [
          8215,
          8333
        ],
        [
          8333,
          8346
        ],
        [
          8346,
          8361
        ],
        [
          8362,
          9425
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
      "label": "讲台区域",
      "percent": 100,
      "time": "全课节",
      "detail": "讲台区域占比 100%，未检出学生区域巡堂。"
    },
    {
      "label": "学生区域",
      "percent": 0,
      "time": "全课节",
      "detail": "学生区域巡堂 0 次、0 分钟。"
    }
  ]
};

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60), s = Math.floor(seconds % 60);
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
export function formatDuration(seconds) { return `${Math.floor(seconds/60)}分${String(seconds%60).padStart(2,'0')}秒`; }

import {rawIndicatorMerge} from './raw-indicator-merge.js?v=source-replace-20261224d';
const rawAttitudeNames=['教师着装','敏感词','肢体语言','巡堂轨迹','课堂管理','教师异常行为'];
for (const name of rawAttitudeNames) {
  const section=attitudeData.sections.find(item=>item.name===name), detail=rawIndicatorMerge[name];
  if (!section || !detail) continue;
  const score=detail.weightedScore;
  const points=detail.sources.flatMap(source=>source.observationPoints||[]).filter(point=>point.value!==undefined).map(point=>`${point.name}：${point.value}`).join('；');
  section.observation=score===null?`本课堂未识别到可用的${name}评分数据。`:`本课堂${name}得分 ${score.toFixed(1)} 分。${points}`;
  section.status=score===null?'未识别':section.status;
  section.summary=section.observation;
}
attitudeData.patrol=[
  {label:'讲台区域',percent:100,time:'全课节',detail:'讲台区域占比 100%，未检出学生区域巡堂。'},
  {label:'学生区域',percent:0,time:'全课节',detail:'学生区域巡堂 0 次、0 分钟。'}
];
const attitudeRuleSections = {
  '教师着装': '教师穿着得体且规范。',
  '敏感词': '课堂语言健康，无敏感词。',
  '肢体语言': '活跃动作时长占比 36.5%，教师授课时肢体动作较丰富。',
  '巡堂轨迹': '巡堂次数0次，时长0分钟，学生区介入稍显不足，难充分覆盖学生状态。',
  '课堂管理': '当前课程未识别到可核验的课堂管理事件；考勤提醒、纪律管理与学习状态提醒均为 0 次。',
  '教师异常行为': '检出 1 次教师异常行为（使用手机，48:21–48:35）。'
};
for (const section of attitudeData.sections) {
  if (attitudeRuleSections[section.name]) {
    section.observation = attitudeRuleSections[section.name];
    section.status = section.name==='巡堂轨迹' ? '可提升' : (section.name==='教师异常行为' ? '注意' : '正常');
    section.summary = section.observation;
  }
}
const attendanceSection = attitudeData.sections.find(section=>section.name==='教师考勤');
if (attendanceSection) attendanceSection.observation='本节课开课时间16:03，教师进入教室时间16:03，准时上课；计划下课时间17:43，教师离开教室时间17:43，准时下课。';
attitudeData.managementCounts=[0,0,0,0,0];
