// 数字电子技术基础（3.18 周三第三大节）教学态度真实数据（单节课，来自希沃原始报告与课堂实录 ASR）
// 考勤：迟到 0 次、早退 0 次（各 10 分/A）→ 按时上课、按时离开；teacherAbsence=false → 无代课。
// 着装 10/A（FullLength，含真实截图）；敏感词 0；异常行为 0；肢体语言丰富度 2.15%（3 分/D → 单一）；
// 学生区域巡堂 3125 秒（52 分 05 秒，52.1%，10/A，413 次）；课堂管理：视频分析 0 次提醒，ASR 识别纪律管理 1 次（60:06）。
export const attitudeData =
{
  "description": "着装规范、无敏感词与异常行为，巡堂覆盖充分；肢体语言较单一，课堂实录识别到 1 次课堂管理事件。",
  "score": 73.8,
  "duration": 6000,
  "summary": "教师按时上课、按时离开，着装规范，课堂无敏感词与异常行为；肢体语言活跃动作占比 2.15%，较为单一；学生区域巡堂 413 次、52 分 05 秒（52.1%）；课堂实录识别到纪律管理事件 1 次。",
  "sensitiveTerms": [],
  "basics": [
    {
      "label": "教师到课",
      "value": "按时上课",
      "status": "正常",
      "time": "00:00",
      "detail": "2026-12-22 19:12:53 进入教室，按时上课。"
    },
    {
      "label": "教师离开",
      "value": "按时离开",
      "status": "正常",
      "time": "100:00",
      "detail": "2026-12-22 20:52:54 离开教室，按时离开。"
    },
    {
      "label": "代课情况",
      "value": "无代课",
      "status": "正常",
      "time": "全课节",
      "detail": "平台教师缺席字段 teacherAbsence=false，教师本人全程授课，无代课情况。"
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
      "events": [],
      "detail": "课堂行为正常。"
    }
  ],
  "sections": [
    {
      "id": "attendance",
      "name": "教师考勤",
      "observation": "本节课开课时间 19:12，教师进入教室时间 19:12:53，按时上课；计划下课时间 20:52，教师离开教室时间 20:52:54，按时离开。",
      "status": "正常"
    },
    {
      "id": "dress",
      "name": "教师着装",
      "observation": "教师穿着得体且规范。",
      "status": "正常"
    },
    {
      "id": "sensitive",
      "name": "敏感词",
      "observation": "课堂语言健康，无敏感词。",
      "status": "正常"
    },
    {
      "id": "posture",
      "name": "教学姿态",
      "observation": "教师移动（走动）时长合计 67 分 12 秒，占全课 67%，课堂投入度较高；原始报告未区分站立与就坐，故不评估站立与就坐占比。",
      "status": "正常"
    },
    {
      "id": "bodylanguage",
      "name": "肢体语言",
      "observation": "活跃动作时长占比 2.15%，教师授课时手部动作较少，建议适当增加以增强课堂互动与生动性。",
      "status": "单一"
    },
    {
      "id": "patrol",
      "name": "巡堂轨迹",
      "observation": "学生区域巡堂 413 次、时长 52 分 05 秒，学生区域占比 52.1%。",
      "status": "正常"
    },
    {
      "id": "management",
      "name": "课堂管理",
      "observation": "课堂管理事件共 1 次：纪律管理 1 次（60:06，教师处理学生迟到入场）。",
      "status": "正常"
    },
    {
      "id": "abnormal",
      "name": "教师异常行为",
      "observation": "课堂行为正常。",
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
      "seconds": 4032,
      "segments": [[0, 785], [1055, 1269], [1566, 1699], [1710, 1850], [2455, 2816], [2874, 2890], [3030, 5152], [5733, 5994]]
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
      "type": 1,
      "time": 3606,
      "text": " ok，你刚才进来晚了，你告诉我。"
    }
  ],
  "managementCounts": [0, 1, 0, 0, 0],
  "patrol": [
    {
      "label": "讲台区域",
      "percent": 47.9,
      "time": "47分55秒",
      "detail": "教师在讲台区域停留约 47 分 55 秒。"
    },
    {
      "label": "学生区域",
      "percent": 52.1,
      "time": "52分05秒",
      "detail": "学生区域巡堂 413 次、时长 52 分 05 秒，占比 52.1%。"
    }
  ]
};

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60), s = Math.floor(seconds % 60);
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
export function formatDuration(seconds) { return `${Math.floor(seconds/60)}分${String(seconds%60).padStart(2,'0')}秒`; }