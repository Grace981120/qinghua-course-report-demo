// 博弈论基础（英）-五教5103——5.20周三第六大节 观测点评分（判档取自两份希沃原始报告平台评分与 ASR）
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
            "performance": "两段均未检出教师迟到，按时上课（第一部分 14:29、第二部分 16:07）。",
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
            "sourceRow": 4,
            "reason": null
          },
          {
            "name": "教师早退",
            "performance": "两段均未检出教师早退，按计划完成教学。",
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
            "sourceRow": 5,
            "reason": null
          },
          {
            "name": "是否本人授课",
            "performance": "原始报告未提供代课核验结果，不作代课事实判断。",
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
            "performance": "活跃动作时长占比 8.86%（第一部分 12.64%、第二部分 4.33%，按课堂时长加权），教师肢体语言较少。",
            "scored": true,
            "score": 5.0,
            "max": 10,
            "matchedGrade": "C",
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
            "sourceRow": 7,
            "reason": null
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
            "performance": "原始报告仅检出“教师移动”25 段合计 122分47秒（占全课 80%），未区分站立与就坐，就坐占比无法评估。",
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
            "performance": "学生区域巡堂 0 分钟，巡堂轨迹 100% 集中于讲台区域。",
            "scored": true,
            "score": 0.0,
            "max": null,
            "matchedGrade": "D",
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
            "reason": null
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
            "performance": "着装规范度 10（FullLength），教师穿着得体且规范；下装细分类型未识别。",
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
            "sourceRow": 10,
            "reason": null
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
            "performance": "敏感词 1 次（第二部分“筹码”，涉赌类用语），第一部分 0 次。",
            "scored": true,
            "score": 8.0,
            "max": 10,
            "matchedGrade": "B",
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
            "sourceRow": 11,
            "reason": null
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
            "sourceRow": 12,
            "reason": null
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
            "performance": "平台未检出考勤提醒或纪律管理事件，共 0 次。",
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
            "sourceRow": 13,
            "reason": null
          },
          {
            "name": "关注学习状态（提醒学生看黑板/屏幕、提醒学生看书/教材、提醒学生做笔记）次数",
            "performance": "平台未检出学习状态提醒事件，共 0 次。",
            "scored": true,
            "score": 3.0,
            "max": 10,
            "matchedGrade": "D",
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
            "sourceRow": 14,
            "reason": null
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
            "performance": "平台未检出教学目标讲述时长（0 分钟）；ASR 转写识别 11 条教学目标表述，详见教学内容模块。",
            "scored": true,
            "score": 7.0,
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
                "score": 7.0
              }
            ],
            "sourceRow": 15,
            "reason": null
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
            "performance": "平台未检出重难点讲述时长（0 分钟）；ASR 转写识别 7 条重点与难点表述，详见教学内容模块。",
            "scored": true,
            "score": 7.0,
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
                "score": 7.0
              }
            ],
            "sourceRow": 16,
            "reason": null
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
            "performance": "平台识别理论联系实际 4 次（第一部分 3 次、第二部分 1 次）；ASR 转写核验 12 次（生活 6、生产 3、实践 3）。",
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
            "sourceRow": 17,
            "reason": null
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
            "performance": "逆向归纳、子博弈精炼纳什均衡与高阶推理等学科思维讲授累计 12分22秒。",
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
            "sourceRow": 18,
            "reason": null
          },
          {
            "name": "学科历史：介绍学科的发展历程和重要历史事件的时长",
            "performance": "平台未检出学科历史时长（0 分钟）；ASR 转写核验 1 处学科历史（1994 年诺贝尔经济学奖泽尔滕的工作）。",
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
            "sourceRow": 19,
            "reason": null
          },
          {
            "name": "跨学科联系：提及其他学科的概念、知识、方法、技能、案例的时长",
            "performance": "平台识别跨学科联系 1分33秒（理性程度与心理学）；ASR 另核验《三国演义》文学案例 1 处。",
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
            "sourceRow": 20,
            "reason": null
          },
          {
            "name": "学科前沿：分享学科的最新发展研究、发展趋势的时长",
            "performance": "平台未检出学科前沿时长（0 分钟）；ASR 转写核验 3 处大模型工具应用前沿动态。",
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
            "sourceRow": 21,
            "reason": null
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
            "performance": "涵盖概念介绍、逆向归纳求解、均衡书写规范与沙盘应用，识别 19 个实质展开的知识点。",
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
            "performance": "覆盖动态博弈、逆向归纳、子博弈精炼纳什均衡、混合策略、激励设计与空城计沙盘等知识主题。",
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
            "performance": "本节课未发现知识性错误。",
            "scored": true,
            "score": 8.0,
            "max": 10,
            "matchedGrade": "B",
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
            "sourceRow": 24,
            "reason": null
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
            "performance": "两段合并识别 4MAT 提问 4 类（是什么 5 次、为什么 1 次、怎么做 4 次、假设情形 1 次）。",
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
            "sourceRow": 25,
            "reason": null
          },
          {
            "name": "使用布鲁姆类型数",
            "performance": "两段合并识别布鲁姆认知层次 5 类（记忆 2、理解 4、运用 3、分析 1、评价 1）。",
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
            "sourceRow": 26,
            "reason": null
          },
          {
            "name": "平均教师侯答时间",
            "performance": "平台未提供候答时间时序数据，无法评估。",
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
            "performance": "平台未提供学生应答时间数据，无法评估。",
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
            "performance": "平台未提供教师反馈类型占比，无法评估。",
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
            "performance": "教师对学生回答给予 7 次反馈评价，合计 4分59秒（第一部分），含具体肯定与重复引导。",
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
            "sourceRow": 30,
            "reason": null
          },
          {
            "name": "学生回答建构水平层级",
            "performance": "平台未提供学生回答建构水平数据，无法评估。",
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
            "performance": "两段实际均值 271 字/分钟（第一部分 286、第二部分 256），属偏快区间，建议关键推导后适当停顿。",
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
            "performance": "两段实际均值 64 dB（第一部分 68、第二部分 60），属适中区间。",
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
            "performance": "平台统计语气词总量 638 次（第一部分 353、第二部分 285）；ASR 高频：这个、什么、是吧、所以、可以。",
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
            "performance": "平台统计高频词 462 个；ASR 高频：博弈、选择、诸葛亮、同学、司马懿、方案、信息、四个。",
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
            "performance": "重复表达统计：然后 33 次、如果说 24 次、是不是 13 次、就是说 8 次。",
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
            "performance": "43 段板书，共 14分22秒，围绕博弈树、逆向归纳与均衡求解展开。",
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
            "sourceRow": 37,
            "reason": null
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
            "performance": "平台识别两段均为混合型；合并 Rt ≈ 0.39、Ch ≈ 0.16（第一部分 Rt 0.43/Ch 0.19，第二部分 Rt 0.35/Ch 0.13）。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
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
            "sourceRow": 38,
            "reason": null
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
            "performance": "平台识别第二部分布置任务 20 秒；ASR 转写核验 3 处课后任务与工具使用引导。",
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
            "sourceRow": 39,
            "reason": null
          },
          {
            "name": "推荐课外资源的时长",
            "performance": "平台识别第一部分推荐课外资源 3分59秒（大模型工具等）；第二部分未检出。",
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
            "sourceRow": 40,
            "reason": null
          }
        ]
      },
      {
        "name": "多媒体运用",
        "description": "教师运用多媒体辅助教学",
        "target": "multimedia",
        "defaultScored": false,
        "points": [
          {
            "name": "播放视频时间占比",
            "performance": "不适用（无视频播放时长原始数据）。",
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
                "condition": "x>30%",
                "score": 5.0
              }
            ],
            "sourceRow": 41,
            "reason": "该指标暂不纳入默认计分"
          },
          {
            "name": "课件与讲授重合度",
            "performance": "无课件与讲授重合度原始数据，无法评估。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x≤25%",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "25%<x≤50%",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "50%<x≤75%",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>75%",
                "score": 3.0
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
            "performance": "识别案例教学、任务驱动教学、角色扮演、小组合作学习 4 类有独立目的的教学活动。",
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
            "performance": "时序呈现教师讲解、提问、板书与学生回答行为；讨论、汇报与练习未检出独立时序。",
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
            "performance": "平台识别审辩思维 5分22秒，课堂通过大模型答案核验、逆向归纳适用边界剖析等培养审辩思维。",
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
            "sourceRow": 45,
            "reason": null
          },
          {
            "name": "表达能力：提供机会让学生进行口头表达、书面表达的时长",
            "performance": "平台记录表达能力 0 秒；ASR 转写另核验 1 处小组表达机会（沙盘规则讨论）。",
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
            "sourceRow": 46,
            "reason": null
          },
          {
            "name": "合作能力：设计小组活动和合作任务，让学生共同解决和汇报的时长",
            "performance": "平台识别合作能力 2分49秒（第二部分小组合作）；ASR 核验空城计沙盘分组协作。",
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
            "sourceRow": 47,
            "reason": null
          },
          {
            "name": "课程思政：思政元素讲授的时长",
            "performance": "平台识别课程思政 1分33秒（第一部分 1分25秒、第二部分 8 秒），涵盖职业修养与文化素养元素。",
            "scored": true,
            "score": 8.0,
            "max": 10,
            "matchedGrade": "B",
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
            "sourceRow": 48,
            "reason": null
          },
          {
            "name": "思政元素与专业知识的融合性",
            "performance": "思政元素与逆向推理、激励机制等专业知识自然融合，平台评级 B（四星）。",
            "scored": true,
            "score": 8.0,
            "max": 10,
            "matchedGrade": "B",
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
            "sourceRow": 49,
            "reason": null
          },
          {
            "name": "思政元素融合的适切性",
            "performance": "思政元素与专业内容收束自然，ASR 核验 3 处适切性证据；平台未提供独立评分。",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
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
            "sourceRow": 50,
            "reason": "未配置评分档位"
          },
          {
            "name": "课程思政教学的情景性",
            "performance": "ASR 核验 4 处情景性证据（流行语、电影、典故、生活实例）；平台未提供独立评分。",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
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
            "sourceRow": 51,
            "reason": "未配置评分档位"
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
            "performance": "ASR 核验高阶性 7 处，课堂引导比较逆向归纳与子博弈精炼均衡、纠正均衡书写等复杂推理。",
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
            "performance": "ASR 核验创新性 1 处（学生用手机向大模型现场求解并比对推理）。",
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
            "performance": "ASR 核验挑战度 4 处，围绕含三个子博弈的求解、空城计多约束沙盘与限时决策展开。",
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
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>60%",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "30%<x≤60%",
                "score": 8.0
              },
              {
                "level": "D",
                "condition": "x≤30%",
                "score": 5.0
              }
            ],
            "sourceRow": 55,
            "reason": null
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
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>85%",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "75%<x≤85%",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "65%<x≤75%",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x≤65%",
                "score": 0.0
              }
            ],
            "sourceRow": 56,
            "reason": null
          },
          {
            "name": "学生迟到率",
            "performance": "无法评估（本报告不展示学生参与度、出勤与学习行为指标）",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x≤5%",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "5%<x≤10%",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "10%<x≤20%",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>20%",
                "score": 0.0
              }
            ],
            "sourceRow": 57,
            "reason": null
          },
          {
            "name": "学生早退率",
            "performance": "无法评估（本报告不展示学生参与度、出勤与学习行为指标）",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x≤5%",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "5%<x≤10%",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "10%<x≤20%",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>20%",
                "score": 0.0
              }
            ],
            "sourceRow": 58,
            "reason": null
          },
          {
            "name": "学生前排就坐率",
            "performance": "无法评估（本报告不展示学生参与度、出勤与学习行为指标）",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>60%",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "30%<x≤60%",
                "score": 8.0
              },
              {
                "level": "D",
                "condition": "x≤30%",
                "score": 5.0
              }
            ],
            "sourceRow": 59,
            "reason": null
          },
          {
            "name": "学生抬头率",
            "performance": "无法评估（本报告不展示学生参与度、出勤与学习行为指标）",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>60%",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "30%<x≤60%",
                "score": 8.0
              },
              {
                "level": "D",
                "condition": "x≤30%",
                "score": 5.0
              }
            ],
            "sourceRow": 60,
            "reason": null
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
                "condition": "x≤0 类",
                "score": 0.0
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
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x≤0次",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "0<x≤10次",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "10<x≤20次",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>20 次",
                "score": 0.0
              }
            ],
            "sourceRow": 62,
            "reason": null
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
