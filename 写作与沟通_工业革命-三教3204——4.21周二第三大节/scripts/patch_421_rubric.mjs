// 重建 4.21 rubric-data.js：
// 档位（grades）与 sourceRow 沿用飞书《课堂得分》工作表配置，不改动；
// 课堂表现（performance）与判档（score/matchedGrade）按 4.21 希沃原始报告 + ASR + 飞书量表如实判档。
// 判档口径：严格套用飞书量表条件（如 敏感词 0 次 → A/10；课堂管理 0 次 → D/5）；
// defaultScored=false 的指标（语言表达/多媒体/教学方法/教学行为/高阶性）观测点保持不计分，仅更新表现文案。
import { rubricData } from '../rubric-data.js';
import { writeFileSync } from 'node:fs';

// 键：维度索引-指标索引-观测点索引 → {performance, scored, score, matchedGrade}
const P = {};
const put = (di, ii, pi, o) => { P[`${di}-${ii}-${pi}`] = o; };

// ---------- 维度0 教学态度 ----------
put(0, 0, 0, { performance: '2026-12-21 12:12:03 进入教室，准时上课。', scored: true, score: 10, matchedGrade: 'A' });
put(0, 0, 1, { performance: '2026-12-21 13:52:04 离开教室，准时下课。', scored: true, score: 10, matchedGrade: 'A' });
put(0, 0, 2, { performance: '原始报告未提供代课核验结果，不作代课事实判断。', scored: false, score: null, matchedGrade: null });
put(0, 1, 0, { performance: '教师讲授时配合手势与面向指示；活跃动作占比 13.17%。', scored: true, score: 8, matchedGrade: 'B' });
put(0, 2, 0, { performance: '原始报告未区分站立与就坐，仅检出“教师移动”5 段合计 92分08秒（占 92%）；就坐占比无法评估。', scored: false, score: null, matchedGrade: null });
put(0, 3, 0, { performance: '学生区域巡堂 0 次、0 秒，未检出可核验巡堂轨迹。', scored: false, score: null, matchedGrade: null });
put(0, 4, 0, { performance: '着装规范度 10，教师穿着得体且规范；下装细分类型未识别。', scored: true, score: 10, matchedGrade: 'A' });
put(0, 5, 0, { performance: '课堂语言健康，敏感词 0 次。', scored: true, score: 10, matchedGrade: 'A' });
put(0, 6, 0, { performance: '教师异常行为 0 次；课堂行为正常。', scored: true, score: 10, matchedGrade: 'A' });
put(0, 7, 0, { performance: '课堂未检出考勤提醒或纪律管理事件，共 0 次。', scored: true, score: 5, matchedGrade: 'D' });
put(0, 7, 1, { performance: '课堂未检出学习状态提醒事件，共 0 次。', scored: true, score: 3, matchedGrade: 'D' });

// ---------- 维度1 教学内容 ----------
put(1, 0, 0, { performance: '课堂明确表达 1 条教学目标（金字塔原理核心结构原则及其在学术写作初稿中的应用），讲述 1分51秒；无课程大纲，不计算达成率。', scored: true, score: 10, matchedGrade: 'A' });
put(1, 1, 0, { performance: '平台未识别到明确的重点与难点表述，无法评估。', scored: false, score: null, matchedGrade: null });
put(1, 2, 0, { performance: '通过购物清单记忆实验等生活案例与生产案例联系理论，平台识别 5 次（生活案例 2、生产案例 3）。', scored: true, score: 8, matchedGrade: 'B' });
put(1, 3, 0, { performance: '介绍金字塔原理、分类—评价式综述法、案例研究法等学科思维 3 次，累计 4分47秒。', scored: true, score: 10, matchedGrade: 'A' });
put(1, 3, 1, { performance: '平台未识别到学科发展历程与重要历史事件的介绍，时长 0。', scored: true, score: 8, matchedGrade: 'D' });
put(1, 3, 2, { performance: '联系认知心理学工作记忆容量理论与写作学结构设计原理 1 次，累计 1分55秒。', scored: true, score: 10, matchedGrade: 'A' });
put(1, 3, 3, { performance: '平台未识别到学科最新发展研究与发展趋势的分享，时长 0。', scored: true, score: 8, matchedGrade: 'D' });
put(1, 4, 0, { performance: '涵盖概念讲解、范文研读与写作任务实操，识别 23 个实质展开的知识点。', scored: false, score: null, matchedGrade: null });
put(1, 4, 1, { performance: '覆盖金字塔原理、引言、文献综述、实证研究、讨论结论与摘要写作等知识主题。', scored: false, score: null, matchedGrade: null });
put(1, 5, 0, { performance: '本节课未发现知识性错误。', scored: true, score: 10, matchedGrade: 'A' });

