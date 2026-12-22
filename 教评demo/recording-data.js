import {courseData} from './course-data.js';
// 概率论与数理统计课程示例：用于教学报告交互演示。
export const recordingData = {
  title: courseData.title,
  teacher: courseData.teacher,
  college: courseData.college,
  classroom: courseData.classroom,
  className: courseData.className,
  date: courseData.schedule,
  duration: courseData.duration,
  initialTime: 642,
  segment: '全课实录 13:30–16:00',
  lessons: [
    {label: '全课实录', range: '13:30–16:00', time: 0},
    {label: '第一课节', range: '13:30–14:20', time: 0},
    {label: '第二课节', range: '14:20–15:10', time: 3000},
    {label: '第三课节', range: '15:10–16:00', time: 6000}
  ],
  attendance: courseData.attendance,
  slides: [
    {
      time: 0,
      type: 'PPT',
      thumbnail: 'assets/smart-health/course-slide.svg',
      summary: '课程导入：随机变量分布分析与概率数据应用',
      description: '明确本节课的学习目标：理解概率论与数理统计的辅助定位，认识病历、影像和知识检索的应用流程，并从可靠性与数据使用边界角度评议方案。'
    },
    {
      time: 642,
      type: 'PPT',
      thumbnail: 'assets/smart-health/slide-mycin.svg',
      summary: '从 CDF与PDF 理解CDF与PDF方法的规则推理',
      description: '通过输入事实、知识库规则与推理结果的关系，比较规则系统和数据驱动模型；指出历史研究原型不能直接等同于当前临床应用。'
    },
    {
      time: 1578,
      type: 'PPT',
      thumbnail: 'assets/smart-health/slide-imaging.svg',
      summary: '分布函数案例：模型提示需要人工复核',
      description: '以教学影像案例梳理临床问题、输入数据、模型标记与人工复核。模型标记只是待核查线索，不能直接作为诊断结论。'
    },
    {
      time: 2795,
      type: '视频',
      thumbnail: 'assets/smart-health/teacher-classroom.png',
      summary: '小组核验影像案例，解释判断依据',
      description: '教师邀请各组说明影像标记的依据，并引导后排学生参与讨论；关注材料中哪些信息支持判断，而不是只给出答案。'
    },
    {
      time: 4725,
      type: 'PPT',
      thumbnail: 'assets/smart-health/slide-record.svg',
      summary: '模拟随机变量例题：事实、缺失信息与边界',
      description: '演示只依据给定病历生成摘要，明确标出缺失信息，不补写不存在的事实；逐项核对摘要内容与原始材料是否一致。'
    },
    {
      time: 5480,
      type: 'PPT',
      thumbnail: 'assets/smart-health/slide-rag.svg',
      summary: '概率分布案例：有引用仍需核验',
      description: '介绍检索增强生成的基本流程，检查引用来源是否适用、原文是否支持回答，避免把带有引用的输出直接视为可靠结论。'
    },
    {
      time: 6240,
      type: '其他',
      thumbnail: 'assets/smart-health/slide-workshop.svg',
      summary: '分组评议辅助决策方案',
      description: '从临床需求、算法验证和信息安全三个视角评议方案，形成包含数据权限、输出依据和人工复核环节的风险检查表。'
    }
  ],
  "ratings": [
    {
      "label": "优秀",
      "value": 100
    },
    {
      "label": "良好",
      "value": 85
    },
    {
      "label": "中等",
      "value": 70
    },
    {
      "label": "及格",
      "value": 60
    },
    {
      "label": "不及格",
      "value": 0
    }
  ],
  "questions": [
    {
      "section": "教学目标",
      "text": "围绕随机变量分布分析明确知识、应用与伦理目标，并说明预期学习产出"
    },
    {
      "section": "教学内容",
      "text": "概率数据、CDF与PDF、分布函数案例与知识检索案例准确，重难点讲解清楚"
    },
    {
      "section": "教学方法",
      "text": "通过病例核验与方案讨论引导学生说明依据，提供具体反馈"
    },
    {
      "section": "价值与责任",
      "text": "强调数据使用边界、证据可靠性和人工复核，明确概率模型 的辅助定位"
    }
  ],
  "transcript": [
    {
      "time": 0,
      "speaker": "教师",
      "text": "同学们好，今天学习概率论与数理统计中的随机变量分布分析与概率数据应用。我们关注的不只是模型能做什么，还包括它的依据是什么、哪些环节需要人来确认。"
    },
    {
      "time": 135,
      "speaker": "教师",
      "text": "本节课有三个目标：理解概率论与数理统计的发展与辅助定位，掌握病历、影像和知识检索的基本流程，并从可靠性和数据使用边界出发评议一个方案。"
    },
    {
      "time": 300,
      "speaker": "教师",
      "text": "请先完成签到。今天的病例与数据都是教学材料，讨论时要保留证据来源，避免把技术演示当作对真实患者的诊断。"
    },
    {
      "time": 480,
      "speaker": "教师",
      "text": "打开讲义中的概率数据章节。电子病历包含叙述和结构化信息，医学影像与检验数据又各有特点，使用前都需要确认授权范围与脱敏要求。"
    },
    {
      "time": 642,
      "speaker": "教师",
      "text": "我们先看 20 世纪 70 年代的 CDF与PDF。它通过专家规则处理感染相关的诊疗问题，是理解规则推理的重要研究案例；不能把历史原型直接等同于今天的临床应用。"
    },
    {
      "time": 1104,
      "speaker": "教师",
      "text": "CDF与PDF 依赖专家整理规则，数据驱动模型依赖训练样本。模型输出能够替代数学推导判断吗？我们需要继续检查使用情境、证据与人工责任。"
    },
    {
      "time": 1140,
      "speaker": "教师",
      "text": "请看屏幕上的规则示意图，区分输入事实、知识库规则与推理结果。知识维护和数据泛化是两类不同挑战。"
    },
    {
      "time": 1578,
      "speaker": "教师",
      "text": "接下来用分布函数案例案例梳理临床问题、输入数据、模型标记和人工复核。这里的模型标记是需要核查的线索，不能直接作为最终判断。"
    },
    {
      "time": 1930,
      "speaker": "教师",
      "text": "一个模型的准确率很高，是否就适合筛查？请先想一想。我们从混淆矩阵看起，分别讨论漏报和误报。"
    },
    {
      "time": 1980,
      "speaker": "教师",
      "text": "请在笔记上区分假阳性和假阴性。敏感度与特异度回答的问题不同，评价指标的选择必须联系实际任务。"
    },
    {
      "time": 2360,
      "speaker": "学生",
      "text": "我们在教学影像案例中标出了模型提示的位置，也把需要人工确认的信息单独列出。小组里对一处标记的依据还存在分歧。"
    },
    {
      "time": 2795,
      "speaker": "教师",
      "text": "请各组分别说明自己的依据，后排同学也参与核验。不要只报答案，要解释材料中的哪些信息支持判断。"
    },
    {
      "time": 2960,
      "speaker": "教师",
      "text": "回看屏幕，比较敏感度与特异度的分母。先把真实类别和模型预测区分清楚，再完成计算。"
    },
    {
      "time": 3090,
      "speaker": "教师",
      "text": "如果漏报和误报的影响不同，只看一个准确率够不够？请用刚才的计算结果说明理由，并指出还缺哪些验证。"
    },
    {
      "time": 3928,
      "speaker": "教师",
      "text": "请核对案例材料的数据来源，不要只保留模型给出的结论。我们需要说明样本范围、任务条件和适用限制。"
    },
    {
      "time": 4180,
      "speaker": "教师",
      "text": "阅读讲义中的案例说明，检查这些样本来自哪里、能支持什么判断，以及换到不同人群时需要重新验证什么。"
    },
    {
      "time": 4328,
      "speaker": "教师",
      "text": "核对练习时，请同时提交指标计算与解释。得到一个数值之后，还需要说明它为什么与当前的筛查任务有关。"
    },
    {
      "time": 4725,
      "speaker": "教师",
      "text": "现在演示模拟随机变量例题。提示词要求只使用给定材料，标出缺失信息，不补写不存在的事实。请大家逐项检查摘要与原文是否一致。"
    },
    {
      "time": 5116,
      "speaker": "教师",
      "text": "回顾前半节课：从临床问题确定数据和任务，再选择评价指标，并明确需要人工复核的环节。接下来把这套思路用于概率分布案例。"
    },
    {
      "time": 5480,
      "speaker": "教师",
      "text": "CDF/PDF 先从教学知识库检索相关材料，再组织带引用的回答。请注意，有引用并不自动意味着结论可靠，还需要检查来源是否适用、原文是否支持回答。"
    },
    {
      "time": 5800,
      "speaker": "学生",
      "text": "这段回答引用了一个材料编号，但原文没有支持它给出的结论。我建议先把这条结论标为待核验，再回到来源检查。"
    },
    {
      "time": 6020,
      "speaker": "教师",
      "text": "如果面向医生或患者介绍这个工具，你会如何说明它的辅助作用和不确定性？请避免用技术名词堆砌，也不要把预测说成确定结果。"
    },
    {
      "time": 6240,
      "speaker": "教师",
      "text": "接下来分组评议一个辅助决策方案。请分别从临床需求、算法验证和信息安全三个视角工作，最后形成一份共同的风险检查表。"
    },
    {
      "time": 6580,
      "speaker": "学生",
      "text": "我们画出了脱敏、检索、生成与核验的流程。小组认为，信息输入前需要检查使用权限，输出交给使用者前也需要明确人工复核环节。"
    },
    {
      "time": 6730,
      "speaker": "学生",
      "text": "我们在方案汇报中补充了检索来源和待确认信息，希望使用者能够看出回答的依据与局限。"
    },
    {
      "time": 6990,
      "speaker": "教师",
      "text": "讨论一个边界：拿到病历并不代表可以任意共享。请从患者授权、最小必要使用和访问范围三个方面检查你们的方案。"
    },
    {
      "time": 7230,
      "speaker": "教师",
      "text": "请记录今天的三个常见误区：训练样本表现不代表所有人群，有引用不代表结论可靠，脱敏也不等于可以忽略使用边界。"
    },
    {
      "time": 7260,
      "speaker": "学生",
      "text": "如果某类人群在训练数据中很少，模型结果可能不能直接推广。我们建议分人群验证，并在方案中保留人工复核和反馈渠道。"
    },
    {
      "time": 8280,
      "speaker": "教师",
      "text": "请各组用一段话总结方案最重要的收益、风险与改进项。说清楚哪些结论已经有依据，哪些还需要补充证据。"
    },
    {
      "time": 8820,
      "speaker": "教师",
      "text": "今天我们从 CDF与PDF、分布函数案例走到随机变量例题与知识检索。课后请比较CDF与PDF方法和医疗大模型的适用任务、局限与人工复核要求，下次课交流你们的证据。"
    }
  ]
};

export function recordingScore(answers) {
  return Math.round(answers.reduce((sum,value)=>sum+(Number.isFinite(value)?value:0),0)/recordingData.questions.length*10)/10;
}
export function transcriptIndex(time) {
  return Math.max(0,recordingData.transcript.findLastIndex(row=>row.time<=time));
}
export function recordingTime(seconds) {
  return `${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(Math.floor(seconds%60)).padStart(2,'0')}`;
}
