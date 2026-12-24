// 评分档位与默认计分标记来自飞书《课堂得分》工作表（2026-12-09）。
// 课堂表现与判档依据《Lecture 5 概率分布函数》原始报告数据与课堂 ASR。
// https://cvte.feishu.cn/wiki/TCXXw4XENivMoNkZKYtcxamdnEh?sheet=1gckKc
export const rubricData = [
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
            "performance": "第一部分 2026-12-15 10:24 开始，按时上课。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x≤5分钟",
                "score": 10.0
              },
              {
                "level": "C",
                "condition": "5<x≤10分钟",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>10 分钟",
                "score": 0.0
              }
            ],
            "sourceRow": 4
          },
          {
            "name": "教师早退",
            "performance": "第二部分 2026-12-17 11:47 结束，按时离开。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x≤5分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x>5 分钟",
                "score": 0.0
              }
            ],
            "sourceRow": 5
          },
          {
            "name": "是否本人授课",
            "performance": "未检测到代课情况。",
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
            "performance": "课堂使用丰富的手势动作，增强表达效果，课堂充满活力。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>20%",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "10%<x≤20%",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "5%<x≤10%",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x≤5%",
                "score": 3.0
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
            "performance": "教师就坐时长占比 0%，走动及站立时长占比 100%。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x≤30%",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x＞30%",
                "score": 0.0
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
            "performance": "教师轨迹全程位于讲台区域，学生区域巡堂 0 次、时长 0 分钟。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x＞5 分钟",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "3<x≤5分钟",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "2<x≤3分钟",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x≤2分钟",
                "score": 0.0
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
            "performance": "教师穿着得体且规范，符合授课场景。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "及膝以上裤子/裙子",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "及膝以下裤子/裙子",
                "score": 5.0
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
            "performance": "课堂语言健康，无敏感词。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x≤0次",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "0<x≤2次",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "2<x≤3次",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>3 次",
                "score": 0.0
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
            "performance": "未记录看手机、接打电话或吸烟行为，课堂行为正常。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x≤0次",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "0<x≤2次",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "2<x≤3次",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>3 次",
                "score": 0.0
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
            "performance": "本节课未识别到课堂秩序管理事件。",
            "scored": true,
            "score": 5.0,
            "max": 10,
            "matchedGrade": "D",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 次",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0 次",
                "score": 5.0
              }
            ],
            "sourceRow": 13
          },
          {
            "name": "关注学习状态（提醒学生看黑板/屏幕、提醒学生看书/教材、提醒学生做笔记）次数",
            "performance": "课堂提醒学生做笔记 2 次。",
            "scored": true,
            "score": 5.0,
            "max": 10,
            "matchedGrade": "C",
            "grades": [
              {
                "level": "A",
                "condition": "x>5 次",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "3<x≤5次",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "0<x≤3次",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x≤0次",
                "score": 3.0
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
            "performance": "报告已识别并生成知识目标、能力目标和素质目标结果；本项按教学目标结果展示，不采用无大纲时长缺失判为 D 档。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 7.0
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
            "performance": "讲解累积分布函数统一刻画、CDF 与 PDF 求解路径等重点，以及函数变换与区域概率推导等难点。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 7.0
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
            "performance": "以抽奖游戏、打靶失效率、袋中抽球等 4 个案例情境引入，并安排求 CDF 的动手练习。",
            "scored": true,
            "score": 8.0,
            "max": 10,
            "matchedGrade": "B",
            "grades": [
              {
                "level": "A",
                "condition": "x>5 次",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "3<x≤5次",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "0<x≤3次",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x≤0次",
                "score": 3.0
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
            "performance": "提及学科思维 6 次，演示 PMF 累积为 CDF 与联合 CDF 加减求单点概率。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 18
          },
          {
            "name": "学科历史：介绍学科的发展历程和重要历史事件的时长",
            "performance": "借助历史参考书中 CDF 记法的演变，说明“整个定义域上小于等于”写法的形成。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 19
          },
          {
            "name": "跨学科联系：提及其他学科的概念、知识、方法、技能、案例的时长",
            "performance": "以电影投资与市场营销情境说明随机向量需同时关注多个维度。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 20
          },
          {
            "name": "学科前沿：分享学科的最新发展研究、发展趋势的时长",
            "performance": "以语言模型词袋词频情境引出多项分布的建模需求。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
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
            "performance": "识别 8 个知识点，深度覆盖概念建立、公式推导与分段求解示范。",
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
            "performance": "覆盖离散、连续与混合型随机变量，CDF 与 PDF 求解，联合分布与边缘分布。",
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
            "performance": "本节课未识别到知识性错误。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x≤0次",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "0<x≤2次",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "2<x≤3次",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>3 次",
                "score": 0.0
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
        "description": "采用提问启发等方式，鼓励学生积极参与，给予学生充分自我成长空间",
        "target": "questions",
        "defaultScored": true,
        "points": [
          {
            "name": "使用四何提问模型(4MAT)的类型数",
            "performance": "提问覆盖是什么、为什么、怎么做与假设四类。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>2 类",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "1<x≤2类",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "0<x≤1类",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x≤0类",
                "score": 0.0
              }
            ],
            "sourceRow": 25
          },
          {
            "name": "使用布鲁姆类型数",
            "performance": "26 次提问覆盖记忆、理解、应用、分析与评价五个层级，未识别创造类提问。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>2 类",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "1<x≤2类",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "0<x≤1类",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x≤0类",
                "score": 0.0
              }
            ],
            "sourceRow": 26
          },
          {
            "name": "平均教师侯答时间",
            "performance": "仅识别到 1 次候答时间记录（5 秒以上）。",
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
            "performance": "仅识别到 1 次应答时间记录（15 秒以上）。",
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
            "performance": "识别评价 13 次：针对肯定 9 次、简单肯定 3 次、重复 1 次。",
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
            "performance": "练习后及时讲评符号与分段错误，并逐一纠错反馈。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 30
          },
          {
            "name": "学生回答建构水平层级",
            "performance": "平台未返回回答构建分类数据，无法评估。",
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
            "performance": "语速均值 303 字/分钟，处于偏快区间，建议术语与公式推导后留出停顿。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "适中（120≤x≤150 字/分钟）",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "较快或较慢",
                "score": 7.0
              }
            ],
            "sourceRow": 32,
            "reason": "该指标暂不纳入默认计分"
          },
          {
            "name": "教师授课音量",
            "performance": "音量均值 84 dB，总体适中。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "适中（60≤x≤80 dB）",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "较大或较小",
                "score": 7.0
              }
            ],
            "sourceRow": 33,
            "reason": "该指标暂不纳入默认计分"
          },
          {
            "name": "语气词次数",
            "performance": "识别语气词 356 次，含对吧 55 次、吧 12 次。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x≤20次",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "20<x≤30次",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "30<x≤40次",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>40次",
                "score": 3.0
              }
            ],
            "sourceRow": 34,
            "reason": "该指标暂不纳入默认计分"
          },
          {
            "name": "高频词",
            "performance": "高频词集中于分布、函数、概率、cdf 与随机变量等核心概念，共识别 953 次。",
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
            "performance": "“这个”出现 381 次，可用开放性追问替代部分习惯性确认。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x≤20次",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "20<x≤30次",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "30<x≤40次",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>40次",
                "score": 3.0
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
            "performance": "板书 107 段合计 25 分 56 秒，配合公式推导与概念讲解展开。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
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
            "performance": "课堂以教师讲授为主，穿插学生回答与评价，呈现讲授型互动。",
            "scored": true,
            "score": 7.0,
            "max": 10,
            "matchedGrade": "D",
            "grades": [
              {
                "level": "A",
                "condition": "对话型/混合型",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "讲授型/练习型",
                "score": 7.0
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
            "performance": "本节课未识别到课后任务。",
            "scored": true,
            "score": 8.0,
            "max": 10,
            "matchedGrade": "D",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 39
          },
          {
            "name": "推荐课外资源的时长",
            "performance": "本节课未识别到课外资源推荐。",
            "scored": true,
            "score": 8.0,
            "max": 10,
            "matchedGrade": "D",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 40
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
            "performance": "采用启发式、案例和任务驱动等 3 类教学方法。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>2 类",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "1<x≤2类",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "0<x≤1类",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x≤0类",
                "score": 0.0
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
            "performance": "时序呈现教师讲解、提问、板书与学生回答的可核验片段；巡堂、演示、讨论、汇报与练习未检出可核验片段。",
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
            "performance": "比较 CDF 与 PDF 两种求解路径，引导学生检查条件、判断方法适用范围。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 45
          },
          {
            "name": "表达能力：提供机会让学生进行口头表达、书面表达的时长",
            "performance": "要求学生说明 PMF 累积为 CDF 的过程与联合 CDF 求单点概率的加减步骤。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>3 分钟",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "0<x≤3分钟",
                "score": 8.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 7.0
              }
            ],
            "sourceRow": 46
          },
          {
            "name": "合作能力：设计小组活动和合作任务，让学生共同解决和汇报的时长",
            "performance": "围绕例题推导与结果核对，共同核对边缘 CDF 的取极限步骤并总结方法边界。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 47
          },
          {
            "name": "课程思政：思政元素讲授的时长",
            "performance": "本节未识别到具有明确育人指向的课程思政讲授事件。",
            "scored": true,
            "score": 7.0,
            "max": 10,
            "matchedGrade": "D",
            "grades": [
              {
                "level": "A",
                "condition": "x>3 分钟",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "0<x≤3分钟",
                "score": 8.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 7.0
              }
            ],
            "sourceRow": 48
          },
          {
            "name": "思政元素与专业知识的融合性",
            "performance": "课程思政讲授事件未识别，思政元素与专业知识的融合情况无法评估。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "reason": "课程思政讲授事件未识别，无法评估",
            "grades": [
              {
                "level": "A",
                "condition": "五星",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "四星",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "三星",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "二星",
                "score": 3.0
              }
            ],
            "sourceRow": 49
          },
          {
            "name": "思政元素融合的适切性",
            "performance": "课程思政讲授事件未识别，思政元素融合的适切性无法评估。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "reason": "课程思政讲授事件未识别，无法评估",
            "grades": [
              {
                "level": "A",
                "condition": "五星",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "四星",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "三星",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "二星",
                "score": 3.0
              }
            ],
            "sourceRow": 50
          },
          {
            "name": "课程思政教学的情景性",
            "performance": "课程思政讲授事件未识别，课程思政教学的情景性无法评估。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "reason": "课程思政讲授事件未识别，无法评估",
            "grades": [
              {
                "level": "A",
                "condition": "五星",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "四星",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "三星",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "二星",
                "score": 3.0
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
            "performance": "引导将非单调函数拆分为多个单调区间，推导各段密度贡献并合并结果。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 52,
            "reason": "该指标暂不纳入默认计分"
          },
          {
            "name": "创新性：体现前沿性和时代性的内容时长",
            "performance": "以抽奖和幸运转盘情境说明混合型随机变量的刻画需求，以情境化教学设计支持探究。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 53,
            "reason": "该指标暂不纳入默认计分"
          },
          {
            "name": "挑战度：需要学生经过一定努力才能完成的问题或任务时长",
            "performance": "通过联合 CDF 的区域加减推导矩形区域概率，需要连续使用多个结论。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 54,
            "reason": "该指标暂不纳入默认计分"
          }
        ]
      }
    ]
  }
];
