// 档位与默认计分标记来自飞书《课堂得分》工作表（2026-12-09）。
// 课堂表现与所选档位依据《数字电子技术基础（3.18 周三第三大节）》课堂实录 ASR 与希沃平台真实数据；
// 档位分数由平台/ASR 实测值匹配上述档位条件推导得出（单节课，2026-12-22 19:12–20:52）。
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
            "performance": "2026-12-22 19:12 进入教室，按时上课（迟到 0 次）。",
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
            "performance": "2026-12-22 20:52 离开教室，按时离开（早退 0 次）。",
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
            "performance": "平台教师缺席字段 teacherAbsence=false，教师本人全程授课，无代课情况；平台未对该观测点配置评分档位，不计入评分。",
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
            "performance": "教师活跃动作时长占比 2.15%，讲解时手部动作较少，肢体语言较为单一。",
            "scored": true,
            "score": 3.0,
            "max": 10,
            "matchedGrade": "D",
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
            "performance": "原始报告未区分站立与就坐，仅检出“教师移动”（走动）合计 67 分 12 秒（占全课 67%）；就坐占比无法评估。",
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
            "performance": "学生区域巡堂 413 次、时长 52 分 05 秒，学生区域占比 52.1%。",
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
            "performance": "平台评估着装规范度 10 分（等级 A，着装分类 FullLength），教师穿着得体且规范；详见课堂截图。",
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
            "performance": "课堂实录识别到纪律管理事件 1 次（60:06，教师指出学生迟到入场）；平台视频分析未检出考勤提醒。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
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
            "performance": "课堂未检出提醒学生看黑板/屏幕、看书/教材、做笔记等学习状态提醒事件，共 0 次。",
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
            "performance": "平台课程目标 0 条、讲述时长 0 分钟，未识别到教师明确表达的教学目标。",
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
            "performance": "平台未识别到显性呈现的教学重难点（讲述时长 0 分钟）；ASR 仅见 53:09 一处语境性提及。",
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
            "performance": "以噪声容限抗干扰、Dennard 缩放定律、芯片散热产业、宿舍 USB 扩展坞、消防总线 5 个案例联系理论（生活 2、生产 3）。",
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
            "performance": "介绍互补结构、噪声容限、代入定理与 OD 门分析等学科思维，累计 8 分 28 秒（6 处）。",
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
            "performance": "未识别到学科发展历程相关证据。",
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
            "performance": "联系机械散热工程与传热学原理等跨学科情境，1 处（1 分 15 秒）。",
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
            "performance": "未识别到学科前沿相关证据。",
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
            "performance": "识别 26 个实质展开的知识点（记忆 6、发现 9、运用 11）。",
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
            "performance": "覆盖反相器互补结构、tpd 与 tcd、噪声容限、逻辑门串并联实现、OD 门、传输门与三态总线等知识主题。",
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
            "performance": "识别 1 处知识性错误：24:00 称 CMOS 电路静态噪声容限接近 1/2 VDD；其余讲解与标准结论一致。",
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
            "performance": "平台识别四何提问 4 类：为什么 9、是什么 6、怎么做 6、如果 2。",
            "scored": false,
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
            "performance": "平台识别布鲁姆提问 6 类：记忆 3、理解 7、应用 6、分析 5、评价 2、创造 0。",
            "scored": false,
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
            "performance": "平台识别候答时间 2 处，均不足 3 秒（候答占比：3 秒以内 100%）；建议适当延长等待。",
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
            "performance": "平台识别学生应答 2 处；应答时间占比：5 秒以内 50%、5–15 秒 50%。",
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
            "performance": "平台识别教师反馈类型：简单肯定 61、针对肯定 13、否定 13、重复 13。",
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
            "performance": "平台识别学生应答 2 处及对应教师反馈（简单肯定 61、针对肯定 13 等），反馈及时。",
            "scored": false,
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
            "performance": "平台未提供学生回答建构水平分布，无法评估。",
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
            "performance": "本课均值 281 字/分钟，按定义属偏快区间（偏快阈值 260 字/分钟），建议关键推导后适当停顿。",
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
            "performance": "本课均值 72 dB，按定义属适中区间（偏小 60 dB、偏大 85 dB）。",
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
            "performance": "本课 ASR 逐词统计语气词：吧 94 次、呢 27 次、呀 24 次、嘛 9 次、哦 2 次，共 156 次。",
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
            "performance": "来自本课 ASR 课程词项统计：电路 98 次、输出 61 次、电阻 45 次、逻辑 35 次、输入 34 次、开关 31 次、上拉 22 次、反向器 22 次。",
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
            "performance": "平台语气词统计总量 911 次；按规则 §15.1 过滤具明确指代或语义作用的词（这个、那个、什么、可以、所以、这样，共 703 次）后，无意义口头禅累计 208 次：对吗 64 次、其实 55 次、然后 46 次、对吧 43 次。",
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
            "performance": "1 段板书（27:59–28:05，共 5 秒），位于动态参数与散热案例讨论段落。",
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
            "performance": "平台识别为讲授型，Rt≈0.82、Ch≈0.19；30 秒间隔采样 197 点中教师行为 161 点、学生行为 36 点。",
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
            "performance": "平台识别布置任务行为（assignmentOrTask=true），布置 1 项课后任务（画 CMOS 内部串并联结构），相关时长 2 分 09 秒；课堂提问 23 处。",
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
            "performance": "未识别到明确推荐的课后拓展资源（recommendResources=false）。",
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
            "performance": "ASR 识别 4 类有独立目的的教学活动：启发式教学、讨论式教学、案例教学、任务驱动教学。",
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
            "performance": "时序呈现教师讲解 78 段（67 分 45 秒）、提问 23 处、板书 1 段；学生回答 2 处可核验，未检出学生讨论、汇报与练习。",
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
            "performance": "平台识别审辩思维 3 分 37 秒（2 处），课堂通过质疑反相器上下管互换直觉与“线与”连接表面化理解培养审辩思维。",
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
            "performance": "平台识别表达能力 3 分 44 秒，明确邀请学生口头表达 5 次。",
            "scored": false,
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
            "performance": "平台识别合作能力 58 秒，小组讨论任务 2 次。",
            "scored": false,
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
            "performance": "课堂识别 1 次课程思政讲授（模块接口电平不一致情境，联系模块协商与职业修养），共 55 秒。",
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
            "performance": "思政讲授把系统设计中的模块协商、相互协作与专业规范相联系，情境具体、转接自然；仅出现 1 次，其余多为纯技术推演。",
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
            "performance": "思政元素融入模块接口电平的专业知识讲解，情境选择适切、转接自然。",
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
            "performance": "思政教学依托模块接口电平不一致的真实工程情境，情景具体。",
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
            "performance": "ASR 核验高阶性 6 处，课堂引导论证管子互换与电阻取值取舍。",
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
            "performance": "ASR 核验创新性 3 处，结合芯片散热产业与总线应用讨论。",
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
            "performance": "ASR 核验挑战度 2 处，围绕晶体管级实现作业与动态参数测量展开。",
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
