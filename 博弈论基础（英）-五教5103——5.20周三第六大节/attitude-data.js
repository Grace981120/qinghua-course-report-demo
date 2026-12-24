// 博弈论基础（英）-五教5103——5.20周三第六大节 课程真实数据
export const attitudeData = {
  "description": "着装规范、无迟到早退与异常行为；敏感词 1 次，学生区域巡堂不足，肢体语言较少。",
  "score": 75.7,
  "duration": 9249,
  "summary": "教师按时上课、按时离开，着装规范；检出敏感词 1 次（“筹码”），教师异常行为 0 次；肢体语言活跃动作占比 8.86%，巡堂轨迹集中于讲台区域，学生区域介入不足。",
  "sensitiveTerms": [
    {
      "term": "筹码",
      "count": 1,
      "time": 7035
    }
  ],
  "basics": [
    {
      "label": "教师到课",
      "value": "按时上课",
      "status": "正常",
      "time": "00:00",
      "detail": "2026-12-21 14:29 进入课堂，准时上课。"
    },
    {
      "label": "教师离开",
      "value": "按时离开",
      "status": "正常",
      "time": "154:09",
      "detail": "课程按计划完成教学；计划下课时间按课堂总时长顺延为 17:03，准时下课。"
    },
    {
      "label": "代课情况",
      "value": "无法评估",
      "status": "无法评估",
      "time": "全课节",
      "detail": "本课堂未识别到代课核验数据，不展示代课情况指标卡。"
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
      "value": "1",
      "unit": "次",
      "status": "可提升",
      "time": "117:15",
      "detail": "课堂检出敏感词 1 次（“筹码”，博弈道具语境），其余时段未检出敏感词；建议规范涉赌类用语表述。"
    },
    {
      "label": "教师异常行为",
      "value": "0",
      "unit": "次",
      "status": "正常",
      "time": "全课节",
      "detail": "课堂行为正常。"
    },
    {
      "label": "肢体语言",
      "value": "较少",
      "status": "可提升",
      "time": "全课节",
      "detail": "活跃动作时长占比 8.86%（按课堂总时长加权），教师肢体语言较少，建议适当增加手势动作以增强课堂互动与生动性。"
    },
    {
      "label": "巡堂轨迹",
      "value": "0",
      "unit": "次",
      "status": "可提升",
      "time": "全课节",
      "detail": "学生区域巡堂 0 分钟；巡堂轨迹 100% 集中于讲台区域，建议增加学生区域巡视。"
    }
  ],
  "sections": [
    {
      "id": "attendance",
      "name": "教师考勤",
      "observation": "本节课开课时间14:29，教师进入教室时间14:29，准时上课；计划下课时间17:03，教师离开教室时间17:03，准时下课。",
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
      "observation": "敏感词 1 次（“筹码”，博弈道具语境）；其余时段未检出",
      "status": "可提升"
    },
    {
      "id": "posture",
      "name": "教学姿态",
      "observation": "课堂观测记录仅检出“教师移动”25 段，合计 122分47秒（占全课 80%）；未区分站立与就坐，站立与就坐占比无法评估",
      "status": "无法评估"
    },
    {
      "id": "bodylanguage",
      "name": "肢体语言",
      "observation": "活跃动作时长占比 8.86%，教师肢体语言较少",
      "status": "较少"
    },
    {
      "id": "patrol",
      "name": "巡堂轨迹",
      "observation": "巡堂次数0次，时长0分钟，学生区介入稍显不足，难充分覆盖学生状态。",
      "status": "可提升"
    },
    {
      "id": "management",
      "name": "课堂管理",
      "observation": "本课堂未识别到考勤提醒、纪律管理与学习状态提醒事件；课堂语音转写核验纪律管理提醒 1 次（116:27“大家先安静”）",
      "status": "正常"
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
      "seconds": 7367,
      "segments": [
        [
          0,
          23
        ],
        [
          278,
          314
        ],
        [
          799,
          1520
        ],
        [
          1534,
          1622
        ],
        [
          1637,
          1833
        ],
        [
          1848,
          2105
        ],
        [
          2114,
          2126
        ],
        [
          2143,
          3116
        ],
        [
          3116,
          3986
        ],
        [
          4002,
          4030
        ],
        [
          4057,
          4083
        ],
        [
          4105,
          4128
        ],
        [
          4151,
          4195
        ],
        [
          4690,
          4711
        ],
        [
          4722,
          4741
        ],
        [
          4761,
          4932
        ],
        [
          4950,
          5036
        ],
        [
          5045,
          5863
        ],
        [
          5863,
          6563
        ],
        [
          6641,
          6977
        ],
        [
          6977,
          7034
        ],
        [
          7035,
          7639
        ],
        [
          7686,
          7768
        ],
        [
          7802,
          7844
        ],
        [
          7940,
          9074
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
  "management": [
    {
      "time": 6987,
      "type": 1,
      "text": "大家先安静。"
    }
  ],
  "managementCounts": [
    0,
    1,
    0,
    0,
    0
  ],
  "patrol": [
    {
      "label": "讲台区域",
      "percent": 100,
      "time": "00:00",
      "detail": "巡堂轨迹 100% 集中于讲台区域。"
    },
    {
      "label": "学生区域",
      "percent": 0,
      "time": "00:00",
      "detail": "学生区域巡堂 0 分钟，介入不足，建议增加巡视。"
    }
  ]
};

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60), s = Math.floor(seconds % 60);
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
export function formatDuration(seconds) { return `${Math.floor(seconds/60)}分${String(seconds%60).padStart(2,'0')}秒`; }
