// 档位与默认计分标记来自飞书《课堂得分》工作表（2026-12-09）。
// 课堂表现及所选档位依据《写作与沟通：工业革命》希沃原始报告、课堂 ASR 与飞书量表如实判档。
// https://cvte.feishu.cn/wiki/TCXXw4XENivMoNkZKYtcxamdnEh?sheet=1gckKc
export const rubricData =
[
  {
    "name": "教学态度",
    "sourceName": "教学态度",
    "indicators": [
      {
        "name": "教师考勤",
        "description": "遵守教学纪律，准时上下课",
        "target": "attendance",
        "defaultScored": true,
        "points": [
          {
            "name": "教师迟到",
            "performance": "2026-12-21 12:12 进入教室，准时上课。",
            "scored": true,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x≤5分钟",
                "score": 10
              },
              {
                "level": "C",
                "condition": "5<x≤10分钟",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x>10 分钟",
                "score": 0
              }
            ],
            "sourceRow": 4
          },
          {
            "name": "教师早退",
            "performance": "2026-12-21 13:52 离开教室，准时下课。",
            "scored": true,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x≤5分钟",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x>5 分钟",
                "score": 0
              }
            ],
            "sourceRow": 5
          },
          {
            "name": "是否本人授课",
            "performance": "本课堂未识别到代课核验结果，不作代课事实判断。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 6,
            "reason": "未配置评分档位"
          }
        ]
      },
      {
        "name": "肢体语言",
        "description": "教师授课肢体语言丰富",
        "target": "body",
        "defaultScored": true,
        "points": [
          {
            "name": "教师肢体丰富度",
            "performance": "教师讲授时配合手势与面向指示；活跃动作占比 13.17%。",
            "scored": true,
            "score": 8,
            "max": 10,
            "matchedGrade": "B",
            "grades": [
              {
                "level": "A",
                "condition": "x>20%",
                "score": 10
              },
              {
                "level": "B",
                "condition": "10%<x≤20%",
                "score": 8
              },
              {
                "level": "C",
                "condition": "5%<x≤10%",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x≤5%",
                "score": 3
              }
            ],
            "sourceRow": 7
          }
        ]
      },
      {
        "name": "教学姿态",
        "description": "站立、就坐、走动",
        "target": "posture",
        "defaultScored": false,
        "points": [
          {
            "name": "教师就坐时长",
            "performance": "原始报告未区分站立与就坐，仅检出“教师移动”5 段合计 92分08秒（占 92%）；就坐占比无法评估。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x≤30%",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x＞30%",
                "score": 0
              }
            ],
            "sourceRow": 8,
            "reason": "该指标暂不纳入默认计分"
          }
        ]
      },
      {
        "name": "巡堂轨迹",
        "description": "巡堂关注学生情况",
        "target": "patrol",
        "defaultScored": false,
        "points": [
          {
            "name": "学生区域巡堂时长",
            "performance": "学生区域巡堂 0 次、0 秒，未检出可核验巡堂轨迹。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x＞5 分钟",
                "score": 10
              },
              {
                "level": "B",
                "condition": "3<x≤5分钟",
                "score": 8
              },
              {
                "level": "C",
                "condition": "2<x≤3分钟",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x≤2分钟",
                "score": 0
              }
            ],
            "sourceRow": 9,
            "reason": "该指标暂不纳入默认计分"
          }
        ]
      },
      {
        "name": "教师着装",
        "description": "遵守教学纪律，着装得体",
        "target": "dress",
        "defaultScored": true,
        "points": [
          {
            "name": "下装类型",
            "performance": "着装规范度 10，教师穿着得体且规范；下装细分类型未识别。",
            "scored": true,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "及膝以上裤子/裙子",
                "score": 10
              },
              {
                "level": "D",
                "condition": "及膝以下裤子/裙子",
                "score": 5
              }
            ],
            "sourceRow": 10
          }
        ]
      },
      {
        "name": "敏感词",
        "description": "遵守教学纪律，文明用语",
        "target": "sensitive",
        "defaultScored": true,
        "points": [
          {
            "name": "敏感词（涉黄/涉政/涉暴）次数",
            "performance": "课堂语言健康，敏感词 0 次。",
            "scored": true,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x≤0次",
                "score": 10
              },
              {
                "level": "B",
                "condition": "0<x≤2次",
                "score": 8
              },
              {
                "level": "C",
                "condition": "2<x≤3次",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x>3 次",
                "score": 0
              }
            ],
            "sourceRow": 11
          }
        ]
      },
      {
        "name": "教师异常行为",
        "description": "遵守教学纪律，文明教学",
        "target": "attendance",
        "defaultScored": true,
        "points": [
          {
            "name": "看手机、接打电话以及吸烟次数",
            "performance": "教师异常行为 0 次；课堂行为正常。",
            "scored": true,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x≤0次",
                "score": 10
              },
              {
                "level": "B",
                "condition": "0<x≤2次",
                "score": 8
              },
              {
                "level": "C",
                "condition": "2<x≤3次",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x>3 次",
                "score": 0
              }
            ],
            "sourceRow": 12
          }
        ]
      },
      {
        "name": "课堂管理",
        "description": "关注学生听课情况",
        "target": "management",
        "defaultScored": true,
        "points": [
          {
            "name": "关注课堂秩序（考勤、纪律管理）次数",
            "performance": "课堂未检出考勤提醒或纪律管理事件，共 0 次。",
            "scored": true,
            "score": 5,
            "max": 10,
            "matchedGrade": "D",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 次",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x≤0 次",
                "score": 5
              }
            ],
            "sourceRow": 13
          },
          {
            "name": "关注学习状态（提醒学生看黑板/屏幕、提醒学生看书/教材、提醒学生做笔记）次数",
            "performance": "课堂未检出学习状态提醒事件，共 0 次。",
            "scored": true,
            "score": 3,
            "max": 10,
            "matchedGrade": "D",
            "grades": [
              {
                "level": "A",
                "condition": "x>5 次",
                "score": 10
              },
              {
                "level": "B",
                "condition": "3<x≤5次",
                "score": 8
              },
              {
                "level": "C",
                "condition": "0<x≤3次",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x≤0次",
                "score": 3
              }
            ],
            "sourceRow": 14
          }
        ]
      }
    ]
  },
  {
    "name": "教学内容",
    "sourceName": "教学内容",
    "indicators": [
      {
        "name": "教学目标",
        "description": "明确具体教学目标",
        "target": "goals",
        "defaultScored": true,
        "points": [
          {
            "name": "教学目标讲述时长",
            "performance": "课堂明确表达 1 条教学目标（金字塔原理核心结构原则及其在学术写作初稿中的应用），讲述 1分51秒；无课程大纲，不计算达成率。",
            "scored": true,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 7
              }
            ],
            "sourceRow": 15
          }
        ]
      },
      {
        "name": "教学重难点",
        "description": "突出教学重难点",
        "target": "challenges",
        "defaultScored": true,
        "points": [
          {
            "name": "教学重难点讲述时长",
            "performance": "依据课程语音转写识别到 2 项教学重点、2 项教学难点；本课堂未识别到重难点讲述时长统计，本观测点不计分。",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 7
              }
            ],
            "sourceRow": 16
          }
        ]
      },
      {
        "name": "理论联系实际",
        "description": "是否有企业案例的引入或者实践操作环节",
        "target": "practice",
        "defaultScored": true,
        "points": [
          {
            "name": "理论联系实际次数",
            "performance": "通过购物清单记忆实验等生活案例与生产案例联系理论，平台识别 5 次（生活案例 2、生产案例 3）。",
            "scored": true,
            "score": 8,
            "max": 10,
            "matchedGrade": "B",
            "grades": [
              {
                "level": "A",
                "condition": "x>5 次",
                "score": 10
              },
              {
                "level": "B",
                "condition": "3<x≤5次",
                "score": 8
              },
              {
                "level": "C",
                "condition": "0<x≤3次",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x≤0次",
                "score": 3
              }
            ],
            "sourceRow": 17
          }
        ]
      },
      {
        "name": "学科特点",
        "description": "注重学科知识的综合运用，能够反映本学科的学术前沿状况",
        "target": "features",
        "defaultScored": true,
        "points": [
          {
            "name": "学科思维：介绍学科特有核心理论和方法论的时长",
            "performance": "介绍金字塔原理、分类—评价式综述法、案例研究法等学科思维 3 次，累计 4分47秒。",
            "scored": true,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8
              }
            ],
            "sourceRow": 18
          },
          {
            "name": "学科历史：介绍学科的发展历程和重要历史事件的时长",
            "performance": "本课堂未识别到学科发展历程与重要历史事件的介绍，时长 0。",
            "scored": true,
            "score": 8,
            "max": 10,
            "matchedGrade": "D",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8
              }
            ],
            "sourceRow": 19
          },
          {
            "name": "跨学科联系：提及其他学科的概念、知识、方法、技能、案例的时长",
            "performance": "联系认知心理学工作记忆容量理论与写作学结构设计原理 1 次，累计 1分55秒。",
            "scored": true,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8
              }
            ],
            "sourceRow": 20
          },
          {
            "name": "学科前沿：分享学科的最新发展研究、发展趋势的时长",
            "performance": "本课堂未识别到学科最新发展研究与发展趋势的分享，时长 0。",
            "scored": true,
            "score": 8,
            "max": 10,
            "matchedGrade": "D",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8
              }
            ],
            "sourceRow": 21
          }
        ]
      },
      {
        "name": "内容深度与广度",
        "description": "教学内容的深度和广度是否适中",
        "target": "depth-breadth",
        "defaultScored": false,
        "points": [
          {
            "name": "教学内容深度",
            "performance": "涵盖概念讲解、范文研读与写作任务实操，识别 23 个实质展开的知识点。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 22,
            "reason": "未配置评分档位"
          },
          {
            "name": "教学内容广度",
            "performance": "覆盖金字塔原理、引言、文献综述、实证研究、讨论结论与摘要写作等知识主题。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 23,
            "reason": "未配置评分档位"
          }
        ]
      },
      {
        "name": "知识性错误",
        "description": "概念、原理阐述准确，无知识性错误",
        "target": "knowledge-errors",
        "defaultScored": true,
        "points": [
          {
            "name": "知识性错误的次数",
            "performance": "本节课未检出可核验的知识性错误。",
            "scored": true,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x≤0次",
                "score": 10
              },
              {
                "level": "B",
                "condition": "0<x≤2次",
                "score": 8
              },
              {
                "level": "C",
                "condition": "2<x≤3次",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x>3 次",
                "score": 0
              }
            ],
            "sourceRow": 24
          }
        ]
      }
    ]
  },
  {
    "name": "教学方法",
    "sourceName": "教学方法",
    "indicators": [
      {
        "name": "教学提问",
        "description": "采用提问启发等方式，鼓励学生参与课堂思考，并为学生留出自主表达和修正的空间",
        "target": "questions",
        "defaultScored": true,
        "points": [
          {
            "name": "使用四何提问模型(4MAT)的类型数",
            "performance": "平台识别四何提问分类 3 类命中（what 4 次、why 1 次、how 3 次、supposing 0 次）。",
            "scored": true,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>2 类",
                "score": 10
              },
              {
                "level": "B",
                "condition": "1<x≤2类",
                "score": 8
              },
              {
                "level": "C",
                "condition": "0<x≤1类",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x≤0类",
                "score": 0
              }
            ],
            "sourceRow": 25
          },
          {
            "name": "使用布鲁姆类型数",
            "performance": "平台识别布鲁姆提问分类 5 类命中（记忆、理解、应用、分析、评价）；语音转写识别 8 处提问、5 条理答。",
            "scored": true,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>2 类",
                "score": 10
              },
              {
                "level": "B",
                "condition": "1<x≤2类",
                "score": 8
              },
              {
                "level": "C",
                "condition": "0<x≤1类",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x≤0类",
                "score": 0
              }
            ],
            "sourceRow": 26
          },
          {
            "name": "平均教师侯答时间",
            "performance": "本课堂未识别到候答时间时序占比，无法评估。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 27,
            "reason": "未配置评分档位"
          },
          {
            "name": "平均学生应答时间",
            "performance": "未检出学生独立发言，无法评估。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 28,
            "reason": "未配置评分档位"
          },
          {
            "name": "教师评价类型",
            "performance": "平台识别教师评价类型 2 类命中：简单肯定 1 次、具体肯定 4 次、鼓励 0 次、否定 0 次。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 29,
            "reason": "未配置评分档位"
          },
          {
            "name": "对学生的表现给予及时的反馈和评价",
            "performance": "平台记录 5 次教师评价（简单肯定 1 次、具体肯定 4 次）；本课堂未识别到评价时长时序，无法评估。",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8
              }
            ],
            "sourceRow": 30
          },
          {
            "name": "学生回答建构水平层级",
            "performance": "未检出学生独立发言，无法评估。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 31,
            "reason": "未配置评分档位"
          }
        ]
      },
      {
        "name": "语言表达",
        "description": "反映教师语言表达情况",
        "target": "language",
        "defaultScored": false,
        "points": [
          {
            "name": "教师授课语速",
            "performance": "语速 280 字/分钟，属偏快区间，建议关键内容后适当停顿。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "适中（120≤x≤150 字/分钟）",
                "score": 10
              },
              {
                "level": "D",
                "condition": "较快或较慢",
                "score": 7
              }
            ],
            "sourceRow": 32,
            "reason": "该指标暂不纳入默认计分"
          },
          {
            "name": "教师授课音量",
            "performance": "音量 64 dB，属适中区间。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "适中（60≤x≤80 dB）",
                "score": 10
              },
              {
                "level": "D",
                "condition": "较大或较小",
                "score": 7
              }
            ],
            "sourceRow": 33,
            "reason": "该指标暂不纳入默认计分"
          },
          {
            "name": "语气词次数",
            "performance": "本课语音转写逐词统计：哈 72 次、对吧 40 次、呢 20 次、嘛 9 次、吧 8 次、那么 6 次，共 155 次。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x≤20次",
                "score": 10
              },
              {
                "level": "B",
                "condition": "20<x≤30次",
                "score": 8
              },
              {
                "level": "C",
                "condition": "30<x≤40次",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x>40次",
                "score": 3
              }
            ],
            "sourceRow": 34,
            "reason": "该指标暂不纳入默认计分"
          },
          {
            "name": "高频词",
            "performance": "来自本课语音转写统计：文章 121 次、板块 37 次、研究 36 次、讨论 30 次、观点 29 次、摘要 23 次、文献 23 次、写作 20 次、逻辑 18 次、工业体系 17 次。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 35,
            "reason": "未配置评分档位"
          },
          {
            "name": "常用口头禅次数",
            "performance": "原始报告平台统计口头禅总量 672 次：这个 232 次、然后 96 次、什么 68 次、那个 64 次、所以 60 次、对吧 39 次、可以 35 次、这样 29 次、其实 26 次、没有 23 次。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x≤20次",
                "score": 10
              },
              {
                "level": "B",
                "condition": "20<x≤30次",
                "score": 8
              },
              {
                "level": "C",
                "condition": "30<x≤40次",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x>40次",
                "score": 3
              }
            ],
            "sourceRow": 36,
            "reason": "该指标暂不纳入默认计分"
          }
        ]
      },
      {
        "name": "课堂板书",
        "description": "教学过程适当结合板书",
        "target": "board",
        "defaultScored": true,
        "points": [
          {
            "name": "黑板板书的时长",
            "performance": "47 段板书，共 9分17秒，围绕金字塔原理与学术写作初稿板块展开。",
            "scored": true,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8
              }
            ],
            "sourceRow": 37
          }
        ]
      },
      {
        "name": "师生互动",
        "description": "根据师生的互动情况判断课堂类型",
        "target": "interaction",
        "defaultScored": true,
        "points": [
          {
            "name": "课堂互动类型（RT-CH模型）",
            "performance": "平台识别为混合型，Rt ≈ 0.68、Ch ≈ 0.24；本课堂未识别到逐时曲线。",
            "scored": true,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "对话型/混合型",
                "score": 10
              },
              {
                "level": "D",
                "condition": "讲授型/练习型",
                "score": 7
              }
            ],
            "sourceRow": 38
          }
        ]
      },
      {
        "name": "引导课后学习",
        "description": "激发学生课后主动学习",
        "target": "homework",
        "defaultScored": true,
        "points": [
          {
            "name": "提出问题或布置任务的时长",
            "performance": "语音转写识别 8 处提问，布置 1 项课后任务（填写五板块写作框架）。",
            "scored": true,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8
              }
            ],
            "sourceRow": 39
          },
          {
            "name": "推荐课外资源的时长",
            "performance": "推荐 2 项学术资源（郭建顺、陆丰的期刊论文）。",
            "scored": true,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8
              }
            ],
            "sourceRow": 40
          }
        ]
      },
      {
        "name": "多媒体运用",
        "description": "教师运用多媒体辅助教学",
        "defaultScored": false,
        "points": [
          {
            "name": "播放视频时间占比",
            "performance": "不适用（本课无视频播放时长原始数据）。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x≤30%",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x>30%",
                "score": 5
              }
            ],
            "sourceRow": 41,
            "reason": "该指标暂不纳入默认计分"
          },
          {
            "name": "课件与讲授重合度",
            "performance": "本课堂未识别到课件与讲授重合度数据，无法评估。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x≤25%",
                "score": 10
              },
              {
                "level": "B",
                "condition": "25%<x≤50%",
                "score": 8
              },
              {
                "level": "C",
                "condition": "50%<x≤75%",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x>75%",
                "score": 3
              }
            ],
            "sourceRow": 42,
            "reason": "该指标暂不纳入默认计分"
          }
        ]
      },
      {
        "name": "教学方法",
        "description": "实现教学目标而采用的方式和手段",
        "target": "teaching-methods",
        "defaultScored": false,
        "points": [
          {
            "name": "运用教学方法的种类",
            "performance": "识别启发式教学、案例教学、情境教学、讨论式教学、任务驱动教学 5 类有独立目的的教学活动。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>2 类",
                "score": 10
              },
              {
                "level": "B",
                "condition": "1<x≤2类",
                "score": 8
              },
              {
                "level": "C",
                "condition": "0<x≤1类",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x≤0类",
                "score": 0
              }
            ],
            "sourceRow": 43,
            "reason": "该指标暂不纳入默认计分"
          }
        ]
      },
      {
        "name": "教学行为",
        "description": "教学行为",
        "target": "behavior",
        "defaultScored": false,
        "points": [
          {
            "name": "教师行为和学生行为的时间分布",
            "performance": "时序呈现教师讲解、提问、板书行为；平台识别 76:03–85:45 为小组讨论环节，未检出学生独立发言。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 44,
            "reason": "未配置评分档位"
          }
        ]
      }
    ]
  },
  {
    "name": "教学素养",
    "sourceName": "教学素养",
    "indicators": [
      {
        "name": "教学素养",
        "description": "围绕能力目标开展教学，注重培养学生分析、解决问题的能力",
        "target": "critical",
        "defaultScored": true,
        "points": [
          {
            "name": "审辩思维：提出开放性问题或观点，鼓励学生进行不同观点的分析或回答的时长",
            "performance": "平台识别审辩思维 5分11秒、3 处证据；通过对比日常/学术逻辑、罗列式/分类评述式综述与单一/多学科解释框架持续激发审辩思维。",
            "scored": true,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8
              }
            ],
            "sourceRow": 45
          },
          {
            "name": "表达能力：提供机会让学生进行口头表达、书面表达的时长",
            "performance": "平台记录表达能力 1分10秒、3 项；课前模板填写、小组汇报与即时互评落实口头表达训练。",
            "scored": true,
            "score": 8,
            "max": 10,
            "matchedGrade": "B",
            "grades": [
              {
                "level": "A",
                "condition": "x>3 分钟",
                "score": 10
              },
              {
                "level": "B",
                "condition": "0<x≤3分钟",
                "score": 8
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 7
              }
            ],
            "sourceRow": 46
          },
          {
            "name": "合作能力：设计小组活动和合作任务，让学生共同解决和汇报的时长",
            "performance": "平台记录合作能力 56秒、3 项；小组海报互评、同伴反馈与小组共读修改落实合作任务。",
            "scored": true,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8
              }
            ],
            "sourceRow": 47
          },
          {
            "name": "课程思政：思政元素讲授的时长",
            "performance": "平台识别课程思政 4分35秒、4 个案例；自然融入工业体系、国企改制与比亚迪案例等教学内容。",
            "scored": true,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>3 分钟",
                "score": 10
              },
              {
                "level": "B",
                "condition": "0<x≤3分钟",
                "score": 8
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 7
              }
            ],
            "sourceRow": 48
          },
          {
            "name": "思政元素与专业知识的融合性",
            "performance": "思政元素与工业史、企业发展史等专业知识自然衔接，覆盖文化素养、家国情怀、法治意识与职业修养 4 个元素；本课堂未识别到融合星级，无法评估。",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "五星",
                "score": 10
              },
              {
                "level": "B",
                "condition": "四星",
                "score": 8
              },
              {
                "level": "C",
                "condition": "三星",
                "score": 5
              },
              {
                "level": "D",
                "condition": "二星",
                "score": 3
              }
            ],
            "sourceRow": 49
          },
          {
            "name": "思政元素融合的适切性",
            "performance": "本课堂未识别到思政元素融合的适切性星级，无法评估。",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "五星",
                "score": 10
              },
              {
                "level": "B",
                "condition": "四星",
                "score": 8
              },
              {
                "level": "C",
                "condition": "三星",
                "score": 5
              },
              {
                "level": "D",
                "condition": "二星",
                "score": 3
              }
            ],
            "sourceRow": 50
          },
          {
            "name": "课程思政教学的情景性",
            "performance": "本课堂未识别到课程思政教学的情景性星级，无法评估。",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "五星",
                "score": 10
              },
              {
                "level": "B",
                "condition": "四星",
                "score": 8
              },
              {
                "level": "C",
                "condition": "三星",
                "score": 5
              },
              {
                "level": "D",
                "condition": "二星",
                "score": 3
              }
            ],
            "sourceRow": 51
          }
        ]
      },
      {
        "name": "高阶性、创新性与挑战度",
        "description": "具备高阶性、创新性、挑战度的“金课”特征",
        "target": "advanced",
        "defaultScored": false,
        "points": [
          {
            "name": "高阶性：引导学⽣综合运用知识解决复杂问题的内容时长",
            "performance": "语音转写核验高阶性 4 处，课堂以摘要优劣比较、要素详略取舍与追问五要点逻辑关系引导综合运用知识。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8
              }
            ],
            "sourceRow": 52,
            "reason": "该指标暂不纳入默认计分"
          },
          {
            "name": "创新性：体现前沿性和时代性的内容时长",
            "performance": "语音转写核验创新性 2 处，以比亚迪等真实车企案例展开工业体系解释，并让学生辨析 AI 生成文本缺陷。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8
              }
            ],
            "sourceRow": 53,
            "reason": "该指标暂不纳入默认计分"
          },
          {
            "name": "挑战度：需要学生投入一定思考才能完成的问题或任务时长",
            "performance": "语音转写核验挑战度 3 处，围绕小组诊断演讲稿、初稿五板块海报互问反馈与重写文献综述展开。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8
              }
            ],
            "sourceRow": 54,
            "reason": "该指标暂不纳入默认计分"
          }
        ]
      }
    ]
  },
  {
    "name": "教学效果",
    "sourceName": "课堂效果",
    "indicators": [
      {
        "name": "学习参与度",
        "description": "学习参与度",
        "target": "participation",
        "defaultScored": true,
        "points": [
          {
            "name": "整体参与度",
            "performance": "无法评估（本报告不展示学生参与度、出勤与学习行为指标）",
            "scored": false,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>60%",
                "score": 10
              },
              {
                "level": "B",
                "condition": "30%<x≤60%",
                "score": 8
              },
              {
                "level": "D",
                "condition": "x≤30%",
                "score": 5
              }
            ],
            "sourceRow": 55
          }
        ]
      },
      {
        "name": "学情监测",
        "description": "教师关注学生课堂参与度和专注度",
        "target": "monitoring",
        "defaultScored": true,
        "points": [
          {
            "name": "学生出勤率",
            "performance": "无法评估（本报告不展示学生参与度、出勤与学习行为指标）",
            "scored": false,
            "score": 5,
            "max": 10,
            "matchedGrade": "C",
            "grades": [
              {
                "level": "A",
                "condition": "x>85%",
                "score": 10
              },
              {
                "level": "B",
                "condition": "75%<x≤85%",
                "score": 8
              },
              {
                "level": "C",
                "condition": "65%<x≤75%",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x≤65%",
                "score": 0
              }
            ],
            "sourceRow": 56
          },
          {
            "name": "学生迟到率",
            "performance": "无法评估（本报告不展示学生参与度、出勤与学习行为指标）",
            "scored": false,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x≤5%",
                "score": 10
              },
              {
                "level": "B",
                "condition": "5%<x≤10%",
                "score": 8
              },
              {
                "level": "C",
                "condition": "10%<x≤20%",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x>20%",
                "score": 0
              }
            ],
            "sourceRow": 57
          },
          {
            "name": "学生早退率",
            "performance": "无法评估（本报告不展示学生参与度、出勤与学习行为指标）",
            "scored": false,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x≤5%",
                "score": 10
              },
              {
                "level": "B",
                "condition": "5%<x≤10%",
                "score": 8
              },
              {
                "level": "C",
                "condition": "10%<x≤20%",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x>20%",
                "score": 0
              }
            ],
            "sourceRow": 58
          },
          {
            "name": "学生前排就坐率",
            "performance": "无法评估（本报告不展示学生参与度、出勤与学习行为指标）",
            "scored": false,
            "score": 5,
            "max": 10,
            "matchedGrade": "D",
            "grades": [
              {
                "level": "A",
                "condition": "x>60%",
                "score": 10
              },
              {
                "level": "B",
                "condition": "30%<x≤60%",
                "score": 8
              },
              {
                "level": "D",
                "condition": "x≤30%",
                "score": 5
              }
            ],
            "sourceRow": 59
          },
          {
            "name": "学生抬头率",
            "performance": "无法评估（本报告不展示学生参与度、出勤与学习行为指标）",
            "scored": false,
            "score": 10,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>60%",
                "score": 10
              },
              {
                "level": "B",
                "condition": "30%<x≤60%",
                "score": 8
              },
              {
                "level": "D",
                "condition": "x≤30%",
                "score": 5
              }
            ],
            "sourceRow": 60
          }
        ]
      },
      {
        "name": "学习金字塔",
        "description": "学习金字塔",
        "target": "pyramid",
        "defaultScored": false,
        "points": [
          {
            "name": "运用听讲、阅读、视听、演示、讨论、实验、教给他人的类型数",
            "performance": "无法评估（本报告不展示学生参与度、出勤与学习行为指标）",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>2类",
                "score": 10
              },
              {
                "level": "B",
                "condition": "1<x≤2类",
                "score": 8
              },
              {
                "level": "C",
                "condition": "0<x≤1类",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x≤0 类",
                "score": 0
              }
            ],
            "sourceRow": 61,
            "reason": "该指标暂不纳入默认计分"
          }
        ]
      },
      {
        "name": "学生异常行为",
        "description": "学生异常行为",
        "target": "anomalies",
        "defaultScored": true,
        "points": [
          {
            "name": "看手机、睡觉、交头接耳、吃东西、随便走动、吸烟的次数",
            "performance": "无法评估（本报告不展示学生参与度、出勤与学习行为指标）",
            "scored": false,
            "score": 5,
            "max": 10,
            "matchedGrade": "C",
            "grades": [
              {
                "level": "A",
                "condition": "x≤0次",
                "score": 10
              },
              {
                "level": "B",
                "condition": "0<x≤10次",
                "score": 8
              },
              {
                "level": "C",
                "condition": "10<x≤20次",
                "score": 5
              },
              {
                "level": "D",
                "condition": "x>20 次",
                "score": 0
              }
            ],
            "sourceRow": 62
          }
        ]
      },
      {
        "name": "学生行为",
        "description": "学生行为",
        "target": "actions",
        "defaultScored": false,
        "points": [
          {
            "name": "学生举手、站立、回头、书写行为的次数",
            "performance": "无法评估（本报告不展示学生参与度、出勤与学习行为指标）",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 63,
            "reason": "未配置评分档位"
          }
        ]
      },
      {
        "name": "学生表情",
        "description": "学生表情",
        "target": "expressions",
        "defaultScored": false,
        "points": [
          {
            "name": "学生积极、消极、平淡表情",
            "performance": "无法评估（本报告不展示学生参与度、出勤与学习行为指标）",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 64,
            "reason": "未配置评分档位"
          }
        ]
      }
    ]
  }
];