// ---------- 维度2 教学方法 ----------
put(2, 0, 0, { performance: '平台识别四何提问分类 3 类命中（what 4 次、why 1 次、how 3 次、supposing 0 次）。', scored: true, score: 10, matchedGrade: 'A' });
put(2, 0, 1, { performance: '平台识别布鲁姆提问分类 5 类命中（记忆、理解、应用、分析、评价）；ASR 识别 8 处提问、5 条理答。', scored: true, score: 10, matchedGrade: 'A' });
put(2, 0, 2, { performance: '平台未提供候答时间时序占比，无法评估。', scored: false, score: null, matchedGrade: null });
put(2, 0, 3, { performance: '未检出学生独立发言，无法评估。', scored: false, score: null, matchedGrade: null });
put(2, 0, 4, { performance: '平台识别教师评价类型 2 类命中：简单肯定 1 次、具体肯定 4 次、鼓励 0 次、否定 0 次。', scored: false, score: null, matchedGrade: null });
put(2, 0, 5, { performance: '平台记录 5 次教师评价（简单肯定 1 次、具体肯定 4 次）；未提供评价时长时序，无法评估。', scored: false, score: null, matchedGrade: null });
put(2, 0, 6, { performance: '未检出学生独立发言，无法评估。', scored: false, score: null, matchedGrade: null });
put(2, 1, 0, { performance: '语速 280 字/分钟，属偏快区间，建议关键内容后适当停顿。', scored: false, score: null, matchedGrade: null });
put(2, 1, 1, { performance: '音量 64 dB，属适中区间。', scored: false, score: null, matchedGrade: null });
put(2, 1, 2, { performance: '本课 ASR 逐词统计：哈 72 次、对吧 40 次、呢 20 次、嘛 9 次、吧 8 次、那么 6 次，共 155 次。', scored: false, score: null, matchedGrade: null });
put(2, 1, 3, { performance: '来自本课 ASR 统计：文章 121 次、板块 37 次、研究 36 次、讨论 30 次、观点 29 次、摘要 23 次、文献 23 次、写作 20 次、逻辑 18 次、工业体系 17 次。', scored: false, score: null, matchedGrade: null });
put(2, 1, 4, { performance: '原始报告平台统计口头禅总量 672 次：这个 232 次、然后 96 次、什么 68 次、那个 64 次、所以 60 次、对吧 39 次、可以 35 次、这样 29 次、其实 26 次、没有 23 次。', scored: false, score: null, matchedGrade: null });
put(2, 2, 0, { performance: '47 段板书，共 9分17秒，围绕金字塔原理与学术写作初稿板块展开。', scored: true, score: 10, matchedGrade: 'A' });
put(2, 3, 0, { performance: '平台识别为混合型，Rt ≈ 0.68、Ch ≈ 0.24；未提供逐时曲线。', scored: true, score: 10, matchedGrade: 'A' });
put(2, 4, 0, { performance: 'ASR 识别 8 处提问，布置 1 项课后任务（填写五板块写作框架）。', scored: true, score: 10, matchedGrade: 'A' });
put(2, 4, 1, { performance: '推荐 2 项学术资源（郭建顺、陆丰的期刊论文）。', scored: true, score: 10, matchedGrade: 'A' });
put(2, 5, 0, { performance: '不适用（本课无视频播放时长原始数据）。', scored: false, score: null, matchedGrade: null });
put(2, 5, 1, { performance: '无课件与讲授重合度原始数据，无法评估。', scored: false, score: null, matchedGrade: null });
put(2, 6, 0, { performance: '识别启发式教学、案例教学、情境教学、讨论式教学、任务驱动教学 5 类有独立目的的教学活动。', scored: false, score: null, matchedGrade: null });
put(2, 7, 0, { performance: '时序呈现教师讲解、提问、板书行为；平台识别 76:03–85:45 为小组讨论环节，未检出学生独立发言。', scored: false, score: null, matchedGrade: null });

