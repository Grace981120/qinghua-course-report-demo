// 核辐射物理及探测学-六教6A216——第八章气体电离探测器 课程真实数据（单视频报告）
export const attitudeData =
{
  "description": "着装规范、课堂语言健康、无迟到早退，学生区域巡堂充分覆盖。",
  "score": 80.0,
  "duration": 6001,
  "summary": "教师按时上课、按时离开，着装规范，课堂无敏感词与异常行为；肢体语言活跃动作占比 13.14%，学生区域巡堂 174 次、合计 94 分 31 秒（占全课 94.5%），未检出课堂管理事件。",
  "sensitiveTerms": [],
  "basics": [
    {
      "label": "教师到课",
      "value": "按时上课",
      "status": "正常",
      "time": "00:00",
      "detail": "2026-12-22 16:31 进入课堂，按时上课。"
    },
    {
      "label": "教师离开",
      "value": "按时离开",
      "status": "正常",
      "time": "100:01",
      "detail": "2026-12-22 18:11 离开课堂，按时离开。"
    },
    {
      "label": "代课情况",
      "value": "无法评估",
      "status": "待核查",
      "time": "全课节",
      "detail": "本课堂未识别到代课核验数据，不展示代课情况指标卡。"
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
      "detail": "课堂行为正常。"
    },
    {
      "label": "肢体语言",
      "value": "单一",
      "status": "正常",
      "time": "全课节",
      "detail": "活跃动作时长占比 13.14%，教师授课时手部动作较少，建议在讲解与推导环节适当增加手势与肢体表达，增强课堂互动与生动性。"
    },
    {
      "label": "巡堂轨迹",
      "value": "174",
      "unit": "次",
      "status": "正常",
      "time": "全课节",
      "detail": "学生区域巡堂 174 次、合计 5671 秒（占全课 94.5%），讲台区域约 330 秒。"
    }
  ],
  "sections": [
    {
      "id": "attendance",
      "name": "教师考勤",
      "observation": "本节课开课时间16:31，教师进入教室时间16:31，准时上课；计划下课时间18:11，教师离开教室时间18:11，准时下课。",
      "status": "正常"
    },
    {
      "id": "dress",
      "name": "教师着装",
      "observation": "着装规范度 10，教师穿着得体且规范。",
      "status": "正常"
    },
    {
      "id": "sensitive",
      "name": "敏感词",
      "observation": "0 次；课堂语言健康，无敏感词。",
      "status": "正常"
    },
    {
      "id": "posture",
      "name": "教学姿态",
      "observation": "“教师移动”共 55 段，合计 98 分 55 秒（占全课 98.9%）；本课堂未识别到站立与就坐的区分数据。",
      "status": "无法评估"
    },
    {
      "id": "bodylanguage",
      "name": "肢体语言",
      "observation": "活跃动作时长占比 13.14%，教师授课时手部动作较少，建议在讲解与推导环节适当增加手势与肢体表达，增强课堂互动与生动性。",
      "status": "单一"
    },
    {
      "id": "patrol",
      "name": "巡堂轨迹",
      "observation": "学生区域巡堂 174 次、合计 5671 秒（占全课 94.5%），讲台区域约 330 秒，学生区覆盖充分。",
      "status": "正常"
    },
    {
      "id": "management",
      "name": "课堂管理",
      "observation": "考勤提醒 0 次，纪律管理 0 次，学习状态提醒 0 次；本节课未进行课堂秩序管理。",
      "status": "无法评估"
    },
    {
      "id": "abnormal",
      "name": "教师异常行为",
      "observation": "0 次；课堂行为正常。",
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
      "seconds": 5935,
      "segments": []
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
      "percent": 5.5,
      "time": "讲解与板书",
      "detail": "教师在讲台区域进行公式推导与板书讲解，合计约 330 秒。"
    },
    {
      "label": "学生区域",
      "percent": 94.5,
      "time": "巡视与指导",
      "detail": "教师沿过道进入学生区域巡视 174 次、合计 5671 秒，覆盖充分。"
    }
  ]
};

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60), s = Math.floor(seconds % 60);
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
export function formatDuration(seconds) { return `${Math.floor(seconds/60)}分${String(seconds%60).padStart(2,'0')}秒`; }