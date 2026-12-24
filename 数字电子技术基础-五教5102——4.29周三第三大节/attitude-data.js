// 数字电子技术基础-五教5102——4.29周三第三大节 课程真实数据（教学态度，单视频口径）
export const attitudeData = {
  "description": "教师按时上课、按时离开，着装规范，课堂无敏感词与异常行为；肢体语言活跃动作占比偏低，巡堂以讲台为主。",
  "score": 80.0,
  "duration": 6000,
  "summary": "教师于 2026-12-23 09:37:47 到课、2026-12-23 11:17:50 离开，按时上课、按时离开；着装规范，课堂无敏感词与异常行为。肢体语言活跃动作占比 11.39%，手部动作较少；学生区域巡堂 3859 秒，讲台占比偏高。",
  "sensitiveTerms": [],
  "basics": [
    {
      "label": "教师到课",
      "value": "按时上课",
      "status": "正常",
      "time": "00:00",
      "detail": "于 2026-12-23 09:37:47 进入课堂，按时上课。"
    },
    {
      "label": "教师离开",
      "value": "按时离开",
      "status": "正常",
      "time": "100:00",
      "detail": "于 2026-12-23 11:17:50 离开课堂，按时离开。"
    },
    {
      "label": "代课情况",
      "value": "正常",
      "status": "正常",
      "time": "全课节",
      "detail": "平台判定为本人授课（teachingBySelf），无代课。"
    },
    {
      "label": "教师着装",
      "value": "规范",
      "status": "正常",
      "time": "全课节",
      "detail": "着装规范度 10（FullLength），教师穿着得体且规范。"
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
      "detail": "未检出使用手机、接打电话或吸烟等异常行为。"
    },
    {
      "label": "肢体语言",
      "value": "单一",
      "status": "正常",
      "time": "全课节",
      "detail": "活跃动作时长占比 11.39%，教师授课时手部动作较少，建议适当增加以增强课堂表现力。"
    },
    {
      "label": "巡堂轨迹",
      "value": "3859",
      "unit": "秒",
      "status": "正常",
      "time": "全课节",
      "detail": "学生区域巡堂 3859 秒，讲台区域占比偏高，建议增加学生区巡视。"
    }
  ],
  "sections": [
    {
      "id": "attendance",
      "name": "教师考勤",
      "status": "正常",
      "observation": "2026-12-23 09:37:47 到课，2026-12-23 11:17:50 离开；按时上课、按时离开"
    },
    {
      "id": "dress",
      "name": "教师着装",
      "status": "正常",
      "observation": "着装规范度 10，教师穿着得体且规范"
    },
    {
      "id": "sensitive",
      "name": "敏感词",
      "status": "正常",
      "observation": "0 次；课堂语言健康，无敏感词"
    },
    {
      "id": "posture",
      "name": "教学姿态",
      "status": "正常",
      "observation": "检出教师移动 36 段合计 63 分 55 秒，站立 7 分 48 秒；就坐 0 秒"
    },
    {
      "id": "bodylanguage",
      "name": "肢体语言",
      "status": "正常",
      "observation": "活跃动作时长占比 11.39%"
    },
    {
      "id": "patrol",
      "name": "巡堂轨迹",
      "status": "可提升",
      "observation": "学生区域巡堂 3859 秒，讲台区域占比偏高，建议增加学生区巡视"
    },
    {
      "id": "management",
      "name": "课堂管理",
      "status": "无法评估",
      "observation": "教学纪律关注 False，学习状态提醒 0，未检出秩序管理事件"
    },
    {
      "id": "abnormal",
      "name": "教师异常行为",
      "status": "正常",
      "observation": "0 次；课堂行为正常"
    }
  ],
  "posture": [
    {
      "name": "站立",
      "label": "站立",
      "color": "#1d70f2",
      "seconds": 468,
      "segments": [
        [
          234,
          340
        ],
        [
          398,
          712
        ],
        [
          836,
          858
        ],
        [
          3538,
          3540
        ],
        [
          4421,
          4445
        ]
      ]
    },
    {
      "name": "走动",
      "label": "走动",
      "color": "#00cc7e",
      "seconds": 3835,
      "segments": [
        [
          0,
          233
        ],
        [
          341,
          398
        ],
        [
          713,
          734
        ],
        [
          747,
          836
        ],
        [
          1078,
          1119
        ],
        [
          1249,
          1636
        ],
        [
          1657,
          1713
        ],
        [
          1714,
          1861
        ],
        [
          1874,
          1945
        ],
        [
          1996,
          2009
        ],
        [
          2125,
          2159
        ],
        [
          2224,
          2254
        ],
        [
          2257,
          2290
        ],
        [
          2327,
          2344
        ],
        [
          2414,
          2429
        ],
        [
          2459,
          2805
        ],
        [
          2806,
          2820
        ],
        [
          2821,
          2846
        ],
        [
          2871,
          3002
        ],
        [
          3116,
          3162
        ],
        [
          3285,
          3538
        ],
        [
          3551,
          3604
        ],
        [
          3619,
          3770
        ],
        [
          3944,
          4028
        ],
        [
          4047,
          4081
        ],
        [
          4121,
          4168
        ],
        [
          4251,
          4275
        ],
        [
          4302,
          4421
        ],
        [
          4470,
          4514
        ],
        [
          4598,
          4744
        ],
        [
          4760,
          4852
        ],
        [
          4872,
          5199
        ],
        [
          5218,
          5234
        ],
        [
          5283,
          5316
        ],
        [
          5362,
          5650
        ],
        [
          5673,
          5991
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
      "percent": 35.7,
      "time": "35分41秒",
      "detail": "教师在讲台区域停留约 35 分 41 秒。"
    },
    {
      "label": "学生区域",
      "percent": 64.3,
      "time": "64分19秒",
      "detail": "学生区域巡堂 149 次、时长 64 分 19 秒，占比 64.3%。"
    }
  ]
};

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60), s = Math.floor(seconds % 60);
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
export function formatDuration(seconds) { return `${Math.floor(seconds/60)}分${String(seconds%60).padStart(2,'0')}秒`; }
