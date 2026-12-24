import {courseData} from './course-data.js';
import {methodTime,methodDuration,rowDuration} from './method-data.js?v=diagnosis-20260911';
export {methodTime as effectTime,methodDuration as effectDuration,rowDuration};
export const effectColors=['#1D70F2','#00CC7E','#E545D2','#FF7626','#FFB743','#19ABEA','#8066F5'];
// 概率论与数理统计课程示例：用于教学报告交互演示。
export const effectData = {
  "score": 93.8,
  "duration": 9000,
  "description": "课堂参与较积极，学生出勤率偏低，学习以听讲、阅读为主。",
  "summary": "课堂参与较积极，学生出勤率与主动学习占比仍有提升空间。",
  "sections": [
    {
      "id": "participation",
      "name": "学习参与度",
      "observation": "整体参与度 90%，结合医疗案例观察参与变化",
      "status": "优秀",
      "summary": "本课整体参与度示例为 90%。可对照影像筛查、病历摘要和知识检索环节观察变化，并在连续讲授后安排简短的证据核验任务。"
    },
    {
      "id": "monitoring",
      "name": "学情监测",
      "observation": "实到 33 人，学生出勤率 66%，平均抬头率 82%",
      "status": "综合观察",
      "summary": "Lecture 5 概率分布函数班应到 50 人、实到 33 人，学生出勤率为 66%，平均抬头率示例为 82%。低头可能对应阅读病历、计算指标或记录，需结合任务情境理解。"
    },
    {
      "id": "pyramid",
      "name": "学习金字塔",
      "observation": "被动学习约 67%，主动学习约 33%",
      "status": "可深化",
      "summary": "听讲和阅读主要用于理解分布函数、随机变量函数和随机向量的学习内容；讨论和同伴讲解用于评议求解方法的适用性。建议增加学生独立核验与方案修订的机会。"
    },
    {
      "id": "anomalies",
      "name": "学生异常行为",
      "observation": "看手机 5 次、交头接耳 1 次、吃东西 2 次、随意走动 6 次",
      "status": "关注线索",
      "summary": "在概率模型案例讨论中，查阅资料、同伴核验和分组交流可能伴随手机使用、交谈或走动。建议核对任务安排与具体片段后，再判断是否需要提醒。"
    },
    {
      "id": "actions",
      "name": "学生动作",
      "observation": "回头 24 次、举手 10 次、书写 14 次、站立 5 次",
      "status": "行为分析",
      "summary": "举手、书写和站立可结合指标练习、概率问题讨论与小组汇报理解。建议记录学生的实际解释内容，避免仅以动作次数判断知识掌握。"
    },
    {
      "id": "expressions",
      "name": "学生表情",
      "observation": "积极 31%、平淡 31%、消极 38%",
      "status": "结合情境",
      "summary": "表情分布仅作为课堂可见表现的示例。医疗概念学习中的沉思或困惑需结合提问、核验记录与任务结果理解，不单独据此评价学习成效。"
    }
  ],
  "gauges": [
    {
      "name": "整体参与度",
      "value": 90,
      "asset": "participation-imgEllipse1166",
      "x": 0.12,
      "y": 0,
      "w": 116.352,
      "h": 60.0001,
      "detail": "整体参与度采用设计稿的汇总示例。右侧曲线用于演示各时段变化，属于独立的曲线样例，不由该曲线计算 90%。"
    },
    {
      "name": "学生出勤率",
      "value": 66,
      "asset": "monitoring-imgEllipse1166",
      "x": 0.12,
      "y": 0,
      "w": 75.528,
      "h": 60,
      "detail": "Lecture 5 概率分布函数班应到 50 人、实到 33 人，学生出勤率为 33 ÷ 50 = 66%。与课程实录和报告总览使用同一份课程名单口径。"
    },
    {
      "name": "学生迟到率",
      "value": 2,
      "asset": "monitoring-imgEllipse1167",
      "x": 0,
      "y": 55.2,
      "w": 18.036,
      "h": 4.8,
      "detail": "学生迟到率为设计稿示例占比，未提供个人名单和到课明细。"
    },
    {
      "name": "学生早退率",
      "value": 3,
      "asset": "monitoring-imgEllipse1168",
      "x": 0,
      "y": 54.54,
      "w": 18.048,
      "h": 5.46,
      "detail": "学生早退率为设计稿示例占比，需结合课程实际结束时间和课堂安排理解。"
    },
    {
      "name": "前排就坐率",
      "value": 20,
      "asset": "monitoring-imgEllipse1169",
      "x": 0.12,
      "y": 23.772,
      "w": 25.692,
      "h": 36.228,
      "detail": "前排就坐率为 20%。可结合教室布局、座位分布与课堂互动，观察是否需要拓展互动覆盖。"
    },
    {
      "name": "平均抬头率",
      "value": 82,
      "asset": "monitoring-imgEllipse1170",
      "x": 0.12,
      "y": 0,
      "w": 111.612,
      "h": 60,
      "detail": "平均抬头率采用原稿 82% 汇总示例，下方曲线为独立的波动样例。低头可能对应阅读、记录等活动，应结合教学情境理解。"
    }
  ],
  "learning": [
    {
      "name": "听讲",
      "value": 40,
      "color": "#1D70F2",
      "segments": [
        [
          0,
          2907
        ],
        [
          5274,
          5823
        ],
        [
          6777,
          6876
        ],
        [
          7380,
          7470
        ],
        [
          8595,
          9000
        ]
      ],
      "detail": "听取 MYCIN 规则推理、医疗数据流程与模型验证的讲解。"
    },
    {
      "name": "阅读",
      "value": 16,
      "color": "#00CC7E",
      "segments": [
        [
          5823,
          6084
        ]
      ],
      "detail": "阅读脱敏教学病历、影像案例说明与知识库检索材料。"
    },
    {
      "name": "视听",
      "value": 10,
      "color": "#E545D2",
      "segments": [
        [
          1755,
          1890
        ],
        [
          3123,
          3141
        ],
        [
          5526,
          5679
        ],
        [
          6606,
          6705
        ],
        [
          8280,
          8370
        ]
      ],
      "detail": "观看病历摘要和带引用知识检索的课堂演示。"
    },
    {
      "name": "演示",
      "value": 0,
      "color": "#FF7626",
      "segments": [],
      "detail": "本节示例未单独记录学生演示片段。"
    },
    {
      "name": "讨论",
      "value": 30,
      "color": "#FFB743",
      "segments": [
        [
          5400,
          5940
        ],
        [
          6687,
          6732
        ]
      ],
      "detail": "围绕误报漏报、模型依据与患者隐私交换观点。"
    },
    {
      "name": "实践",
      "value": 0,
      "color": "#19ABEA",
      "segments": [],
      "detail": "本节示例未单独记录完整的独立实践环节，建议后续补充。"
    },
    {
      "name": "教给他人",
      "value": 3,
      "color": "#8066F5",
      "segments": [
        [
          5823,
          8757
        ]
      ],
      "detail": "向同伴解释敏感度、特异度或来源核验步骤。"
    }
  ],
  "anomalies": [
    {
      "name": "看手机",
      "value": 5,
      "detail": "手机使用可能对应查询医疗术语、阅读任务材料或无关活动；需结合当前是否允许设备检索核对。"
    },
    {
      "name": "睡觉",
      "value": 0,
      "detail": "本示例未记录睡觉线索。"
    },
    {
      "name": "交头接耳",
      "value": 1,
      "detail": "Lecture 5 概率分布函数方案讨论包含同伴交流，需区分任务中的证据核验与影响学习的交谈。"
    },
    {
      "name": "吃东西",
      "value": 2,
      "detail": "可结合具体情况适当提醒，保持课堂学习秩序。"
    },
    {
      "name": "随意走动",
      "value": 6,
      "detail": "学生走动可能与医工角色分组、展示流程图或交流核验结果有关，需核对活动安排。"
    },
    {
      "name": "吸烟",
      "value": 0,
      "detail": "本示例未记录吸烟线索。"
    }
  ],
  "actions": [
    {
      "name": "回头",
      "value": 24,
      "detail": "回看同伴或屏幕的记录需结合小组讨论位置与课堂任务理解。"
    },
    {
      "name": "举手",
      "value": 10,
      "detail": "举手记录可结合学生对求解方法的适用性、病例信息和隐私边界的提问查看。"
    },
    {
      "name": "书写",
      "value": 14,
      "detail": "书写记录包括评价指标计算、病例核验清单和方案流程图。"
    },
    {
      "name": "站立",
      "value": 5,
      "detail": "站立记录可结合小组汇报、回应提问或分组移动理解。"
    }
  ],
  "expressions": [
    {
      "name": "积极",
      "value": 31
    },
    {
      "name": "平淡",
      "value": 31
    },
    {
      "name": "消极",
      "value": 38
    }
  ],
  "charts": {
    "participation": {
      "title": "学习参与度变化",
      "unit": "%",
      "max": 60,
      "labels": [
        "参与度"
      ]
    },
    "monitoring": {
      "title": "抬头率",
      "unit": "%",
      "max": 60,
      "labels": [
        "抬头率"
      ]
    },
    "actions": {
      "title": "学生实时动作",
      "unit": "人",
      "max": 40,
      "labels": [
        "回头",
        "举手",
        "书写",
        "站立"
      ]
    },
    "expressions": {
      "title": "学生实时表情",
      "unit": "人",
      "max": 40,
      "labels": [
        "积极",
        "平淡",
        "消极"
      ]
    }
  }
};
effectData.attendance = courseData.attendance;