// ---------- 维度3 教学素养 ----------
put(3, 0, 0, { performance: '平台识别审辩思维 5分11秒、3 处证据；通过对比日常/学术逻辑、罗列式/分类评述式综述与单一/多学科解释框架持续激发审辩思维。', scored: true, score: 10, matchedGrade: 'A' });
put(3, 0, 1, { performance: '平台记录表达能力 1分10秒、3 项；课前模板填写、小组汇报与即时互评落实口头表达训练。', scored: true, score: 8, matchedGrade: 'B' });
put(3, 0, 2, { performance: '平台记录合作能力 56秒、3 项；小组海报互评、同伴反馈与小组共读修改落实合作任务。', scored: true, score: 10, matchedGrade: 'A' });
put(3, 0, 3, { performance: '平台识别课程思政 4分35秒、4 个案例；自然融入工业体系、国企改制与比亚迪案例等教学内容。', scored: true, score: 10, matchedGrade: 'A' });
put(3, 0, 4, { performance: '思政元素与工业史、企业发展史等专业知识自然衔接，覆盖文化素养、家国情怀、法治意识与职业修养 4 个元素；平台未提供融合星级，无法评估。', scored: false, score: null, matchedGrade: null });
put(3, 0, 5, { performance: '平台未提供思政元素融合的适切性星级，无法评估。', scored: false, score: null, matchedGrade: null });
put(3, 0, 6, { performance: '平台未提供课程思政教学的情景性星级，无法评估。', scored: false, score: null, matchedGrade: null });
put(3, 1, 0, { performance: 'ASR 核验高阶性 4 处，课堂以摘要优劣比较、要素详略取舍与追问五要点逻辑关系引导综合运用知识。', scored: false, score: null, matchedGrade: null });
put(3, 1, 1, { performance: 'ASR 核验创新性 2 处，以比亚迪等真实车企案例展开工业体系解释，并让学生辨析 AI 生成文本缺陷。', scored: false, score: null, matchedGrade: null });
put(3, 1, 2, { performance: 'ASR 核验挑战度 3 处，围绕小组诊断演讲稿、初稿五板块海报互问反馈与重写文献综述展开。', scored: false, score: null, matchedGrade: null });

// ---------- 应用补丁 ----------
let applied = 0;
rubricData.forEach((dim, di) => {
  dim.indicators.forEach((ind, ii) => {
    ind.points.forEach((p, pi) => {
      const o = P[`${di}-${ii}-${pi}`];
      if (!o) return;
      p.performance = o.performance;
      p.scored = o.scored;
      p.score = o.score;
      p.matchedGrade = o.matchedGrade;
      applied++;
    });
  });
});
const missing = Object.keys(P).filter(k => { const [di, ii, pi] = k.split('-').map(Number); return !rubricData[di]?.indicators[ii]?.points[pi]; });
if (missing.length) { console.error('补丁键未命中：', missing); process.exit(1); }
console.log(`已应用 ${applied}/${Object.keys(P).length} 个观测点补丁`);

// ---------- 写回 ----------
const header = `// 档位与默认计分标记来自飞书《课堂得分》工作表（2026-12-09）。\n// 课堂表现及所选档位依据《写作与沟通：工业革命》希沃原始报告、课堂 ASR 与飞书量表如实判档。\n// https://cvte.feishu.cn/wiki/TCXXw4XENivMoNkZKYtcxamdnEh?sheet=1gckKc\n`;
const out = header + 'export const rubricData =\n' + JSON.stringify(rubricData, null, 2) + ';';
writeFileSync(new URL('../rubric-data.js', import.meta.url), out, 'utf8');
console.log('rubric-data.js 已重建');