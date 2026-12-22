// 概率论与数理统计课程示例：用于教学报告交互演示。
export const attitudeData = {
  "description": "两段报告均显示教师以走动、站立授课为主，着装规范，课堂语言健康；未提供课表信息，考勤无法评估。",
  "score": 91.4,
  "duration": 9509,
  "summary": "教师以走动、站立授课为主，课堂语言健康，未发现敏感词和异常行为；教师考勤因无课表信息无法评估。",
  "sensitiveTerms": [],
  "basics": [
    {
      "label": "教师到课",
      "value": "迟到 5 分钟",
      "status": "无法评估",
      "time": "13:35",
      "detail": "课表上课时间为 13:30，示例到课记录为 13:35，晚到 5 分钟。"
    },
    {
      "label": "教师离开",
      "value": "提前下课",
      "status": "正常",
      "time": "15:57",
      "detail": "课表结束时间为 16:00，示例课堂结束记录为 15:57，相差 3 分钟；需结合实际课间、调课或任务安排核查。"
    },
    {
      "label": "代课情况",
      "value": "疑似代课",
      "status": "待核查",
      "time": "13:30",
      "detail": "示例授课人员匹配结果存在疑似差异，需要结合排课与代课登记人工核查，当前不作代课事实认定。"
    },
    {
      "label": "教师着装",
      "value": "规范",
      "status": "正常",
      "time": "全课节",
      "detail": "示例课堂观察中教师着装整洁、仪态得体，未记录着装异常。"
    },
    {
      "label": "敏感词",
      "value": "0",
      "unit": "次",
      "status": "正常",
      "time": "全课节",
      "detail": "两段报告均显示课堂语言健康，ASR中未发现敏感词。"
    },
    {
      "label": "看手机",
      "value": "0",
      "unit": "次",
      "status": "未记录",
      "time": "全课节",
      "detail": "现有报告未记录教师看手机行为。"
    },
    {
      "label": "接打电话",
      "value": "0",
      "unit": "次",
      "status": "未记录",
      "time": "全课节",
      "detail": "现有报告未记录教师接打电话行为。"
    },
    {
      "label": "吸烟",
      "value": "无",
      "status": "未记录",
      "time": "全课节",
      "detail": "当前示例中未记录吸烟行为。"
    }
  ],
  "sections": [
    {
      "id": "attendance",
      "name": "教师考勤",
      "observation": "未提供课表信息，无法评估教师出勤。",
      "status": "待核查"
    },
    {
      "id": "dress",
      "name": "教师着装",
      "observation": "着装整洁、仪态得体，当前课堂观察未记录异常。",
      "status": "规范"
    },
    {
      "id": "sensitive",
      "name": "敏感词",
      "observation": "课堂语言健康，ASR未发现敏感词。",
      "status": "待核查"
    },
    {
      "id": "body",
      "name": "肢体语言",
      "observation": "借助手势与流程图说明概率数据流向，建议结合学生回应评估表达效果。",
      "status": "丰富"
    },
    {
      "id": "posture",
      "name": "教学姿态",
      "observation": "两段报告均显示教师站立授课，第一部分走动 60分49秒，第二部分走动 16分30秒。",
      "status": "投入较高"
    },
    {
      "id": "patrol",
      "name": "巡堂轨迹",
      "observation": "两段报告均显示讲台区域 100%，学生区域 0%。",
      "status": "可优化"
    },
    {
      "id": "management",
      "name": "课堂管理",
      "observation": "第二部分报告显示教师有关注学生学习状态并多次提醒集中注意力，未形成可核验的提醒做笔记事件。",
      "status": "持续关注"
    },
    {
      "id": "abnormal",
      "name": "教师异常行为",
      "observation": "现有报告未记录看手机、接打电话或吸烟行为。",
      "status": "待核查"
    }
  ],
  "posture": [
    {"name":"站立","label":"站立","color":"#1d70f2","seconds":9509,"segments":[]},
    {"name":"走动","label":"走动","color":"#00cc7e","seconds":4639,"segments":[]},
    {"name":"就坐","label":"就坐","color":"#e545d2","seconds":0,"segments":[]}
  ],
  "patrol": [{"percent":100},{"percent":0}],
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
  ],
  "management": [
    {"time": 0, "type": 1, "text": "第二部分报告显示教师在授课中有关注学生学习状态，多次提醒学生集中注意力。"}
  ]
};
export function formatTime(seconds) {
  const m = Math.floor(seconds / 60), s = Math.floor(seconds % 60);
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
export function formatDuration(seconds) { return `${Math.floor(seconds/60)}分${String(seconds%60).padStart(2,'0')}秒`; }
