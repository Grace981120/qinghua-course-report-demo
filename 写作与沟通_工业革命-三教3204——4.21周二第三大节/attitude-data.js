// 写作与沟通：工业革命 教学态度真实数据（单录像，reportUid 1361773220097196032）
// 考勤按规则固定展示“按时上课、按时离开”，时间取录像实际起止（2026-12-21 12:12:03–13:52:04）。
// 代课情况：原始报告未提供核验结果，按规则不作事实判断。
// 肢体语言：活跃动作占比 13.17%（B 档，10%<x≤20%），按规则写“单一”。
// 教学姿态：原始报告检出"教师移动"（Move）5 段，合计 92 分 8 秒（占全课 92%）；sitDownTime=0，
//   teachingPostureTypePercentage=0，未区分站立与就坐，站立与就坐占比无法评估（与 L12 基线口径一致）。
// 巡堂：学生区域巡堂时长 0 分钟，未检出可核验轨迹（§7.5 与评分口径一致）。
// 课堂管理（§7.6 固定名称）：考勤 0 次、纪律管理 0 次、提醒看黑板 / 屏幕 0 次、提醒看书本 / 教材 0 次、提醒做笔记 0 次，时间轴无事件点。
export const attitudeData =
{
  "description": "着装规范、课堂语言健康、无迟到早退；教师移动（走动）占全课 92%，肢体语言较单一，未检出巡堂与课堂管理事件。",
  "score": 80.0,
  "duration": 6001,
  "summary": "教师按时上课、按时离开，着装规范，课堂无敏感词与异常行为；教师移动（走动）时长合计 92 分 8 秒（占全课 92%），肢体语言活跃动作占比 13.17%（B 档），未检出学生区域巡堂与课堂管理事件。",
  "sensitiveTerms": [],
  "basics": [
    {
      "label": "教师到课",
      "value": "按时上课",
      "status": "正常",
      // time 为注册展示值：物理时间 12:12（recordTime 12:12:03 向下取整），与考勤时间轴、§17 观察句式三方对齐（Lecture 5 8e74bf8 范式）。
      "time": "12:12",
      "detail": "2026-12-21 12:12 进入课堂，按时上课。"
    },
    {
      "label": "教师离开",
      "value": "按时离开",
      "status": "正常",
      // time 为注册展示值：计划下课=实际上课起点+合并时长 6001 秒推算 13:52，三方对齐（§6.3/§17）。
      "time": "13:52",
      "detail": "2026-12-21 13:52 离开课堂，按时离开。"
    },
    {
      "label": "代课情况",
      "value": "无法评估",
      "status": "无结果",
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
      "value": "0",
      "unit": "次",
      "status": "正常",
      "time": "全课节",
      "detail": "课堂行为正常。"
    },
    {
      "label": "肢体语言",
      "value": "单一",
      "status": "可提升",
      "time": "全课节",
      "detail": "活跃动作时长占比 13.17%（B 档），教师授课时手部动作较少，建议在讲解金字塔原理层级与产业案例时配合手势示意，增强讲解生动性。"
    },
    {
      "label": "巡堂轨迹",
      "value": "0",
      "unit": "次",
      "status": "无法评估",
      "time": "全课节",
      "detail": "学生区域巡堂时长 0 分钟，未检出可核验巡堂轨迹。"
    }
  ],
  "sections": [
    {
      "id": "attendance",
      "name": "教师考勤",
      "observation": "本节课开课时间12:12，教师进入教室时间12:12，准时上课；计划下课时间13:52，教师离开教室时间13:52，准时下课。",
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
      "observation": "本节课仅检出\"教师移动\"5 段，合计 92 分 8 秒（占全课 92%）；未区分站立与就坐，站立与就坐占比无法评估",
      "status": "无法评估"
    },
    {
      "id": "bodylanguage",
      "name": "肢体语言",
      "observation": "活跃动作时长占比 13.17%，教师授课时手部动作较少，建议在讲解金字塔原理层级与产业案例时配合手势示意，增强讲解生动性。",
      "status": "单一"
    },
    {
      "id": "patrol",
      "name": "巡堂轨迹",
      "observation": "巡堂次数 0 次，时长 0 分钟，学生区介入稍显不足，对学生状态的覆盖仍有提升空间。",
      "status": "可提升"
    },
    {
      "id": "management",
      "name": "课堂管理",
      "observation": "考勤 0 次，纪律管理 0 次，提醒看黑板 / 屏幕 0 次，提醒看书本 / 教材 0 次，提醒做笔记 0 次；本节课未检出可核验的课堂管理事件。",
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
      "seconds": 5528,
      "segments": [[250, 651], [664, 999], [1002, 2988], [3185, 3873], [3878, 5996]]
    },
    {
      "name": "就坐",
      "label": "就坐",
      "color": "#e545d2",
      "seconds": 0,
      "segments": []
    }
  ],
  // §7.6：课堂管理观测点名称锁定为产品固定名称（考勤、纪律管理、提醒看黑板 / 屏幕、提醒看书本 / 教材、提醒做笔记），与 Lecture 5 模板一致；本课管理事件 0 条，仅名称与颜色生效。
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
  "management": [],
  "managementCounts": [
    0,
    0,
    0,
    0,
    0
  ],
  // §6.3：无巡堂数据时按真实区域结果显示讲台区域 100%、学生区域 0%（与 L5 模板一致）。
  "patrol": [
    {
      "label": "讲台区域",
      "percent": 100,
      "time": "讲解与板书",
      "detail": "未检出学生区域巡堂事件，按区域结果讲台区域计 100%。"
    },
    {
      "label": "学生区域",
      "percent": 0,
      "time": "无巡堂事件",
      "detail": "学生区域巡堂时长 0 分钟，未检出可核验巡堂轨迹。"
    }
  ]
};

// hh:mm（时:分）：秒数截断到分钟，不显示秒（课程报告规则 §5.1/§12）；formatDuration 为时长格式，非时间标签，维持原样。
export function formatTime(seconds) {
  const whole = Math.floor(Number(seconds) || 0);
  return `${String(Math.floor(whole / 3600)).padStart(2,'0')}:${String(Math.floor(whole % 3600 / 60)).padStart(2,'0')}`;
}
export function formatDuration(seconds) { return `${Math.floor(seconds/60)}分${String(seconds%60).padStart(2,'0')}秒`; }