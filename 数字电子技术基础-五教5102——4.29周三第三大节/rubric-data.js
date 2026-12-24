// 档位与默认计分标记来自飞书《课堂得分》工作表（2026-12-09）。
// 课堂表现及所选档位为《数字电子技术基础-五教5102——4.29周三第三大节》报告的真实数据。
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
            "performance": "2026-12-23 09:37:47 进入课堂，按时上课。",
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
            "performance": "2026-12-23 11:17:50 离开课堂，按时离开。",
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
            "performance": "教师活跃动作占比 11.39%（173 个动作点），讲解中肢体运动适中；平台评级 B。",
            "scored": true,
            "score": 8.0,
            "max": 10,
            "matchedGrade": "B",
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
            "performance": "平台判定就坐时长 A 级；姿态时序检出移动 36 段合计 3835 秒、站立 5 段合计 468 秒。",
            "scored": true,
            "score": 10.0,
            "max": null,
            "matchedGrade": "A",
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
            "performance": "学生区域巡堂累计 3859 秒（约 64分19秒），轨迹采样 4449 点；平台评级 A。",
            "scored": true,
            "score": 10.0,
            "max": null,
            "matchedGrade": "A",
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
            "performance": "着装规范度 10，教师穿着得体且规范（全长款）；下装细分类型未识别。",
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
            "performance": "课堂语言健康，敏感词 0 次。",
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
            "performance": "课堂未检出考勤提醒或纪律管理事件，共 0 次，平台评级 D。",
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
            "performance": "课堂未检出学习状态提醒事件，共 0 次，平台评级 D。",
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
            "performance": "平台检出目标陈述 0 秒，教师未显性陈述知识/能力/素养三维目标（无课程大纲，不计算达成率）。",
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
            "performance": "平台检出重难点讲述时长 0 秒；ASR 核验 4 处显性重难点表述（建模是最难的一步等）。",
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
            "performance": "通过学长实验、堵车、洗衣房等情境联系理论，平台识别 3 次（ASR 核验 8 处）。",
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
            "performance": "介绍状态转换图建模抽象与逻辑关系抽象等学科思维，累计 12分21秒；ASR 核验 2 处。",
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
            "performance": "平台未检出学科历史讲述时长；ASR 亦未核验到明确学科发展史事件。",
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
            "sourceRow": 19
          },
          {
            "name": "跨学科联系：提及其他学科的概念、知识、方法、技能、案例的时长",
            "performance": "联系电路原理、离散数学、线性代数的图概念与信号系统 z 变换，累计 3分50秒；ASR 核验 4 处。",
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
            "performance": "平台未检出学科前沿讲述时长；ASR 核验到 GPU/TPU 与 MIT 6.004 前沿内容 3 处。",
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
            "performance": "涵盖概念介绍、建模运用与频率分析，识别 37 个实质展开的知识点。",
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
            "performance": "覆盖状态转换图、触发器、驱动方程、同步电路、流水线与吞吐率等知识主题。",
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
            "performance": "本节课未发现知识性错误（ASR 逐项核对状态机建模、自启动、触发器方程、时间参数与吞吐率）。",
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
            "performance": "平台识别四何提问模型 4 类（什么 18/为何 14/怎么 14/假设 2，共 48 处），评级 A。",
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
            "performance": "平台识别布鲁姆分类 5 类（记忆 11/理解 16/应用 9/分析 8/评价 4），评级 A；提问时序 48 段。",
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
            "performance": "平台未提供候答时间时序占比，无法评估。",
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
            "performance": "S-T 采样检出学生发言 41 点，但应答时间时序数据缺失，无法评估。",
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
            "performance": "学生应答与对应评价时序数据缺失，无法评估。",
            "scored": false,
            "score": null,
            "max": 10,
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
            "sourceRow": 30
          },
          {
            "name": "学生回答建构水平层级",
            "performance": "未检出学生回答建构水平层级数据，无法评估。",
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
            "performance": "平台统计均值 280 字/分钟（D级，偏快区间），建议关键推导后适当停顿。",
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
            "performance": "平台统计均值 70.3 dB（A级，适中区间）。",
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
            "performance": "平台统计语气词总量 860 次（D级，偏多）；前 5：这个 287 次、对吗 90 次、什么 87 次、那个 77 次、可以 67 次。",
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
            "performance": "来自本课 ASR 统计：电路 96 次、触发器 66 次、两个 59 次、状态 53 次、衣服 43 次、那现 38 次、方程 34 次、时间 34 次。",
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
            "performance": "重复表达统计：是不是 88 次、对吧 66 次、那么 64 次、其实 63 次、然后 50 次。",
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
            "performance": "8 段板书，共 1分17秒（77 秒），集中在课堂后段，承载总结与演算。",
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
            "performance": "平台识别为讲授型，Rt ≈ 0.79、Ch ≈ 0.20，评级 D；未提供逐时曲线。",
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
            "performance": "ASR 识别 48 处提问表达，并布置 2 项课后任务（JK 触发器电路、时间参数分析），任务相关时长约 2分02秒。",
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
            "sourceRow": 39
          },
          {
            "name": "推荐课外资源的时长",
            "performance": "未识别到明确推荐的课后拓展资源（平台推荐时长 0）。",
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
        "name": "多媒体运用",
        "description": "教师运用多媒体辅助教学",
        "target": "multimedia",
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
            "performance": "识别任务驱动、讨论式、启发式、案例教学 4 类有独立目的的教学活动。",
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
            "performance": "时序呈现教师讲解、提问、板书与巡堂行为；学生回答按 30 秒采样检出 16 段，讨论/汇报/练习未核验。",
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
            "performance": "平台识别审辩思维 1分48秒，课堂通过挑战惯性认知、辨析同步电路利弊与追问投票多数陷阱培养审辩思维；ASR 核验 5 处。",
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
            "performance": "平台记录表达能力 18 秒（B级），ASR 检出学生分享与复述；建议增加书面表达与论证任务。",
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
            "sourceRow": 46
          },
          {
            "name": "合作能力：设计小组活动和合作任务，让学生共同解决和汇报的时长",
            "performance": "平台记录合作能力 1分53秒（A级），课堂组织多轮小组讨论比较电路频率；ASR 检出分组讨论。",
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
            "performance": "平台识别课程思政 1分38秒（B级），借时钟发明与协作文明、算力电力责任等情境融入科学精神与社会责任。",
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
            "sourceRow": 48
          },
          {
            "name": "思政元素与专业知识的融合性",
            "performance": "ASR 核验思政元素与专业知识融合 2 处（迷宫建模与同步电路峰值功耗情境）。",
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
            "sourceRow": 49
          },
          {
            "name": "思政元素融合的适切性",
            "performance": "ASR 核验思政元素融合适切性 2 处（问题解决哲理与成长视角引导）。",
            "scored": false,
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
            "sourceRow": 50
          },
          {
            "name": "课程思政教学的情景性",
            "performance": "ASR 核验思政教学情景性 2 处（通勤堵车与时钟发明情境）。",
            "scored": false,
            "score": 5.0,
            "max": 10,
            "matchedGrade": "C",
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
            "performance": "ASR 核验高阶性 4 处，课堂引导辨析同步电路利弊、频率瓶颈与 FSM 局限。",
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
            "performance": "ASR 核验创新性 3 处，结合 GPU/TPU 前沿与图灵机通用机思想讨论。",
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
            "performance": "ASR 核验挑战度 2 处，围绕自画状态转换图与时间参数分析补充作业展开。",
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
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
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
            "score": 5.0,
            "max": 10,
            "matchedGrade": "C",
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
            "sourceRow": 56
          },
          {
            "name": "学生迟到率",
            "performance": "无法评估（本报告不展示学生参与度、出勤与学习行为指标）",
            "scored": false,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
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
            "sourceRow": 57
          },
          {
            "name": "学生早退率",
            "performance": "无法评估（本报告不展示学生参与度、出勤与学习行为指标）",
            "scored": false,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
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
            "sourceRow": 58
          },
          {
            "name": "学生前排就坐率",
            "performance": "无法评估（本报告不展示学生参与度、出勤与学习行为指标）",
            "scored": false,
            "score": 5.0,
            "max": 10,
            "matchedGrade": "D",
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
            "sourceRow": 59
          },
          {
            "name": "学生抬头率",
            "performance": "无法评估（本报告不展示学生参与度、出勤与学习行为指标）",
            "scored": false,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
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
            "score": 5.0,
            "max": 10,
            "matchedGrade": "C",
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
