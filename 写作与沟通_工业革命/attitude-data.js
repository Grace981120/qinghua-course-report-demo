// 写作与沟通：工业革命 —— 教学态度数据。
// 全部数值来自本课程单课堂实录（2026-12-18 11:20:54 开始，汇文楼128）的真实检测结果，
// 时间坐标统一为录课时间（总时长 100:01，6001 秒）。
export const attitudeData = {
  "description": "考勤正常、无敏感词；着装得体度平台评分偏低待核查，检出看手机 2 次，肢体语言较少，未检出巡堂与课堂管理事件。",
  "score": 67.5,
  "duration": 6001,
  "summary": "教师按时上课、按时离开，课堂无敏感词；着装得体度平台评分 5 分（D 级）待核查；检出看手机 2 次，肢体语言活跃动作占比 8.10% 较少；未检出学生区域巡堂与课堂管理事件。",
  // 敏感词检测结果为 0 次，无记录明细。
  "sensitiveTerms": [],
  "basics": [
    {
      "label": "教师到课",
      "value": "按时上课",
      "status": "正常",
      "time": "00:00",
      "detail": "2026-12-18 11:20:54 进入教室，按时上课。"
    },
    {
      "label": "教师离开",
      "value": "按时离开",
      "status": "正常",
      "time": "100:01",
      "detail": "2026-12-18 13:00:55 离开教室，按时离开。"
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
      "value": "得体度 5 分",
      "status": "待核查",
      "time": "全课节",
      "detail": "平台着装得体度评分 5 分（D 级），已留存课堂着装截图供核查。"
    },
    {
      "label": "敏感词",
      "value": "0",
      "unit": "次",
      "status": "正常",
      "time": "全课节",
      "events": [],
      "detail": "课堂语言健康，无敏感词。"
    },
    {
      "label": "看手机",
      "value": "2",
      "unit": "次",
      "status": "待核查",
      "events": [
        ["00:11:43", "教师短时查看手机约 6 秒，用途未确认，需结合课堂画面核查。"],
        ["00:12:31", "教师短时查看手机约 11 秒，用途未确认，需结合课堂画面核查。"]
      ],
      "detail": "检出看手机 2 次，用途待核查。"
    },
    {
      "label": "接打电话",
      "value": "0",
      "unit": "次",
      "status": "正常",
      "events": [],
      "detail": "未记录接打电话行为。"
    },
    {
      "label": "吸烟",
      "value": "无",
      "status": "正常",
      "time": "全课节",
      "detail": "未记录吸烟行为。"
    }
  ],
  "sections": [
    {
      "id": "attendance",
      "name": "教师考勤",
      "observation": "2026-12-18 11:20:54 到课，2026-12-18 13:00:55 离开；按时上课、按时离开。",
      "status": "正常"
    },
    {
      "id": "dress",
      "name": "教师着装",
      "observation": "平台着装得体度评分 5 分（D 级），已留存课堂着装截图供核查。",
      "status": "待核查"
    },
    {
      "id": "sensitive",
      "name": "敏感词",
      "observation": "0 次；课堂语言健康，无敏感词。",
      "status": "正常"
    },
    {
      "id": "bodylanguage",
      "name": "肢体语言",
      "observation": "活跃动作时长占比 8.10%，教师授课时手部动作较少，建议适当增加以增强课堂互动与生动性。",
      "status": "单一"
    },
    {
      "id": "posture",
      "name": "教学姿态",
      "observation": "原始报告检出“教师移动”2 段，合计 97 分 06 秒（占全课 97%），课堂投入度较高；未区分站立与就坐，站立与就坐占比无法评估。",
      "status": "无法评估"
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
      "observation": "未检出课堂管理事件，无课堂秩序管理与学习状态提醒。",
      "status": "正常"
    },
    {
      "id": "abnormal",
      "name": "教师异常行为",
      "observation": "检出看手机 2 次，用途待核查；未记录接打电话与吸烟行为。",
      "status": "待核查"
    }
  ],
  // 姿态时序由 attitude.js 基于 posture-data.js 的真实教师移动片段构建（走动 5826.5 秒，站立与就坐均为 0）。
  "posture": [],
  "managementTypes": [
    {
      "name": "考勤",
      "color": "#1d70f2"
    },
    {
      "name": "纪律管理",
      "color": "#8b6cf4"
    },
    {
      "name": "提醒看黑板 / 屏幕",
      "color": "#00cc7e"
    },
    {
      "name": "提醒看书本 / 教材",
      "color": "#e545d2"
    },
    {
      "name": "提醒做笔记",
      "color": "#ff7626"
    }
  ],
  // 课堂管理真实事件：未检出任何考勤提醒、纪律管理或学习状态提醒事件。
  "management": [],
  "managementCounts": [0, 0, 0, 0, 0],
  // 巡堂检测：教师轨迹点全程位于讲台区域，学生区域 0 次、0 分钟。
  "patrol": [
    {
      "label": "讲台区域",
      "percent": 100,
      "time": "讲解与板书",
      "detail": "教师轨迹全程位于讲台区域，主要进行讲解与板书。"
    },
    {
      "label": "学生区域",
      "percent": 0,
      "time": "无巡堂事件",
      "detail": "未检测到教师进入学生区域，巡堂次数 0 次、时长 0 分钟。"
    }
  ]
};
export function formatTime(seconds) {
  const m = Math.floor(seconds / 60), s = Math.floor(seconds % 60);
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
export function formatDuration(seconds) { return `${Math.floor(seconds/60)}分${String(seconds%60).padStart(2,'0')}秒`; }